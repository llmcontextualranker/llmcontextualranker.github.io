// ── Keyword search ───────────────────────────────────────────────────────────

const STOP_WORDS = new Set([
  'the','a','an','in','of','for','to','and','or','is','are','was','were',
  'be','been','have','has','had','do','does','did','will','would','could',
  'should','may','might','can','with','at','by','from','on','as','into',
  'about','how','what','when','where','who','which','that','this','these',
  'those','it','its','our','their','we','they','he','she','i','me','my',
  'you','your','not','but','if','then','so','up','out','no','just','also',
])

export function keywordSearch(query, documents, topN = 20) {
  const queryLower = query.toLowerCase()
  const queryWords = queryLower
    .split(/\W+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w))

  if (queryWords.length === 0) return documents.slice(0, topN)

  const scored = documents.map(doc => {
    let score = 0
    const titleLower    = doc.title.toLowerCase()
    const snippetLower  = doc.snippet.toLowerCase()
    const projectLower  = (doc.project ?? '').toLowerCase()
    const typeLower     = (doc.type ?? '').toLowerCase()

    for (const word of queryWords) {
      if (titleLower.includes(word))   score += 5
      if (snippetLower.includes(word)) score += 2
      if (projectLower.includes(word)) score += 3
      if (typeLower.includes(word))    score += 1
    }

    // Phrase match bonus
    if (titleLower.includes(queryLower))   score += 10
    if (snippetLower.includes(queryLower)) score += 5

    return { doc, score }
  })

  const hits = scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN)
    .map(s => s.doc)

  // If we got very few hits, pad with remaining docs so Gemini has enough to rank
  if (hits.length < 10) {
    const seen = new Set(hits.map(d => d.id))
    const extras = documents
      .filter(d => !seen.has(d.id))
      .slice(0, topN - hits.length)
    return [...hits, ...extras]
  }

  return hits
}

// ── Prompt builder ────────────────────────────────────────────────────────────

function buildPrompt(query, candidateDocs, persona, sessionSearches) {
  const { name, role, context } = persona
  const { identity, work, session, temporal, recentActivity, calendar } = context

  const activityLines = [...recentActivity]
    .reverse()
    .map(a => `  - ${a.time}: ${a.action}`)
    .join('\n')

  const calendarLines = calendar
    .map(c => `  - ${c.time}: ${c.event}`)
    .join('\n')

  const sessionSearchLines = sessionSearches.length > 0
    ? sessionSearches.map(s => `  - ${s.time}: ${s.action}`).join('\n')
    : '  None'

  const docList = candidateDocs
    .map((d, i) =>
      `${i + 1}. [${d.id}] (${d.type} · ${d.project})\n   Title: ${d.title}\n   Snippet: ${d.snippet}`
    )
    .join('\n\n')

  return `You are a predictive retrieval system for a corporate knowledge base. Your task is not just to match keywords — it is to predict what this specific person needs right now, given everything you know about them.

## User: ${name} — ${role}

### Identity
${identity}

### Current Work
${work}

### Active Session
${session}

### Temporal Context
${temporal}

### Recent Activity (most recent first)
${activityLines}

### Today's Calendar
${calendarLines}

### Prior Searches This Session
${sessionSearchLines}

## Search Query
"${query}"

## Candidate Documents (${candidateDocs.length} total)
${docList}

## Your Task

### Step 1 — Build a Context Brief
Before ranking, synthesize what you know about this user into a probabilistic prediction of their situation and intent. In 2–4 sentences, frame your answer as a prediction: based on the signals available (activity, calendar, open deals, prior searches), what does it appear this person is trying to accomplish? What do they likely want or need? What decision or action are they probably about to take? Use probabilistic language — "appears to be", "likely", "suggests they are", "probably", "based on X it seems" — rather than stating their intent as certain fact.

### Step 2 — Rank Predictively
Given your understanding of their intent, rank the ${candidateDocs.length} candidate documents by how likely each one is to directly serve that intent right now. Select the TOP 10.

Every reasoning trace MUST follow this structure:
1. Start by explaining how the document directly addresses the search query "${query}" — what specific information in the document answers or relates to what was asked.
2. Then explain why this user's predicted intent and context (role, active deals, session activity, deadlines, prior searches, upcoming meetings) makes this document more or less critical right now.

- For documents ranked 1–5: write 3–5 sentences following the above structure, citing specific context signals (exact emails, meeting times, deadlines, prior session searches, timestamps).
- For documents ranked 6–10: write 1–2 concise sentences still following the structure — one sentence on query relevance, one on predicted intent.

Never write a reasoning trace that fails to mention the query. Never write a trace that only describes the document without connecting it to what the user asked.

Return ONLY valid JSON — no markdown, no code fences, no other text:
{
  "contextBrief": "2-4 sentence narrative of this user's situation and predicted intent behind the query...",
  "rankedDocumentIds": ["id1", "id2", ...],
  "reasoning": [
    {"docId": "id1", "trace": "reasoning..."},
    ...
  ]
}

Return exactly 10 document IDs. Use only IDs from the provided candidates. Each ID must appear exactly once in both arrays.
CRITICAL: All double-quote characters inside string values must be escaped as \\". Never use raw double quotes inside a JSON string value. Use single quotes or rephrase instead.`
}

// ── Gemini 2.0 Flash call ─────────────────────────────────────────────────────

export async function rankWithGemini(query, candidateDocs, persona, sessionSearches) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey || apiKey === 'your_key_here') {
    throw new Error('Add your Gemini API key to the .env file as VITE_GEMINI_API_KEY')
  }

  const prompt = buildPrompt(query, candidateDocs, persona, sessionSearches)

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite-preview:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.1,
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    }
  )

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `Gemini API error ${res.status}`)
  }

  const data = await res.json()
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) throw new Error('Empty response from Gemini')

  return parseGeminiJson(text)
}

function parseGeminiJson(text) {
  // Strip markdown code fences if present
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  const raw = fenced ? fenced[1].trim() : text.trim()

  // Try straight parse first
  try {
    return JSON.parse(raw)
  } catch {}

  // Extract the outermost {...} block and try again
  const objMatch = raw.match(/\{[\s\S]*\}/)
  if (objMatch) {
    try {
      return JSON.parse(objMatch[0])
    } catch {}
  }

  // Last resort: replace unescaped double-quotes inside string values
  // by temporarily swapping, then restoring structure
  const cleaned = raw.replace(
    /"(trace|docId)":\s*"([\s\S]*?)(?<!\\)"(?=\s*[,}])/g,
    (_, key, val) => `"${key}": "${val.replace(/(?<!\\)"/g, '\\"')}"`
  )
  try {
    return JSON.parse(cleaned)
  } catch (e) {
    throw new Error(`Could not parse Gemini response as JSON: ${e.message}`)
  }
}
