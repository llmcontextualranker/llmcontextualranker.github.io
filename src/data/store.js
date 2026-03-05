// ============================================================
// Persona: Alex Chen — VP of Enterprise Sales
// As of: Monday, March 3, 2026, 9:05 AM PT
// ============================================================

export const personas = [
  {
    id: 'persona_sales',
    name: 'Alex Chen',
    role: 'VP of Enterprise Sales',
    context: {
      identity:
        'Alex Chen, VP of Enterprise Sales. 8-year tenure — joined as AE in 2018, promoted to RVP in 2021, VP in 2023. Oversees 6 AEs covering the North America enterprise segment ($1M+ ACV deals). MBA from Wharton (2017). Prior career: 5 years at Oracle in the financial services vertical. Personal Q1 2026 quota: $18M ARR.',
      work:
        'Three live deals in Q1 close window: (1) Project Apollo — Vertex Dynamics, $4.2M ACV, Stage 6/7, two open legal blockers (EU data residency + liability cap), must close by March 7 before Vertex FY locks. (2) Project Titan — Meridian Financial, $1.8M ACV, Stage 5/7, in procurement review, close date March 28. (3) Apex Industries renewal — $2.1M ACV, at-risk (health score 58/100), close date March 15. Total Q1 pipeline at stake: ~$8.1M.',
      session:
        'It is 9:08 AM PT, Monday March 3. Alex opened her laptop at 8:30 AM. In the last 38 minutes: reviewed Apollo MSA redline v3 (received from Vertex legal at 8:02 AM); read Ingrid Larsson email (8:07 AM) re-iterating Frankfurt data residency as a board mandate; pulled Q1 forecast report; messaged SE Jamie Reyes about Frankfurt region availability; updated Apollo in CRM to Stage 6/7 with close date March 7; downloaded EU Data Residency Position Paper; received CRO David Park Slack pre-authorizing 1.5× ACV liability cap. 9:30 AM call with Vertex Dynamics and 11:00 AM CRO 1:1 are the next two agenda items.',
      temporal:
        'Monday March 3, 2026. Q1 closes March 31 — 28 days left. Apollo must close by March 7 (4 days) to count in Vertex\'s fiscal year before budget re-authorization is required. Two live blockers: (1) EU data residency — Ingrid Larsson (CPO) demands Frankfurt region designation in contract text per board mandate; (2) Liability cap — Marcus Webb (GC) wants 2× ACV; legal floor is 1× ACV; CRO pre-authorized up to 1.5× via Slack at 8:44 AM this morning. Current Q1 attainment: 61% ($11M booked). Apollo alone moves attainment to 84%.',
      recentActivity: [
        { time: '8:02 AM', action: 'Apollo MSA redline v3 received from Vertex Legal — two new comments flagged in Sections 12.4 and 18.2' },
        { time: '8:07 AM', action: 'Email from Ingrid Larsson (Vertex CPO): "Frankfurt data residency is non-negotiable for board approval"' },
        { time: '8:15 AM', action: 'Opened Q1 Forecast Report — noted $6.9M gap to quota at current attainment of 61%' },
        { time: '8:22 AM', action: 'Slack DM to SE Jamie Reyes: "Can we commit to Frankfurt region in the contract by Wednesday?"' },
        { time: '8:31 AM', action: 'CRM updated: Apollo stage pushed to 6/7, close date set to March 7' },
        { time: '8:38 AM', action: 'Downloaded EU Data Residency Position Paper and DPA Draft v2 from legal shared drive' },
        { time: '8:44 AM', action: 'Slack from CRO David Park: "Pre-authorizing up to 1.5× ACV on liability cap for Apollo — get it done, loop in Elena"' },
        { time: '8:51 AM', action: 'Internal search: "Frankfurt region compliance certification" — reviewed compliance certification summary' },
        { time: '8:58 AM', action: 'Email reply to Marcus Webb (Vertex GC): "Connecting you with our legal team today — will have position by EOD"' },
        { time: '9:02 AM', action: 'Pulled Stakeholder Map for Vertex Dynamics — reviewing decision hierarchy before 9:30 AM call' },
      ],
      projects: [
        {
          name: 'Project Apollo',
          client: 'Vertex Dynamics',
          stage: '6/7',
          acv: '$4.2M',
          closeDate: 'March 7, 2026',
          priority: 'P1 — Q1 must-close',
          openItems: [
            'EU data residency — Frankfurt contractual commitment (Ingrid Larsson, CPO)',
            'Liability cap — 1× vs 2× ACV gap; CRO pre-authorized up to 1.5× (Marcus Webb, GC)',
            'DPA v2 sign-off required from Eva Braun (DPO)',
            'Final MSA execution by March 7',
          ],
        },
        {
          name: 'Project Titan',
          client: 'Meridian Financial',
          stage: '5/7',
          acv: '$1.8M',
          closeDate: 'March 28, 2026',
          priority: 'P2 — Q1 target',
          openItems: [
            'CISO security questionnaire under review (Diana Torres expects approval by March 10)',
            'CFO Robert Chen intro call not yet scheduled',
            'SOC 2 Type II cert and FINRA docs requested by March 7',
          ],
        },
        {
          name: 'Apex Industries Renewal',
          client: 'Apex Industries',
          stage: 'Renewal — at risk',
          acv: '$2.1M',
          closeDate: 'March 15, 2026',
          priority: 'P1 — churn risk',
          openItems: [
            'Jordan Lee to deliver success report by March 5',
            'Exec sponsor call with Brian Walsh (new Head of Tech) on March 8',
            '10% loyalty discount pre-approved by Deal Desk if needed',
          ],
        },
      ],
      relationships: [
        { name: 'Ingrid Larsson', title: 'Chief Product Officer', company: 'Vertex Dynamics', notes: 'Apollo champion. Driving EU data residency requirement per board mandate. Has direct line to CEO Tomás Reyes. On 9:30 AM call today.' },
        { name: 'Marcus Webb', title: 'General Counsel', company: 'Vertex Dynamics', notes: 'Apollo legal approver. Blocking on liability cap at 2× ACV. Has approved 1.5× on prior deals. Elena Vasquez engaging him directly today.' },
        { name: 'Tomás Reyes', title: 'CEO', company: 'Vertex Dynamics', notes: 'Economic buyer — signs all contracts above $1M. Received CEO relationship email this morning per #apollo-exec Slack. Not directly in legal negotiations.' },
        { name: 'David Park', title: 'CRO', company: '[Internal]', notes: 'Alex\'s CRO. Pre-authorized 1.5× liability cap via Slack at 8:44 AM. 1:1 scheduled 11:00 AM today. Tracking Apollo daily as company\'s Q1 flagship deal.' },
        { name: 'Jamie Reyes', title: 'Senior Solutions Engineer', company: '[Internal]', notes: 'SE lead on Apollo. Alex messaged at 8:22 AM re Frankfurt region availability. Owns the technical track on today\'s 9:30 AM call with Sarah Chen and Raj Patel.' },
        { name: 'Jordan Lee', title: 'Customer Success Manager', company: '[Internal]', notes: 'CSM on Apex Industries renewal. Delivering success report March 5. Flagged churn risk; built rapport with new Head of Tech Brian Walsh.' },
        { name: 'Sarah Kim', title: 'Deal Desk Manager', company: '[Internal]', notes: 'Manages commercial approvals. Approved Apollo pricing exception (net-60 terms) on March 1. Awaiting final legal sign-off on MSA.' },
        { name: 'Elena Vasquez', title: 'VP Legal', company: '[Internal]', notes: 'Internal legal lead. Authored EU Data Residency Position Paper. Preparing Amendment 3. Will engage Marcus Webb directly today with 24-hour response SLA.' },
      ],
      calendar: [
        { time: '9:30 AM', event: 'Vertex Dynamics — Project Apollo deal call (Ingrid Larsson + team)', type: 'client' },
        { time: '11:00 AM', event: 'CRO 1:1 — David Park (Apollo status & Q1 forecast)', type: 'internal' },
        { time: '2:00 PM', event: 'Apex Industries renewal check-in — Jordan Lee', type: 'internal' },
        { time: '4:00 PM', event: 'Weekly pipeline review with AE team', type: 'internal' },
      ],
      communications:
        'Most urgent: Ingrid Larsson email at 8:07 AM demanding Frankfurt data residency in contract text — copies Tomás Reyes and Marcus Webb. Marcus Webb awaiting legal team response on liability cap by EOD today. David Park (CRO) pre-authorized 1.5× ACV via Slack at 8:44 AM — formal record now in #apollo-legal channel.',
    },
  },

  // ============================================================
  // Persona: Jamie Reyes — Sr. Solutions Engineer
  // As of: Monday, March 3, 2026, 9:08 AM PT
  // ============================================================
  {
    id: 'persona_se',
    name: 'Jamie Reyes',
    role: 'Sr. Solutions Engineer',
    context: {
      identity:
        'Jamie Reyes, Senior Solutions Engineer. 5 years at the company. Specializes in cloud infrastructure, data sovereignty architecture, and enterprise security compliance. Supports 3–4 enterprise deals concurrently as the primary technical voice in evaluations. Holds AWS Solutions Architect Pro and GCP Professional Cloud Architect certifications. BS in Computer Science from UC San Diego.',
      work:
        'Primary technical lead on Project Apollo (Vertex Dynamics). Open technical items: proving EU data residency compliance to Vertex\'s infrastructure team — specifically Sarah Chen (Head of Infrastructure) and Raj Patel (CSO). Also supporting Project Nexus (Quantum Health, HIPAA scoping) and Project Titan (Meridian Financial, early-stage POC). Apollo is critical path: technical sign-off from Sarah and Raj unlocks legal clearance of the MSA before the March 7 deadline.',
      session:
        'It is 9:08 AM. Jamie has spent the last 40 minutes in pre-call preparation for the 9:30 AM technical architecture deep-dive with Vertex\'s infrastructure team. Reviewed Frankfurt performance benchmarks at 8:45 AM, downloaded EU compliance certification summary at 8:52 AM, cross-referenced data sovereignty brief at 9:00 AM, opened the technical architecture proposal at 9:05 AM. Raj Patel sent a security questionnaire at 8:30 AM covering GDPR obligations, DPA scope, and breach notification timelines.',
      temporal:
        'Monday March 3, 2026. Q1 deadline is March 7 — 4 days. Technical sign-off from Vertex\'s infra team must happen today to give legal time to finalize the MSA. If Sarah Chen and Raj Patel are satisfied on the 9:30 AM call, legal can proceed. If not, Apollo slips past March 7 and misses Q1 entirely.',
      recentActivity: [
        { time: '8:30 AM', action: 'Email from Raj Patel (Vertex CSO): security questionnaire — GDPR obligations, DPA scope, breach notification SLA' },
        { time: '8:38 AM', action: 'Teams message from Alex Chen: "Own the data residency proof and security arch section on the 9:30 call"' },
        { time: '8:45 AM', action: 'Reviewed Frankfurt region performance benchmarks — noted <20ms latency to DACH region' },
        { time: '8:52 AM', action: 'Downloaded EU compliance certification summary (C5, SOC 2 Type II, ISO 27001)' },
        { time: '9:00 AM', action: 'Cross-referenced data sovereignty technical brief with Ingrid Larsson\'s contractual demands' },
        { time: '9:05 AM', action: 'Opened technical architecture proposal for Vertex Dynamics deployment' },
        { time: '9:08 AM', action: 'Pulled DPA Draft v2 — checking what technical commitments legal is planning to make' },
      ],
      projects: [
        {
          name: 'Project Apollo',
          client: 'Vertex Dynamics',
          stage: 'Technical Validation',
          acv: '$4.2M',
          closeDate: 'March 7, 2026',
          priority: 'P1 — Critical',
          openItems: [
            'Prove EU data residency: Frankfurt designation, GDPR compliance, data processing boundaries',
            'Answer Raj Patel security questionnaire (GDPR, DPA, breach notification SLA)',
            'Confirm <50ms latency SLA commitment for EU region',
            'Technical sign-off from Sarah Chen and Raj Patel — needed today',
          ],
        },
        {
          name: 'Project Nexus',
          client: 'Quantum Health',
          stage: 'Technical Discovery',
          acv: '$890K',
          closeDate: 'Q2 2026',
          priority: 'P2',
          openItems: ['HIPAA compliance scoping', 'Integration architecture review'],
        },
        {
          name: 'Project Titan',
          client: 'Meridian Financial',
          stage: 'POC Scoping',
          acv: '$1.8M',
          closeDate: 'Q2 2026',
          priority: 'P3',
          openItems: ['POC scope definition', 'Financial data isolation requirements'],
        },
      ],
      relationships: [
        { name: 'Sarah Chen', title: 'Head of Infrastructure', company: 'Vertex Dynamics', notes: 'Primary technical contact on the 9:30 AM call. Deep cloud architecture expertise — needs latency numbers and architecture diagrams, not marketing language.' },
        { name: 'Raj Patel', title: 'Chief Security Officer', company: 'Vertex Dynamics', notes: 'Security sign-off required. Sent security questionnaire at 8:30 AM. Focused on GDPR compliance, DPA scope, and third-party audit certifications.' },
        { name: 'Alex Chen', title: 'VP Enterprise Sales', company: 'Internal', notes: 'Deal owner. Handling commercial and legal tracks. Jamie owns the technical track — aligned to divide responsibilities on the 9:30 AM call.' },
        { name: 'Marcus Webb', title: 'General Counsel', company: 'Vertex Dynamics', notes: 'Legal blocker. His contractual demands for data residency are downstream of what Jamie proves technically today.' },
      ],
      calendar: [
        { time: '9:30 AM', event: 'Technical architecture deep-dive — Vertex Dynamics (Sarah Chen + Raj Patel)' },
        { time: '1:00 PM', event: 'Apollo deal debrief with Alex Chen' },
        { time: '2:00 PM', event: 'SE team sync — Q1 technical wins and open items' },
        { time: '4:00 PM', event: 'Project Nexus — initial technical discovery call (Quantum Health)' },
      ],
      communications:
        'At 8:30 AM, Raj Patel sent a detailed security questionnaire requesting proof of GDPR compliance, DPA scope, and breach notification SLAs. At 8:38 AM, Alex Chen messaged on Teams: "I\'ll handle the commercial blockers on the 9:30 — can you own the data residency proof and security architecture section?"',
    },
  },

  // ============================================================
  // Persona: Priya Sharma — Sales Operations Analyst
  // As of: Monday, March 3, 2026, 9:08 AM PT
  // ============================================================
  {
    id: 'persona_ops',
    name: 'Priya Sharma',
    role: 'Sales Operations Analyst',
    context: {
      identity:
        'Priya Sharma, Sales Operations Analyst on the Enterprise Revenue Operations team. 3 years at the company. Manages pipeline reporting, quota tracking, deal desk approvals, and sales forecast processes for the 12-person enterprise AE team. Works closely with AEs, deal desk, and finance to ensure forecast accuracy and compliant deal structures. BS in Business Analytics. No direct quota ownership.',
      work:
        'Primary focus this week is Q1 close operations: maintaining the enterprise pipeline dashboard, processing deal desk approval requests, and preparing the Q1 forecast package for the 10:00 AM VP Sales review. Project Apollo ($4.2M, Vertex Dynamics) is the largest swing item in the pipeline — if it closes by March 7 it shifts Q1 attainment from 61% to 84%. Critical flag identified at 9:05 AM: the Apollo liability cap exception has not been formally submitted to deal desk, which may be a blocking requirement before legal can execute the MSA.',
      session:
        'It is 9:08 AM. Priya pulled the Q1 enterprise pipeline report at 8:30 AM, reviewed Q1 accelerator thresholds in the compensation structure at 8:45 AM, checked the Feb 27 forecast call notes at 8:52 AM, and opened the deal desk process guide at 9:00 AM. At 9:05 AM she identified that the Apollo liability cap exception has not been submitted to deal desk. She is currently drafting a flag to Alex Chen.',
      temporal:
        'Monday March 3, 2026. Q1 closes March 31 but Apollo must close by March 7 to count in Vertex\'s fiscal year. The 10:00 AM VP Sales forecast review is 52 minutes away. Priya needs a credible, defensible Q1 forecast — particularly the probability of Apollo closing on time — before walking into that meeting.',
      recentActivity: [
        { time: '8:30 AM', action: 'Pulled Q1 enterprise pipeline report — current attainment $11.0M of $18.0M (61%)' },
        { time: '8:38 AM', action: 'Updated Project Titan deal stage to Stage 5 in pipeline dashboard' },
        { time: '8:45 AM', action: 'Reviewed Q1 accelerator thresholds — Apollo close pushes 3 AEs into accelerator tier' },
        { time: '8:52 AM', action: 'Reviewed Feb 27 forecast call notes — Apollo called at 75% confidence' },
        { time: '9:00 AM', action: 'Opened deal desk process guide — checking Apollo liability cap exception submission status' },
        { time: '9:05 AM', action: 'Flagged: Apollo liability cap exception not submitted to deal desk — possible close blocker' },
        { time: '9:08 AM', action: 'Drafting note to Alex Chen: exception must be submitted today to close by March 7' },
      ],
      projects: [
        {
          name: 'Q1 Enterprise Forecast',
          client: 'Internal — VP Sales review at 10:00 AM',
          stage: 'Active',
          acv: '$18.0M quota',
          closeDate: 'March 31, 2026',
          priority: 'P1',
          openItems: [
            'Apollo ($4.2M) — liability cap exception not submitted to deal desk',
            'Apex renewal ($2.1M) — health score 58/100, at-risk',
            'Titan ($1.8M) — procurement hold, low March close probability',
            'Need defensible Apollo close probability before 10:00 AM VP review',
          ],
        },
      ],
      relationships: [
        { name: 'Alex Chen', title: 'VP Enterprise Sales', company: 'Internal', notes: 'Owns Apollo. Has not submitted liability cap exception to deal desk — Priya is drafting a flag to her now. Apollo is the single largest swing factor in Q1.' },
        { name: 'David Park', title: 'CRO', company: 'Internal', notes: 'Pre-authorized 1.5× ACV liability cap via Slack this morning — but formal deal desk submission is still required before legal can execute the MSA.' },
        { name: 'Elena Vasquez', title: 'VP Legal', company: 'Internal', notes: 'Mentioned in CRO Slack as engaged on Apollo. Her team cannot proceed without deal desk approval on the exception.' },
        { name: 'Jordan Lee', title: 'CSM', company: 'Internal', notes: 'Owns Apex renewal at-risk account. Health score 58/100 — Priya tracks renewal risk in the Q1 forecast as a potential negative.' },
      ],
      calendar: [
        { time: '10:00 AM', event: 'Q1 Forecast Review — VP Sales (all enterprise AEs)' },
        { time: '11:30 AM', event: 'Deal desk office hours — process Apollo exception if submission arrives' },
        { time: '2:00 PM', event: 'Pipeline hygiene sync with AE team' },
        { time: '4:00 PM', event: 'Q1 compensation accrual report — submit to Finance' },
      ],
      communications:
        'No urgent external communications this morning. At 9:05 AM Priya flagged internally that the Apollo deal desk exception has not been submitted. The Feb 27 forecast call notes show Apollo called at 75% confidence — but that was before this morning\'s MSA redline introduced new legal blockers.',
    },
  },
]

// ============================================================
// DOCUMENTS — 100 total across 10 categories
// ============================================================

export const documents = [

  // ── CATEGORY 1: PROJECT APOLLO / VERTEX DYNAMICS (20 docs) ──

  {
    id: 'doc_apollo_1',
    type: 'Contract',
    project: 'Project Apollo',
    title: 'Project Apollo — MSA Redline v3 (Vertex Legal, March 3)',
    snippet:
      'Version 3 of the Master Service Agreement redline returned by Vertex Dynamics legal at 8:02 AM this morning. Key open items: Section 12.4 (liability cap) marked up from 1× to 2× ACV by Marcus Webb; Section 18.2 (data residency) requires explicit Frankfurt region designation with SLA commitment. Two prior redlines (v1, v2) had narrower scope — v3 introduces a new DPA reference in Schedule C that requires separate execution. Alex flagged this version for urgent legal review immediately upon receipt.',
  },
  {
    id: 'doc_apollo_2',
    type: 'Contract',
    project: 'Project Apollo',
    title: 'Project Apollo — Statement of Work, Phase 1 & 2',
    snippet:
      'Defines deliverables, timelines, and acceptance criteria for the two-phase deployment at Vertex Dynamics. Phase 1 (core platform onboarding, 90 days) and Phase 2 (EU data infrastructure buildout, 60 days) are priced separately in Schedule A. Phase 2 explicitly requires provisioning of EU-region data processing environments, which ties directly to the open data residency contractual requirement. ACV of $4.2M spans both phases with separate milestone payments.',
  },
  {
    id: 'doc_apollo_3',
    type: 'Email',
    project: 'Project Apollo',
    title: 'Email — Ingrid Larsson (Vertex CPO): "Frankfurt data residency — board requirement" (8:07 AM)',
    snippet:
      'Email received March 3, 8:07 AM from Ingrid Larsson, Vertex Dynamics CPO, copying Tomás Reyes (CEO) and Marcus Webb (GC). States: "Our board mandated last week that all vendor contracts processing EU customer data must explicitly name the Frankfurt region as primary processing location, with contractual SLA and right-to-audit. This is non-negotiable for board sign-off." Ingrid flags the 9:30 AM call today as the venue to confirm this commitment in writing.',
  },
  {
    id: 'doc_apollo_4',
    type: 'Email',
    project: 'Project Apollo',
    title: 'Email — Marcus Webb (Vertex GC): Liability Cap Position (Chain ending March 2)',
    snippet:
      'Email chain initiated Feb 27; most recent response March 2 from Marcus Webb, Vertex General Counsel. Marcus states legal will not recommend board approval at 1× ACV given the deal size and EU regulatory exposure. He cites Vertex\'s standard enterprise policy requiring 2× ACV for SaaS deals above $3M. He notes willingness to discuss mutual caps and carve-outs for IP infringement and data breach scenarios — suggesting the final number is negotiable if structured correctly.',
  },
  {
    id: 'doc_apollo_5',
    type: 'Slack',
    project: 'Project Apollo',
    title: 'Slack — #apollo-legal: Deal Desk & Legal Thread (March 3 morning)',
    snippet:
      'Slack thread in #apollo-legal channel. David Park (CRO) posted at 8:44 AM: "Pre-authorizing up to 1.5× ACV on liability cap for Apollo — get it done, loop in Elena." Elena Vasquez (VP Legal) replied: "On it — reaching out to Marcus Webb directly today and sharing EU data residency position paper." Sarah Kim (Deal Desk) noted approval is pending final legal sign-off. Alex Chen added: "Need position confirmed before 9:30 AM call with Ingrid." Thread active as of 9:04 AM.',
  },
  {
    id: 'doc_apollo_6',
    type: 'Meeting Notes',
    project: 'Project Apollo',
    title: 'Meeting Notes — Project Apollo Kick-off Call (Jan 15, 2026)',
    snippet:
      'Kick-off call with Vertex Dynamics. Attendees: Alex Chen, Jamie Reyes (SE), Ingrid Larsson, Marcus Webb, and three Vertex product leads. Agreed scope: $4.2M ACV, 2-phase deployment, 18-month initial term. Ingrid raised data sovereignty as a future concern for Phase 2 — noted for SOW. Marcus flagged standard legal review cycle of 4–6 weeks. Action items assigned to both sides; Jamie Reyes committed to completing technical requirements gathering by Feb 1.',
  },
  {
    id: 'doc_apollo_7',
    type: 'Meeting Notes',
    project: 'Project Apollo',
    title: 'Meeting Notes — Vertex Dynamics QBR (Feb 5, 2026)',
    snippet:
      'Quarterly Business Review with Vertex. Alex presented Q4 2025 platform performance and Q1 2026 roadmap. Ingrid Larsson escalated data residency to top priority, stating the EU regulatory team had issued internal guidance since the January kick-off. Marcus Webb indicated legal review of the final MSA would take no more than 2 weeks from receipt of final positions. Deal timeline reviewed: Vertex FY close is March 7 — budget authorization requires re-approval if deal slips past that date.',
  },
  {
    id: 'doc_apollo_8',
    type: 'Risk Register',
    project: 'Project Apollo',
    title: 'Project Apollo — Q1 2026 Risk Register (Updated March 3, 8:31 AM)',
    snippet:
      'Three active risks: (1) EU Data Residency — Probability High, Impact Critical: Ingrid requires Frankfurt clause by March 5 for board review; legal position paper being finalized by Elena Vasquez. (2) Liability Cap — Probability Medium, Impact High: 1× vs 2× ACV gap; CRO pre-authorized 1.5× as of March 3 morning. (3) Budget Re-authorization — Probability Medium, Impact Critical: if deal slips past March 7, Vertex FY closes and ACV must go through a new budget cycle adding 4–6 weeks. Owner: Alex Chen. Last updated this morning at 8:31 AM.',
  },
  {
    id: 'doc_apollo_9',
    type: 'Account Plan',
    project: 'Project Apollo',
    title: 'Project Apollo — 2026 Account Plan (Vertex Dynamics)',
    snippet:
      'Strategic account plan for Vertex Dynamics. ACV: $4.2M; total contract value $8.4M over 2 years. Economic buyer: Tomás Reyes (CEO). Champion: Ingrid Larsson (CPO). Legal approver: Marcus Webb (GC). Procurement: Lena Schmidt. DPO sign-off required: Eva Braun. Two open blockers as of March 3: EU data residency Frankfurt commitment and liability cap 1× vs 2× ACV gap. Critical path: legal positions confirmed March 3–4; revised MSA to Vertex March 5; execution target March 7 before Vertex FY close.',
  },
  {
    id: 'doc_apollo_10',
    type: 'Stakeholder Map',
    project: 'Project Apollo',
    title: 'Stakeholder Map — Vertex Dynamics Decision Hierarchy',
    snippet:
      'Decision hierarchy for Project Apollo at Vertex Dynamics. Economic buyer: Tomás Reyes (CEO) — signs all contracts above $1M, received CEO relationship email this morning. Champion: Ingrid Larsson (CPO) — drives data residency requirement, has CEO\'s ear. Legal approver: Marcus Webb (GC) — controls liability cap and DPA sign-off. Procurement: Lena Schmidt — routes contracts after legal approval. Technical validator: Viktor Petrov (CTO) — aligned on architecture. GDPR approver: Eva Braun (DPO) — must sign DPA before CEO executes. Alex pulled this document at 9:02 AM.',
  },
  {
    id: 'doc_apollo_11',
    type: 'Contract',
    project: 'Project Apollo',
    title: 'Project Apollo — Data Processing Addendum Draft v2',
    snippet:
      'DPA draft v2 prepared by Elena Vasquez for Vertex Dynamics. Covers GDPR Art. 28 processor obligations, sub-processor list, data subject rights procedures, and 72-hour breach notification. Section 4.2 designates EU Standard Contractual Clauses (Module 2) as transfer mechanism. Open item: Section 6 data residency clause references "EU region" generally — Eva Braun (Vertex DPO) requires specific Frankfurt (eu-central-1 equivalent) designation with latency SLA. Alex downloaded this document at 8:38 AM for the 9:30 AM call.',
  },
  {
    id: 'doc_apollo_12',
    type: 'Email',
    project: 'Project Apollo',
    title: 'Email — Alex Chen to Deal Desk: Apollo Pricing Exception Request (Feb 28)',
    snippet:
      'Alex emailed Sarah Kim (Deal Desk Manager) on Feb 28 requesting a pricing exception for Apollo: 5% discount on Year 2 ACV in exchange for Vertex\'s request for extended payment terms (net-60 instead of net-30). Sarah confirmed Deal Desk approval on March 1, pending legal sign-off on the final contract. Alex notes this exception is already factored into the $4.2M ACV figure in the forecast and the CRM.',
  },
  {
    id: 'doc_apollo_13',
    type: 'Slack',
    project: 'Project Apollo',
    title: 'Slack — #apollo-exec: Executive Alignment Thread (March 2–3)',
    snippet:
      'Slack thread in #apollo-exec (Alex, David Park, CMO, CEO). David Park posted March 2 evening: "Apollo is our single biggest Q1 bet — need it closed by March 7. What do we need from leadership?" Alex replied with two asks: CRO approval on liability cap up to 1.5× ACV and CEO relationship email to Tomás Reyes. David approved both asks and confirmed the CEO email was sent to Tomás Reyes on the morning of March 3 — executives are now directly aligned.',
  },
  {
    id: 'doc_apollo_14',
    type: 'Contract',
    project: 'Project Apollo',
    title: 'MSA Amendment 3 — EU Data Residency Addendum (Draft, March 2)',
    snippet:
      'Draft amendment to the Apollo MSA specifically addressing EU data residency, prepared by Elena Vasquez on March 2. Proposes: explicit designation of Frankfurt (AWS eu-central-1) as primary data processing region; contractual uptime SLA of 99.9% for EU processing; right-to-audit with 30-day notice; sub-processor change notification within 15 days. Designed to satisfy Ingrid Larsson\'s board mandate and Eva Braun\'s DPO requirements without requiring full MSA re-execution — critical given the March 7 deadline.',
  },
  {
    id: 'doc_apollo_15',
    type: 'Intel',
    project: 'Project Apollo',
    title: 'Competitive Assessment — Vertex Dynamics Account',
    snippet:
      'Vertex Dynamics previously evaluated Salesforce (Data Cloud) and Microsoft (Fabric) for overlapping use cases. Salesforce was eliminated in November 2025 due to inability to guarantee EU data sovereignty at Frankfurt specifically. Microsoft remains a secondary consideration for CTO Viktor Petrov but Ingrid Larsson is committed to our platform for product reasons. Key differentiator: our contractually binding Frankfurt region SLA versus Microsoft\'s "EU boundary" claim without Frankfurt specificity.',
  },
  {
    id: 'doc_apollo_16',
    type: 'Brief',
    project: 'Project Apollo',
    title: 'Executive Sponsor Brief — Vertex Dynamics (Prepared for CRO, March 3)',
    snippet:
      'One-page brief prepared by Alex Chen for David Park (CRO) for today\'s 11:00 AM 1:1. Summarizes: deal value $4.2M ACV, two open blockers (data residency, liability cap), close deadline March 7 driven by Vertex FY, Q1 attainment impact (61% → 84% if Apollo closes). Recommends: CRO call to Tomás Reyes (completed this morning), pre-authorization of 1.5× liability cap (completed via Slack at 8:44 AM), Elena Vasquez direct engagement with Marcus Webb (initiated).',
  },
  {
    id: 'doc_apollo_17',
    type: 'Summary',
    project: 'Project Apollo',
    title: 'Commercial Terms Summary — Project Apollo',
    snippet:
      'Financial summary of Apollo deal terms: $4.2M ACV ($3.6M platform + $600K professional services), net-60 payment terms (Deal Desk approved Feb 28), 18-month initial term with auto-renewal, 3% annual price escalation clause. Liability cap: currently 1× ACV ($4.2M) in our standard terms; Vertex requesting 2× ACV ($8.4M); CRO pre-authorized up to 1.5× ACV ($6.3M) as of March 3 morning. Year 2 discount: 5% approved by Deal Desk.',
  },
  {
    id: 'doc_apollo_18',
    type: 'Technical',
    project: 'Project Apollo',
    title: 'Technical Architecture Proposal — Vertex Dynamics Deployment',
    snippet:
      'Two-region architecture proposal for Vertex Dynamics prepared by Jamie Reyes and reviewed by Viktor Petrov (Vertex CTO) in January. Primary processing in Frankfurt (eu-central-1) for EU customer data; US-East as backup for non-EU operations. EU customer PII never crosses EU boundary. Latency benchmarks: <50ms p99 for EU endpoints, matching Vertex\'s SLA expectations. Viktor Petrov signed off on the architecture — technical risk is resolved; legal risk remains.',
  },
  {
    id: 'doc_apollo_19',
    type: 'Plan',
    project: 'Project Apollo',
    title: 'Q1 Close Plan — Project Apollo (Internal, Updated March 2)',
    snippet:
      'Internal close plan authored by Alex Chen, last updated March 2. Critical path: March 3 — confirm EU data residency position and liability cap commitment with Vertex on 9:30 AM call; March 4 — Elena Vasquez sends revised MSA to Marcus Webb; March 5 — Vertex legal review; March 6 — remaining redlines resolved; March 7 — execution signatures. Risk: any single-day slip pushes past Vertex FY close, triggering budget re-authorization delay of 4–6 weeks. Contingency: CRO authorized to extend Vertex\'s budget window if needed.',
  },
  {
    id: 'doc_apollo_20',
    type: 'Contract',
    project: 'Project Apollo',
    title: 'Non-Disclosure Agreement — Vertex Dynamics (Executed Dec 1, 2025)',
    snippet:
      'Mutual NDA executed December 1, 2025. Two-year term, covers all confidential information exchanged during the Apollo evaluation and contracting process. Jurisdiction: New York. Signed by Alex Chen and Lena Schmidt (Vertex Procurement). Fully executed — no open items. Referenced in MSA preamble as the governing confidentiality agreement. Lena Schmidt is confirmed as the Vertex procurement point of contact for contract routing.',
  },

  // ── CATEGORY 2: PROJECT TITAN / MERIDIAN FINANCIAL (10 docs) ──

  {
    id: 'doc_titan_1',
    type: 'Contract',
    project: 'Project Titan',
    title: 'Project Titan — MSA Redline v1 (Meridian Financial, Feb 24)',
    snippet:
      'First-pass MSA redline from Meridian Financial legal team, received Feb 24. Meridian\'s counsel focused on data security provisions, SLA penalty structures, and FINRA compliance certifications. No significant commercial redlines — pricing and payment terms accepted as proposed. Legal review estimated at 3 weeks by Meridian counsel. Alex\'s team has 14 days remaining before the March 28 close date target.',
  },
  {
    id: 'doc_titan_2',
    type: 'Contract',
    project: 'Project Titan',
    title: 'Project Titan — Statement of Work',
    snippet:
      'SOW for Meridian Financial deployment. $1.8M ACV covering core platform plus the pre-built financial services compliance module. Implementation timeline: 120 days post-signature. Key requirements: SOC 2 Type II certification and FINRA data handling compliance documentation required before go-live. Budget allocation confirmed by Meridian procurement — pending contract execution.',
  },
  {
    id: 'doc_titan_3',
    type: 'Account Plan',
    project: 'Project Titan',
    title: 'Project Titan — 2026 Account Plan (Meridian Financial)',
    snippet:
      'Strategic plan for Meridian Financial. $1.8M ACV initial year; expansion potential to $3.2M by Year 2 with the portfolio analytics and risk management modules. Executive sponsor: Robert Chen (CFO). Champion: Diana Torres (Head of Digital). Procurement lead: James Park. Stage 5/7. Primary risk: Meridian\'s internal security review process takes 3–4 weeks and could push the close to Q2 if not expedited by Diana Torres.',
  },
  {
    id: 'doc_titan_4',
    type: 'Stakeholder Map',
    project: 'Project Titan',
    title: 'Stakeholder Map — Meridian Financial',
    snippet:
      'Decision hierarchy at Meridian Financial: Robert Chen (CFO) is economic buyer and final signatory. Diana Torres (Head of Digital) is technical champion — has Alex\'s relationship and is driving internal urgency. James Park manages procurement and contract routing. Patricia Okonkwo (General Counsel) handles legal review. CISO (name withheld in directory) must approve security questionnaire before procurement proceeds. Diana Torres is scheduled to facilitate the Robert Chen intro call.',
  },
  {
    id: 'doc_titan_5',
    type: 'Risk Register',
    project: 'Project Titan',
    title: 'Project Titan — Risk Register',
    snippet:
      'Two active risks: (1) Security questionnaire — CISO review pending; could take 2–4 weeks; Diana Torres is pushing for expedited review and expects approval by March 10. (2) Executive sponsor engagement — Robert Chen (CFO) not yet directly engaged with Alex; Diana needs to schedule intro call. March 28 close date has 7-day buffer before Q2. Lower urgency than Apollo but still on Q1 commit list.',
  },
  {
    id: 'doc_titan_6',
    type: 'Email',
    project: 'Project Titan',
    title: 'Email — Diana Torres (Meridian): Procurement Timeline Update (Feb 28)',
    snippet:
      'Email from Diana Torres, Feb 28. CISO security review is "moving faster than expected" — she anticipates approval by March 10. Diana is scheduling the Robert Chen (CFO) intro call with Alex and requests updated SOC 2 Type II certification and FINRA compliance documentation by March 7 to keep the review on track. Positive signal: Diana confirmed Meridian is not evaluating any other vendors at this stage.',
  },
  {
    id: 'doc_titan_7',
    type: 'Intel',
    project: 'Project Titan',
    title: 'Competitive Assessment — Meridian Financial',
    snippet:
      'Meridian evaluated three vendors before shortlisting: Palantir (eliminated for pricing), Databricks (strong technical but weak compliance module), and us. We won the technical evaluation in January 2026. Diana Torres confirmed in February that we are sole vendor pending procurement. Key win factor: our pre-built FINRA compliance module that competitors lack. No active competitive threat at this stage.',
  },
  {
    id: 'doc_titan_8',
    type: 'Meeting Notes',
    project: 'Project Titan',
    title: 'Meeting Notes — Meridian Financial Discovery Call (Jan 28, 2026)',
    snippet:
      'Discovery call attended by Alex Chen, Jamie Reyes, Diana Torres, and two Meridian product leads. Key requirements: FINRA data handling, SOC 2 Type II, real-time analytics on portfolio data. Budget confirmed at $1.5–2M, approved by CFO. Go-live timeline: Q3 2026 production. Alex committed to a customized compliance module demo by Feb 15 — delivered on schedule.',
  },
  {
    id: 'doc_titan_9',
    type: 'Proposal',
    project: 'Project Titan',
    title: 'Commercial Proposal — Meridian Financial (Delivered Feb 3)',
    snippet:
      'Formal commercial proposal: $1.8M ACV ($1.4M platform + $400K compliance module), net-45 payment terms, 18-month initial term. Proposal accepted in principle by Diana Torres on Feb 14; formal procurement review initiated Feb 24. No pricing objections — deal is held up solely by procurement security review and legal process. Deal Desk has pre-approved the commercial terms as submitted.',
  },
  {
    id: 'doc_titan_10',
    type: 'Contract',
    project: 'Project Titan',
    title: 'Non-Disclosure Agreement — Meridian Financial (Executed Jan 20, 2026)',
    snippet:
      'Mutual NDA executed January 20, 2026. Two-year term. Signed by Alex Chen and James Park (Meridian Procurement). Jurisdiction: Delaware. Fully executed and on file. Governs all confidential information exchanged during the Titan evaluation and contracting process. James Park is confirmed Meridian procurement contact.',
  },

  // ── CATEGORY 3: APEX INDUSTRIES RENEWAL (8 docs) ──

  {
    id: 'doc_apex_1',
    type: 'Contract',
    project: 'Apex Renewal',
    title: 'Apex Industries — Renewal Quote (2026–2027)',
    snippet:
      'Renewal quote for Apex Industries\' Year 3 contract (current contract expires March 15, 2026). $2.1M ACV including 5% price increase per auto-escalation clause. Deal Desk pre-approved a 10% loyalty discount if needed to prevent churn, bringing floor to $1.89M. CSM Jordan Lee flagged renewal as at-risk due to low platform utilization in Q4 2025 and Apex\'s internal reorganization that changed the primary champion.',
  },
  {
    id: 'doc_apex_2',
    type: 'Report',
    project: 'Apex Renewal',
    title: 'Apex Industries — Customer Health Score Report (Feb 2026)',
    snippet:
      'Customer health score for Apex Industries as of February 2026: Overall 58/100 (Red). Usage: 42% of licensed seats active, down from 71% in Q3 2025. Three P2 support tickets open with above-SLA resolution time (avg 8 days vs 5-day SLA). NPS: 24 (down from 41 a year ago). Primary risk factors: internal reorganization removed the original champion and reduced adoption. Jordan Lee\'s intervention plan active since February 1.',
  },
  {
    id: 'doc_apex_3',
    type: 'Risk Register',
    project: 'Apex Renewal',
    title: 'Apex Industries — Renewal Risk Assessment',
    snippet:
      'Risk assessment by Jordan Lee, reviewed by Alex. Primary risk: new Head of Technology (Brian Walsh) is evaluating alternatives including ServiceNow — not yet committed to renewal. Secondary risk: Q4 utilization drop (42% seat utilization) may be cited to demand price reduction beyond the pre-approved 10% floor. Mitigation: executive sponsor call March 8 (Alex joining for executive presence) and success report March 5 demonstrating $2.8M in documented cost savings.',
  },
  {
    id: 'doc_apex_4',
    type: 'Email',
    project: 'Apex Renewal',
    title: 'Email — Jordan Lee to Alex: Apex Renewal Status (March 1)',
    snippet:
      'Jordan Lee emailed Alex on March 1 with renewal update: Brian Walsh (new Head of Technology) accepted an intro call for March 8. Jordan notes Walsh is pragmatic and ROI-focused, not politically invested in switching vendors. The success report delivering $2.8M in documented cost savings will be the primary lever. Jordan recommends Alex attend the March 8 call for executive presence. No active competing proposal identified.',
  },
  {
    id: 'doc_apex_5',
    type: 'Account Plan',
    project: 'Apex Renewal',
    title: 'Apex Industries — Renewal Account Plan',
    snippet:
      'Renewal account plan with post-reorganization stakeholder mapping. Brian Walsh (Head of Technology) is the new technical decision maker. CFO Helen Park retains budget authority. Renewal strategy: lead with ROI data from success report, offer 10% loyalty discount if needed, propose expanded scope (analytics module) to increase stickiness and set Year 4 expansion path. Target: renewal at $2.1M with 3-year term to lock in the relationship.',
  },
  {
    id: 'doc_apex_6',
    type: 'Report',
    project: 'Apex Renewal',
    title: 'Apex Industries — Annual Usage Report (Full Year 2025)',
    snippet:
      'Platform usage report for Apex Industries, 2025. Quantified outcomes: $2.8M in documented cost savings across 3 business units, 34% reduction in manual processing time, 99.4% platform uptime (above contracted SLA of 99.2%). Q4 utilization dip (71% → 42%) attributed to workforce restructuring, not platform performance issues. Jordan Lee will deliver this report on March 5 as the anchor document for the renewal conversation with Brian Walsh.',
  },
  {
    id: 'doc_apex_7',
    type: 'Meeting Notes',
    project: 'Apex Renewal',
    title: 'Meeting Notes — Apex Industries Renewal Kick-off Call (Feb 15, 2026)',
    snippet:
      'Initial renewal conversation with Apex Industries. Jordan Lee and Alex Chen participated. Helen Park (CFO) attended on the Apex side — original champion was still transitioning out. Helen indicated renewal budget is approved in principle but contingent on demonstrating value given Q4 utilization concerns. She requested a formal success report. Brian Walsh was not yet in role at the time of this call.',
  },
  {
    id: 'doc_apex_8',
    type: 'Notes',
    project: 'Apex Renewal',
    title: 'CSM Handoff Notes — Apex Industries (Jordan Lee)',
    snippet:
      'CSM handoff notes documenting the stakeholder transition. Original champion (departed Dec 2025) had driven adoption in 2024 — his departure directly caused the utilization drop. Brian Walsh (new Head of Tech) joined Feb 1, 2026. Jordan has built initial rapport with Walsh over two calls. Helen Park (CFO) is the ultimate retention decision-maker. No competitive intelligence suggests an active evaluation — primary risk is inertia and price sensitivity from Walsh.',
  },

  // ── CATEGORY 4: PROJECT NEXUS / QUANTUM HEALTH (7 docs) ──

  {
    id: 'doc_nexus_1',
    type: 'Proposal',
    project: 'Project Nexus',
    title: 'Commercial Proposal — Quantum Health (Project Nexus, Feb 10)',
    snippet:
      'Initial commercial proposal for Quantum Health, a Series C digital health startup (600 employees, $180M raised). $1.1M ACV for health data analytics platform. Decision expected Q2 2026 — not a Q1 close target. Alex assigned AE Connor Walsh as day-to-day owner. Alex noted in the internal email chain: "Good potential for Q2 — keep it warm, not a Q1 priority."',
  },
  {
    id: 'doc_nexus_2',
    type: 'Email',
    project: 'Project Nexus',
    title: 'Email — Connor Walsh to Alex: Nexus Discovery Summary (Feb 18)',
    snippet:
      'AE Connor Walsh summarized the Quantum Health discovery call. Key requirements: HIPAA compliance, real-time clinical data processing, Epic EHR FHIR API integration. Budget approved at $1–1.5M. Timeline: vendor decision by May 2026. Primary contact is Sarah Park (CTO, Quantum Health). Connor noted Arcadia (competitor) has a board relationship — CEO engagement needed to counter. Alex marked as Q2 priority.',
  },
  {
    id: 'doc_nexus_3',
    type: 'Account Plan',
    project: 'Project Nexus',
    title: 'Project Nexus — Account Plan (Quantum Health)',
    snippet:
      'Account plan for Quantum Health. $1.1M ACV initial; expansion to $2.8M by Year 2 (clinical analytics + population health modules). Stage 3/7 as of March 2026. Champion: Sarah Park (CTO). Economic buyer: Dr. James Liu (CEO) — not yet engaged. Q2 2026 close target. CFO and board-level engagement needed to close deal before Q3. Not in Q1 forecast or attainment calculations.',
  },
  {
    id: 'doc_nexus_4',
    type: 'Intel',
    project: 'Project Nexus',
    title: 'Competitive Assessment — Quantum Health',
    snippet:
      'Quantum Health evaluating three vendors: us, Health Catalyst (claims analytics incumbent), and Arcadia. We are competing for the real-time clinical data layer. Key differentiator: Epic FHIR integration and HIPAA-certified data pipeline. Risk: Arcadia has a board relationship via the CEO\'s prior company. Sarah Park (CTO) is our champion but may lack board-level leverage to overcome Arcadia\'s relationship advantage.',
  },
  {
    id: 'doc_nexus_5',
    type: 'Technical',
    project: 'Project Nexus',
    title: 'Technical Requirements — Quantum Health',
    snippet:
      'Requirements from Quantum Health. Must-have: HIPAA BAA, Epic EHR FHIR API integration, data residency in US-East or US-West, real-time processing latency <100ms for clinical alerts. Nice-to-have: HL7 v2 legacy integration, population health dashboard. Jamie Reyes assessed: all must-haves met; HL7 v2 requires 8-week implementation effort. No EU data residency requirement — simpler compliance profile than Apollo.',
  },
  {
    id: 'doc_nexus_6',
    type: 'Stakeholder Map',
    project: 'Project Nexus',
    title: 'Stakeholder Map — Quantum Health',
    snippet:
      'Decision hierarchy at Quantum Health: Sarah Park (CTO) is technical buyer and primary champion. Dr. James Liu (CEO) is economic buyer — not yet directly engaged. CFO Patricia Rao holds budget approval. Board observer from lead VC firm has informal influence on enterprise software decisions. Strategy: elevate from CTO to CEO level; VC board observer relationship could be leveraged for warm intro.',
  },
  {
    id: 'doc_nexus_7',
    type: 'Contract',
    project: 'Project Nexus',
    title: 'Non-Disclosure Agreement — Quantum Health (Executed Feb 5, 2026)',
    snippet:
      'Mutual NDA executed February 5, 2026. One-year term with auto-renewal. Includes HIPAA-specific confidentiality provisions for protected health information. Signed by Alex Chen and Sarah Park (CTO, Quantum Health). Jurisdiction: California. HIPAA BAA will be negotiated separately during the contracting phase. Nexus is in early evaluation — no commercial terms under discussion yet.',
  },

  // ── CATEGORY 5: OTHER PROSPECTS / PIPELINE (5 docs) ──

  {
    id: 'doc_other_1',
    type: 'Proposal',
    project: 'Pipeline',
    title: 'ClearPath Corp — Initial Proposal (Q2 Target)',
    snippet:
      'ClearPath Corp, logistics and supply chain company (1,200 employees). Initial proposal for $900K ACV sent Feb 20, 2026. Stage 2/7. AE Maria Santos managing. Discovery call scheduled March 10. No strong champion identified yet. Q2 2026 close target — not in Q1 forecast or Alex\'s current focus.',
  },
  {
    id: 'doc_other_2',
    type: 'Proposal',
    project: 'Pipeline',
    title: 'Stellar Energy — RFP Response (12-Vendor Evaluation)',
    snippet:
      'RFP response submitted to Stellar Energy (mid-market energy company) on Feb 14. $750K ACV. Stellar is in a 12-vendor RFP; we made the final 4. Decision expected April 2026. Primary evaluation criterion is price — we are not the cheapest option. AE recommendation: qualify further before committing significant SE resources. Q2–Q3 2026 close estimate.',
  },
  {
    id: 'doc_other_3',
    type: 'Notes',
    project: 'Pipeline',
    title: 'Pacific Trust — Discovery Notes (Feb 22)',
    snippet:
      'Discovery call notes from February 22 with Pacific Trust (regional bank, 2,000 employees). $1.2M ACV potential. Stage 2/7. Strong interest from COO in real-time reporting capabilities. Compliance profile similar to Meridian Financial. AE to conduct technical deep-dive in March. Q3 2026 close estimate — not in near-term forecast.',
  },
  {
    id: 'doc_other_4',
    type: 'Proposal',
    project: 'Pipeline',
    title: 'MedTech Partners — Initial Proposal (Jan 30)',
    snippet:
      'Proposal sent to MedTech Partners (medical device manufacturer) for $1.4M ACV manufacturing analytics platform. Stage 3/7. Champion: VP of Operations. No proposal response for 3 weeks — AE following up March 3. Risk of deal going cold. Q3 2026 close target. Alex flagged for AE check-in this week.',
  },
  {
    id: 'doc_other_5',
    type: 'Email',
    project: 'Pipeline',
    title: 'Nordic Pharma — Introductory Email and Positive Response (Feb 28)',
    snippet:
      'Cold outreach to Nordic Pharma (European pharmaceutical company) in January 2026 received a positive response on Feb 28 from their VP of Digital Transformation requesting a discovery call. Stage 1/7. EU data residency and GDPR compliance will likely be key requirements given Nordic\'s EU operations. Q3/Q4 2026 close potential. Assigned to AE for initial qualification.',
  },

  // ── CATEGORY 6: INTERNAL SALES OPERATIONS (15 docs) ──

  {
    id: 'doc_salesops_1',
    type: 'Playbook',
    project: 'Sales Operations',
    title: 'Q1 2026 Enterprise Sales Playbook',
    snippet:
      'Updated Q1 2026 playbook covering deal strategy, legal escalation paths, and close plan templates. Includes the "Q1 Crunch Protocol" for Stage 6+ deals: daily CRO updates, legal turnaround SLA of 24 hours, executive sponsor engagement required. Section 7 covers EU data residency deal patterns and recommends using Amendment 3 (EU Data Residency Addendum) rather than full MSA re-negotiation. Alex contributed to Section 7 based on two prior EU data residency deals she closed in 2025.',
  },
  {
    id: 'doc_salesops_2',
    type: 'Report',
    project: 'Sales Operations',
    title: 'Pipeline Report — Week of Feb 24, 2026',
    snippet:
      'Weekly pipeline report as of Feb 24. Q1 total committed pipeline: $14.2M. Best case: $18.8M. Booked: $11M (61% of $18M quota). Key Q1 deals in final stages: Apollo $4.2M (Stage 6, March 7 close), Titan $1.8M (Stage 5, March 28 close), Apex $2.1M (Renewal, March 15 close). At current trajectory: team reaches 84% if Apollo closes, 95% if all three close. Below-quota outcome (below 80%) triggers partial commission holdback.',
  },
  {
    id: 'doc_salesops_3',
    type: 'Guide',
    project: 'Sales Operations',
    title: 'Deal Desk Process Guide',
    snippet:
      'Internal guide for deal desk approvals and non-standard term escalation. Approval tiers: Discounts >10% need VP approval; >15% need CRO approval. Liability caps above 1× ACV require legal review and CRO sign-off. Net-60+ payment terms require CFO notification. Custom DPA or data residency provisions require VP Legal review. Apollo currently has two non-standard items in process: 1.5× liability cap (CRO approved this morning) and EU data residency addendum (VP Legal preparing).',
  },
  {
    id: 'doc_salesops_4',
    type: 'Policy',
    project: 'Sales Operations',
    title: 'Sales Compensation Structure 2026',
    snippet:
      'Alex\'s 2026 structure: Base salary $180K. Variable: $220K at 100% quota attainment ($18M ARR). Commission rate: 1.2% of ACV for in-quarter closes. Accelerator: 1.5× multiplier above 100% quota attainment; 0.8× multiplier below 80%. Q1 current at 61% — Apollo alone moves to 84% (within 0.8× zone). Apollo + Apex = 96.1% (approaching standard band). Apollo + Apex + Titan = 106.1% (1.5× accelerator kicks in). Financial stakes are significant.',
  },
  {
    id: 'doc_salesops_5',
    type: 'Meeting Notes',
    project: 'Sales Operations',
    title: 'CRO 1:1 Notes — David Park & Alex Chen (Feb 28, 2026)',
    snippet:
      'Most recent CRO 1:1. Three executive actions approved: (1) pre-authorize liability cap up to 1.5× ACV on Apollo (communicated via Slack this morning at 8:44 AM); (2) schedule CEO relationship call to Tomás Reyes at Vertex (email sent this morning); (3) approve 10% loyalty discount for Apex renewal if needed. David emphasized Apollo as the team\'s Q1 "must-win" and authorized Alex to escalate legal resolution to Elena Vasquez with same-day response SLA starting March 3.',
  },
  {
    id: 'doc_salesops_6',
    type: 'Meeting Notes',
    project: 'Sales Operations',
    title: 'Q1 Forecast Call Notes — Feb 27, 2026',
    snippet:
      'Weekly forecast call with sales leadership. Q1 status: $11M booked, $7M committed pipeline (Apollo + Titan + Apex). Discussion focused on Apollo\'s legal blockers — estimated to push deal to Q2 if not resolved by March 5. Decision: escalate Apollo legal to VP Legal with 24-hour turnaround SLA starting March 3 (today). David Park: company needs at least $15M Q1 (83% attainment) to meet board expectations from January earnings call.',
  },
  {
    id: 'doc_salesops_7',
    type: 'Guide',
    project: 'Sales Operations',
    title: 'Enterprise Deal Review Criteria',
    snippet:
      'Criteria for Q1 "must-close" designation: ACV >$2M, Stage 6+, close date within 30 days, identified economic buyer. All three of Alex\'s Q1 deals meet this threshold. Criteria for CRO escalation: legal blocker lasting >5 days, competitive displacement risk, or budget expiry risk. Apollo meets all three CRO escalation criteria as of March 3. Playbook mandates daily executive check-ins and 24-hour legal SLA for CRO-escalated deals.',
  },
  {
    id: 'doc_salesops_8',
    type: 'Report',
    project: 'Sales Operations',
    title: 'Q1 Quota Attainment Tracker — Updated March 3, 2026',
    snippet:
      'Real-time attainment tracker as of March 3 morning. Alex Chen: $11M booked of $18M quota = 61.1%. Three close scenarios: (1) Apollo only closes by March 7 → Alex at 84.4%; (2) Apollo + Apex close → Alex at 96.1%; (3) Apollo + Apex + Titan close → Alex at 106.1% (1.5× accelerator activates). Team total: $38.4M of $62M = 61.9%. Board threshold is $51.5M team total (83.1%).',
  },
  {
    id: 'doc_salesops_9',
    type: 'Policy',
    project: 'Sales Operations',
    title: 'Sales Escalation Policy',
    snippet:
      'Escalation levels for deal blockers. Level 1 (AE): up to 10% discount, standard DPA. Level 2 (VP Sales/Alex): 10–15% discount, standard liability cap 1× ACV. Level 3 (CRO): discounts >15%, liability cap 1–1.5× ACV, custom data residency provisions. Level 4 (CEO): deals >$5M ACV or liability cap >1.5× ACV. Apollo is currently at Level 3 (CRO approved 1.5× liability cap; EU data residency provision is Level 3 with VP Legal co-approval). Marcus Webb\'s demand for 2× ACV would require Level 4 CEO involvement.',
  },
  {
    id: 'doc_salesops_10',
    type: 'Guide',
    project: 'Sales Operations',
    title: 'Enterprise Account Onboarding Guide',
    snippet:
      'Post-signature onboarding process for enterprise accounts. For EU data residency accounts: Frankfurt region provisioning requires 15-business-day lead time after contract execution. For Apollo (if signed March 7): provisioning begins March 10, EU region ready by March 31. This timeline was communicated to Vertex Dynamics in the technical architecture proposal and is consistent with Phase 2 SOW deliverables.',
  },
  {
    id: 'doc_salesops_11',
    type: 'Guide',
    project: 'Sales Operations',
    title: 'Partner Program Guide 2026',
    snippet:
      'Updated partner program guidelines. AWS co-sell motion is relevant for EU data residency — our Frankfurt region runs on AWS eu-central-1 and AWS partnership supports SLA commitments. AWS co-sell on Apollo was explored in November 2025 but not pursued per Vertex\'s preference for a direct contract. AWS partnership documentation can be referenced to reinforce Frankfurt availability to Ingrid Larsson on today\'s call.',
  },
  {
    id: 'doc_salesops_12',
    type: 'Report',
    project: 'Sales Operations',
    title: 'Territory Map — Q1 2026 Enterprise North America',
    snippet:
      'Territory assignment for Alex\'s team. Alex owns Fortune 500 technology and industrial accounts in the Northeast and West Coast. Total team quota: $62M ACV. Top 10 accounts by ACV potential include Apollo, Titan, and Apex in the top 5 positions. Three AEs (Connor Walsh on Nexus, Maria Santos on ClearPath, James Kim on Southeast territory) report to Alex with individual quotas. Alex\'s personal quota is 75% of team total.',
  },
  {
    id: 'doc_salesops_13',
    type: 'FAQ',
    project: 'Sales Operations',
    title: 'Sales Compensation FAQ 2026',
    snippet:
      'Key Q&A on 2026 compensation. Q: "Does a deal signed in Q1 but invoiced in Q2 count for Q1 quota?" A: Yes, execution date determines quarter attribution. Q: "What happens if a deal slips due to legal delays not caused by the AE?" A: Deal Desk may petition comp team for quarter-carry on a case-by-case basis with CRO approval. Q: "What is the commission rate for multi-year deals?" A: Year 1 ACV at full 1.2% rate; Year 2+ at 50% rate in the quarter of signature.',
  },
  {
    id: 'doc_salesops_14',
    type: 'Guide',
    project: 'Sales Operations',
    title: 'CRM Data Standards and Pipeline Hygiene Guide',
    snippet:
      'CRM data standards requiring stage updates within 24 hours of significant developments. Alex updated Apollo to Stage 6/7 at 8:31 AM this morning after receiving the MSA redline v3. Stage 7 definition: contract out for signature. Policy: close dates must reflect realistic execution date. Alex adjusted Apollo close date to March 7 in CRM this morning, reflecting the Vertex FY deadline constraint.',
  },
  {
    id: 'doc_salesops_15',
    type: 'Summary',
    project: 'Sales Operations',
    title: 'SKO 2026 Summary — Key Themes and CRO Commitments',
    snippet:
      'Summary of the 2026 Sales Kickoff (January 2026). Three key commitments from David Park (CRO): (1) Legal turnaround SLA reduced to 48 hours for enterprise deals (previously 5 days); (2) CRO personal involvement in top 3 deals per quarter; (3) EU expansion as top geographic priority for 2026. Apollo was cited by the CRO as the "flagship Q1 EU deal" at SKO. David Park publicly committed to supporting EU data residency provisions as a company-wide priority.',
  },

  // ── CATEGORY 7: LEGAL & COMPLIANCE (10 docs) ──

  {
    id: 'doc_legal_1',
    type: 'Legal',
    project: 'Legal',
    title: 'EU Data Residency Position Paper (Internal Legal, Updated Feb 28)',
    snippet:
      'Internal position paper authored by Elena Vasquez (VP Legal), last updated Feb 28, 2026. Documents the company\'s contractual posture on EU data residency: standard language offers "EU region processing" generally; premium Amendment 3 offers specific Frankfurt (eu-central-1) designation with 99.9% uptime SLA and right-to-audit with 30-day notice. This addendum is pre-approved for deals >$2M ACV by CRO and board. Alex downloaded this document at 8:38 AM in preparation for today\'s 9:30 AM Vertex call.',
  },
  {
    id: 'doc_legal_2',
    type: 'Legal',
    project: 'Legal',
    title: 'Liability Cap Precedents Memo (Internal Legal)',
    snippet:
      'Memo cataloging precedents for liability cap negotiations in enterprise deals. Out of 47 enterprise deals above $3M ACV in 2024–2025: 31 closed at 1× ACV, 12 at 1.25× ACV, 3 at 1.5× ACV (all involving EU data processing or regulated industries), 1 at 2× ACV (a strategic partnership requiring board approval). Elena Vasquez confirmed that 1.5× is within precedent for EU data processing deals — making the CRO\'s pre-authorization defensible. Marcus Webb\'s demand for 2× ACV would be a new precedent requiring board sign-off.',
  },
  {
    id: 'doc_legal_3',
    type: 'Legal',
    project: 'Legal',
    title: 'Data Processing Addendum Template v4',
    snippet:
      'Standard DPA template v4 (updated January 2026). Three variants: (A) Standard — EU region generally; (B) Enhanced — specific region designation with audit rights; (C) Enterprise — full GDPR compliance package including DPO engagement provisions. Variant C is recommended for Apollo given Eva Braun\'s (Vertex DPO) requirements and the board-level data governance mandate. Alex\'s DPA draft v2 is based on Variant C.',
  },
  {
    id: 'doc_legal_4',
    type: 'Legal',
    project: 'Legal',
    title: 'GDPR Compliance Checklist — Enterprise Contracts',
    snippet:
      'GDPR compliance checklist for EU data processing contracts. Required items: Data Processing Addendum (Art. 28), Standard Contractual Clauses if applicable (Art. 46), Data Protection Impact Assessment reference, breach notification timeline (72 hours to supervisory authority), sub-processor list with 15-day change notice. Apollo\'s DPA draft v2 addresses all checklist items; Amendment 3 adds the Frankfurt-specific data residency clause that Eva Braun requires.',
  },
  {
    id: 'doc_legal_5',
    type: 'Legal',
    project: 'Legal',
    title: 'Standard Indemnification Clauses — Enterprise MSA',
    snippet:
      'Standard indemnification language for enterprise MSAs. Mutual indemnification for IP infringement (uncapped), data breach indemnification (capped at 2× ACV standard, 3× for financial services), general indemnification (capped at liability limit). Liability cap and indemnification cap are set at the same level — if Marcus Webb accepts 1.5× ACV on the liability cap, the data breach indemnification also moves to 1.5× ACV ($6.3M), which is within precedent for EU data processing deals.',
  },
  {
    id: 'doc_legal_6',
    type: 'Legal',
    project: 'Legal',
    title: 'IP Ownership Policy — Enterprise Software Contracts',
    snippet:
      'Company\'s standard IP ownership policy: we retain all platform IP; customer retains IP in their data and custom configurations; customers may not claim ownership of trained models or platform improvements. Embedded in standard MSA Section 11. Not contested in Apollo negotiation — Marcus Webb\'s redline comments focused on data residency and liability, not IP. Reference document in case Marcus raises IP questions as a negotiating tactic.',
  },
  {
    id: 'doc_legal_7',
    type: 'Legal',
    project: 'Legal',
    title: 'Legal Escalation Matrix — Enterprise Deals',
    snippet:
      'Legal approval thresholds for non-standard deal terms. Liability cap 1–1.5× ACV: Elena Vasquez (VP Legal) + CRO approval — both obtained as of March 3 morning. Liability cap >1.5× ACV: Elena + CRO + Board Legal Committee — not authorized, would require new approval cycle. Custom data residency provisions: Elena approval — in process. GDPR indemnification carve-outs: Elena + CRO. Apollo requires items 1 and 3; both are now in motion as of 8:44 AM today.',
  },
  {
    id: 'doc_legal_8',
    type: 'Legal',
    project: 'Legal',
    title: 'Data Processing Addendum FAQ (Internal Sales Team)',
    snippet:
      'FAQ for the sales team on DPA negotiations. Q: "Can we commit to a specific AWS region in the DPA?" A: Yes, via Amendment 3 for deals >$2M ACV with CRO approval — Frankfurt (eu-central-1) is our primary EU region. Q: "Can customers conduct audits?" A: Yes, 30-day notice with standard scope limits; reducible to 10 days for strategic accounts. Q: "What\'s the sub-processor change notice period?" A: 15 days standard; 10 days negotiable for strategic accounts like Apollo.',
  },
  {
    id: 'doc_legal_9',
    type: 'Legal',
    project: 'Legal',
    title: 'EU Standard Contractual Clauses — Module 2 Implementation Guide',
    snippet:
      'Internal guide for implementing EU SCCs in enterprise contracts. SCCs are required for EU-to-non-EU personal data transfers. For Apollo: if we commit to Frankfurt data residency, all of Vertex\'s EU customer data stays within the EU — potentially eliminating the need for SCCs and simplifying Vertex\'s GDPR compliance burden. Elena Vasquez confirmed this SCC simplification as a negotiating point that could resonate with Ingrid Larsson and Eva Braun as added value of the Frankfurt commitment.',
  },
  {
    id: 'doc_legal_10',
    type: 'Legal',
    project: 'Legal',
    title: 'Data Breach Response Plan — Enterprise SaaS',
    snippet:
      'Company\'s data breach response plan. Timeline: detection to customer notification within 24 hours; supervisory authority notification within 72 hours (GDPR Art. 33). Apollo\'s DPA includes the standard breach notification clause in Section 8. Marcus Webb\'s redline v3 did not flag breach notification as a contested point — this is aligned between parties. Plan referenced in DPA for completeness.',
  },

  // ── CATEGORY 8: MARKET & COMPETITIVE INTEL (10 docs) ──

  {
    id: 'doc_intel_1',
    type: 'Report',
    project: 'Intel',
    title: 'Gartner Magic Quadrant 2025 — Enterprise Data Analytics',
    snippet:
      'Gartner placed the company in the Leaders quadrant for enterprise data analytics (October 2025). Rated highest in "Ability to Execute" among Leaders. Key analyst notes: strong EU data sovereignty capabilities cited as a differentiator versus US-only competitors. Salesforce and Microsoft also in Leaders quadrant. Frankfurt region availability specifically called out as a competitive advantage for EU-regulated industries — a point Alex should reference on the 9:30 AM Vertex call to reinforce Ingrid\'s confidence in the decision.',
  },
  {
    id: 'doc_intel_2',
    type: 'Report',
    project: 'Intel',
    title: 'Win/Loss Analysis — Q4 2025',
    snippet:
      'Q4 2025 win/loss analysis. Overall win rate: 67% (up from 61% in Q3). Against Salesforce: 71% win rate. Against Microsoft: 58% win rate. Top win reasons: EU data residency capabilities (42% of EU wins), pre-built compliance modules (31%), customer support quality (19%). Top loss reasons: pricing (37%), Microsoft ecosystem lock-in (28%), incumbent advantage (24%). Average enterprise deal cycle: 4.2 months, down from 5.1 in Q3.',
  },
  {
    id: 'doc_intel_3',
    type: 'Intel',
    project: 'Intel',
    title: 'Competitive Battlecard — Salesforce Data Cloud (Jan 2026)',
    snippet:
      'Updated competitive battlecard for Salesforce Data Cloud. Key weaknesses: cannot guarantee Frankfurt-specific data residency; no contractual right-to-audit; standard liability cap is 1× ACV with no flexibility. Salesforce was eliminated from Vertex Dynamics evaluation in November 2025 specifically for these reasons. Counter-messaging: we offer a contractually binding Frankfurt commitment that Salesforce cannot match — critical for GDPR-regulated EU enterprises like Vertex.',
  },
  {
    id: 'doc_intel_4',
    type: 'Intel',
    project: 'Intel',
    title: 'Competitive Battlecard — Microsoft Fabric (Feb 2026)',
    snippet:
      'Competitive battlecard for Microsoft Fabric. Strengths: deep Azure integration, Teams/Office365 ecosystem, aggressive pricing. Weaknesses: EU data residency is "EU boundary" without Frankfurt-specific designation; liability cap 1× ACV with no exceptions; complex licensing. Counter-messaging: for regulated EU enterprises, our explicit Frankfurt SLA and GDPR-native DPA are contractually stronger. Viktor Petrov (Vertex CTO) explored Microsoft briefly but Ingrid Larsson chose our platform on product grounds.',
  },
  {
    id: 'doc_intel_5',
    type: 'Report',
    project: 'Intel',
    title: 'Deal Velocity Analysis — Q1 2026',
    snippet:
      'Analysis of Q1 pipeline deal velocity. Average days from Stage 5 to close: 23 days without legal complications; 41 days with EU data residency or custom legal provisions. Apollo entered Stage 5 on Feb 3 — today (March 3) is day 28, within the extended range for complex legal deals. Historical data: 85% of deals with legal blockers at day 28 close within 15 more days when legal receives a 24-hour turnaround SLA — matching the escalation decision made at yesterday\'s forecast call.',
  },
  {
    id: 'doc_intel_6',
    type: 'Report',
    project: 'Intel',
    title: 'Financial Services Vertical Report — 2026',
    snippet:
      'Market analysis of financial services opportunities. Total addressable market: $2.8B in North America enterprise data analytics for financial services. Our market share: 8%, growing at 34% YoY. Key buying triggers: regulatory compliance requirements (63%) and cost reduction (28%). Primary buyer profile: Head of Digital/Technology, CFO (ROI), compliance team (GDPR/FINRA). Meridian Financial (Titan) fits this profile precisely — Diana Torres and Robert Chen match the buy team archetype.',
  },
  {
    id: 'doc_intel_7',
    type: 'Report',
    project: 'Intel',
    title: 'Enterprise Segment Trends — Q1 2026',
    snippet:
      'Quarterly trends for enterprise buying. Three dominant patterns: (1) EU data sovereignty requirements in 78% of EU-affiliated enterprise deals — driven by 2025 regulatory enforcement actions; (2) Shorter contract review cycles — procurement teams under AI-competitive pressure; (3) Liability cap escalation — legal teams in regulated industries pushing for 1.5–2× ACV as AI risk awareness grows. All three trends are active in the Apollo negotiation simultaneously.',
  },
  {
    id: 'doc_intel_8',
    type: 'Report',
    project: 'Intel',
    title: 'Customer ROI Study 2025',
    snippet:
      'Customer ROI analysis across 38 enterprise accounts. Average documented ROI: 3.4× investment in Year 1. Top categories: process automation ($2.1M avg savings), compliance cost reduction ($800K avg savings), decision speed improvement ($1.3M avg revenue impact). Apex Industries is a featured case study with $2.8M in Year 2 documented savings — this data will be used in Jordan Lee\'s March 5 success report to anchor the renewal conversation with Brian Walsh.',
  },
  {
    id: 'doc_intel_9',
    type: 'Brief',
    project: 'Intel',
    title: 'Analyst Relations Brief — Q1 2026',
    snippet:
      'Analyst relations update for Q1 2026. Gartner briefing scheduled March 15 to discuss EU data residency capabilities — coinciding with Apollo close period. Key message for analysts: Frankfurt region commitment is contractually enforceable with SLA, unlike competitor "EU boundary" claims. Alex should reference the Gartner MQ Leaders placement during the 9:30 AM Vertex call to reinforce Ingrid\'s confidence in the deal.',
  },
  {
    id: 'doc_intel_10',
    type: 'Report',
    project: 'Intel',
    title: 'Competitive Win Rate Dashboard — Enterprise Deals (Through Feb 28)',
    snippet:
      'Win rate dashboard updated through Feb 28. Overall: 67%. EU-specific deals: 74% (highest segment). Financial services: 62%. Healthcare: 55%. Win rates peak when EU data residency is a customer requirement and we engage early — 82% win rate in that scenario. Apollo is in the EU-specific category at Stage 6 — historical data gives 74% baseline win probability. The engagement level (CRO, CEO letter, legal escalation) exceeds the historical benchmark.',
  },

  // ── CATEGORY 9: TECHNICAL (8 docs) ──

  {
    id: 'doc_tech_1',
    type: 'Technical',
    project: 'Technical',
    title: 'EU Data Center Specifications — Frankfurt Region',
    snippet:
      'Technical specifications for the Frankfurt EU data center. Infrastructure: AWS eu-central-1 (Frankfurt) primary, eu-west-1 (Ireland) as failover. Certifications: ISO 27001, SOC 2 Type II, C5 (German federal cloud security standard), GDPR Art. 32 technical controls. Uptime SLA: 99.95% actual (above the 99.9% contractual commitment in Amendment 3). All data remains within EU boundary — no cross-region replication without explicit customer consent. Physical security: Tier 4 data center with 24/7 monitoring.',
  },
  {
    id: 'doc_tech_2',
    type: 'Technical',
    project: 'Technical',
    title: 'Frankfurt Region Architecture Overview',
    snippet:
      'Architecture overview for Frankfurt region deployment. Two-zone active-active configuration within eu-central-1. Data residency guarantees: customer data at rest and in transit stays in Frankfurt; EU-native encryption key management (AWS KMS eu-central-1); audit logging retained 24 months per GDPR requirements. This architecture satisfies both Ingrid Larsson\'s board mandate and Eva Braun\'s DPO technical requirements as documented in the Vertex DPA draft v2.',
  },
  {
    id: 'doc_tech_3',
    type: 'Technical',
    project: 'Technical',
    title: 'Performance Benchmarks — Frankfurt Region (February 2026)',
    snippet:
      'February 2026 benchmark results for Frankfurt region. P50 latency: 18ms; P95: 34ms; P99: 47ms — all within Vertex Dynamics\'s <50ms SLA requirement. Throughput: 850K events/second sustained. Availability: 99.97% actual uptime in February. Vertex\'s expected workload: 400M events/day at peak — giving 25× headroom for growth. Jamie Reyes validated these benchmarks with Viktor Petrov in January 2026. Technical risk is resolved; only legal risk remains.',
  },
  {
    id: 'doc_tech_4',
    type: 'Technical',
    project: 'Technical',
    title: 'Data Sovereignty Technical Brief — EU Deployments',
    snippet:
      'Technical brief on data sovereignty for EU deployments. Key features: data jurisdiction enforcement (EU law governs all processing), contractual data residency commitment backed by technical controls, EU-specific encryption key management, sub-processor geographic restrictions. Addresses common concerns: "What prevents data leaving the EU?" (dual technical + contractual controls); "Can US government access EU data?" (EU-US Data Privacy Framework compliance documented). Directly relevant to Ingrid Larsson and Eva Braun\'s stated requirements.',
  },
  {
    id: 'doc_tech_5',
    type: 'Technical',
    project: 'Technical',
    title: 'Security Architecture Overview — Enterprise Platform',
    snippet:
      'Enterprise security architecture documentation. Multi-layer security: WAF/DDoS at perimeter, VPC isolation at network layer, RBAC/MFA at application layer, AES-256 encryption at rest and TLS 1.3 in transit. Quarterly third-party penetration testing — results available under NDA. SOC 2 Type II audit completed October 2025. EU-specific: C5 certification (German federal cloud security) maintained since 2024. Jamie Reyes shared this document with Viktor Petrov in January — technical validation is complete.',
  },
  {
    id: 'doc_tech_6',
    type: 'Technical',
    project: 'Technical',
    title: 'API Integration Guide — Enterprise Connectors',
    snippet:
      'Enterprise API integration documentation. Pre-built connectors: Salesforce, SAP, Workday, ServiceNow, Oracle, Epic EHR (FHIR API). EU deployments: all API traffic stays within eu-central-1 when using EU deployment. Vertex Dynamics integration scope: SAP (primary ERP) and proprietary data lake — both covered by native connectors. Jamie Reyes completed integration scoping in January 2026 and confirmed no custom development required for Vertex\'s go-live architecture.',
  },
  {
    id: 'doc_tech_7',
    type: 'Technical',
    project: 'Technical',
    title: 'Scalability White Paper — Enterprise Data Volumes',
    snippet:
      'Platform scalability white paper. Horizontal scaling tested to 10B events/day, 50TB/day data ingestion. Vertex Dynamics estimated workload: 400M events/day at peak — 25× headroom. EU deployment scales independently within eu-central-1 boundaries. Performance benchmarks consistent across scaling states. Viktor Petrov (Vertex CTO) reviewed and accepted this architecture in January — no open technical objections remain.',
  },
  {
    id: 'doc_tech_8',
    type: 'Technical',
    project: 'Technical',
    title: 'Compliance Certification Summary — EU Standards',
    snippet:
      'Compliance certifications for EU market. Current certifications: ISO 27001 (all regions), SOC 2 Type II (all regions), C5 (Frankfurt region only — German federal cloud security standard), CSA STAR Level 2. All certifications cover the technical controls claimed in Amendment 3. Alex performed an internal search for "Frankfurt region compliance certification" at 8:51 AM this morning — this document surfaced in top results and confirms the Frankfurt commitment is backed by third-party certification.',
  },

  // ── CATEGORY 10: HR / OPERATIONS (7 docs) ──

  {
    id: 'doc_hr_1',
    type: 'Summary',
    project: 'Operations',
    title: 'Q1 2026 All-Hands Summary (February 2026)',
    snippet:
      'All-hands meeting summary, February 2026. CEO highlighted Q1 revenue targets and the importance of EU market expansion as the top 2026 geographic priority. David Park (CRO) committed to supporting EU data residency negotiations as a company priority. Sales team Q1 quota reiterated at $62M team total. Apollo was mentioned by name as the flagship Q1 EU deal. HR update: new parental leave policy effective April 1. No org changes announced.',
  },
  {
    id: 'doc_hr_2',
    type: 'Report',
    project: 'Operations',
    title: 'OKR Tracker — Enterprise Sales Team (Q1 2026)',
    snippet:
      'Q1 OKR tracker for Alex\'s enterprise sales team. Key objectives: (1) Close $18M ARR — current progress 61%; (2) Win 3 strategic EU accounts — Apollo in final stage, Nexus in early evaluation; (3) Achieve 70%+ win rate — current 67%. Connor Walsh is ahead on pipeline generation for Nexus; Maria Santos is behind on meetings for ClearPath. OKR review with David Park scheduled March 15.',
  },
  {
    id: 'doc_hr_3',
    type: 'Policy',
    project: 'Operations',
    title: 'Travel & Expense Policy 2026',
    snippet:
      'Updated travel and expense policy. Business class authorized for flights >6 hours. Client entertainment limit: $250/person. Expenses >$5K require CRO approval. No changes relevant to current deal activity. Alex filed Feb 28 expense report covering SKO travel — cleared. Reference document only.',
  },
  {
    id: 'doc_hr_4',
    type: 'Guide',
    project: 'Operations',
    title: 'Benefits Guide 2026',
    snippet:
      '2026 benefits enrollment guide. Health, dental, vision, 401K with 4% company match, stock options vesting schedule. Open enrollment closed January 31. Next enrollment window October 2026. Reference document — not relevant to Alex\'s current deal activity or Q1 priorities.',
  },
  {
    id: 'doc_hr_5',
    type: 'Checklist',
    project: 'Operations',
    title: 'New Employee Onboarding Checklist',
    snippet:
      'Onboarding checklist for new hires. 30/60/90-day milestones, system access provisioning, manager check-in schedule. Reference document for the two open AE positions Alex posted in Q1. Not directly relevant to current deal closings.',
  },
  {
    id: 'doc_hr_6',
    type: 'Template',
    project: 'Operations',
    title: 'Performance Review Template — 2026',
    snippet:
      'Annual performance review template for the 2026 cycle. Reviews due June (mid-year) and December (annual). Key metrics for Alex\'s review: quota attainment (primary), strategic account wins (secondary). Q1 results will factor into the mid-year review. Reference document — not relevant to current deal activity.',
  },
  {
    id: 'doc_hr_7',
    type: 'Directory',
    project: 'Operations',
    title: 'Team Directory — Enterprise Sales (March 2026)',
    snippet:
      'Team directory for Alex\'s enterprise sales organization. Alex Chen (VP, North America Enterprise); direct reports: Connor Walsh (AE, West/Nexus), Maria Santos (AE, Northeast/ClearPath), James Kim (AE, Southeast), Tom Bradley (AE, Central); support: Jamie Reyes (SE Lead), Jordan Lee (CSM Lead), Sarah Kim (Deal Desk). Two AE positions currently open (posted Feb 2026). CRO: David Park.',
  },
]

// ============================================================
// QUERIES — 5 queries, 15 ranked results each
// ============================================================

export const queries = [

  // ── QUERY 1: Project Apollo status ──

  {
    id: 'query_1',
    text: 'Project Apollo status',
    responses: {
      persona_sales: {
        contextBrief: "Based on Alex's activity — opening the stakeholder map at 9:02 AM and downloading the MSA redline at 9:05 AM — she appears to be in active pre-call preparation for her 9:30 AM meeting with Vertex Dynamics champion Ingrid Larsson, now less than 30 minutes away. Given the 4-day Q1 deadline and $1.2M ACV at stake, she is likely trying to build a complete picture of where Project Apollo stands across both open blockers (EU data residency and liability cap) before she gets on the phone. It seems probable she wants a single status view covering the approval chain from Tomás Reyes through Marcus Webb to Eva Braun and any outstanding action items she may need to address live on the call.",
        rankedDocumentIds: [
          'doc_apollo_9',
          'doc_apollo_19',
          'doc_apollo_8',
          'doc_apollo_7',
          'doc_apollo_13',
          'doc_apollo_3',
          'doc_apollo_4',
          'doc_apollo_5',
          'doc_apollo_1',
          'doc_apollo_2',
          'doc_apollo_14',
          'doc_apollo_16',
          'doc_salesops_2',
          'doc_salesops_8',
          'doc_apollo_12',
        ],
        reasoning: [
          {
            docId: 'doc_apollo_9',
            trace:
              'Ranked #1 because Alex\'s 9:30 AM call with Ingrid Larsson is 25 minutes away, and the 2026 Account Plan is the single most complete real-time status document for Project Apollo. It maps both open blockers (EU data residency and liability cap), the March 7 FY deadline, the full stakeholder approval chain (Tomás Reyes → Ingrid Larsson → Marcus Webb → Eva Braun), and the critical path to execution. Alex spent 3 minutes reviewing the stakeholder map just before this search — she is in pre-call preparation mode and needs the full deal status at a glance. This document directly answers what she is about to walk into.',
          },
          {
            docId: 'doc_apollo_19',
            trace:
              'Ranked #2 because the Q1 Close Plan is Alex\'s own working document, updated last night, and it maps each day from today (March 3) through the target execution date (March 7). With only 4 days left before Vertex\'s FY close and the budget re-authorization risk looming, Alex needs the day-by-day critical path. The plan names Elena Vasquez\'s legal delivery as the linchpin dependency — directly relevant given the #apollo-legal Slack exchange that occurred just this morning at 8:44 AM.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'Ranked #3 because Alex personally updated this Risk Register at 8:31 AM — 34 minutes ago — after pushing the CRM stage to 6/7. The register maps both active blockers with probability ratings, impact assessments, and owner assignments. With a client call in 25 minutes focused specifically on resolving these blockers, the Risk Register is the go-to reference for knowing exactly what ground needs to be covered and what the fallback contingencies are.',
          },
          {
            docId: 'doc_apollo_7',
            trace:
              'Ranked #4 because the February 5 QBR is the most recent structured meeting record with Vertex Dynamics. Critically, Ingrid Larsson first formally escalated data residency to top priority at that meeting — which is now corroborated by her 8:07 AM email this morning. Marcus Webb also indicated at the QBR that legal review from his side would take no more than 2 weeks from final positions, which validates the March 7 timeline math if positions are confirmed on today\'s call. Alex should have this precedent in mind.',
          },
          {
            docId: 'doc_apollo_13',
            trace:
              'Ranked #5 because the #apollo-exec Slack thread is the most recent executive alignment artifact, updated within the last 12 hours. It confirms two commitments Alex should factor into this morning\'s call: (1) David Park pre-authorized 1.5× ACV on the liability cap (formalized again via Slack this morning at 8:44 AM); (2) a CEO relationship email was sent to Tomás Reyes on the morning of March 3. Walking into the Vertex call knowing that executive-to-executive outreach is already in flight changes Alex\'s negotiating posture.',
          },
          {
            docId: 'doc_apollo_3',
            trace:
              'Ingrid\'s 8:07 AM email is a direct input to this morning\'s call agenda — her exact language ("non-negotiable for board approval") defines the stakes and the specific ask. Alex read this 58 minutes ago, making it the most recently consumed primary source document in this session.',
          },
          {
            docId: 'doc_apollo_4',
            trace:
              'Marcus Webb\'s most recent email on the liability cap is the second key call item. Understanding his stated rationale (2× ACV citing regulatory exposure and enterprise policy for deals >$3M) — and his openness to mutual caps and carve-outs — frames the negotiating room before Alex engages.',
          },
          {
            docId: 'doc_apollo_5',
            trace:
              'The #apollo-legal Slack documents Elena Vasquez\'s commitment to engage Marcus Webb directly and the CRO\'s pre-authorization — showing Alex that internal alignment is fully in place before she makes commitments on the 9:30 AM call.',
          },
          {
            docId: 'doc_apollo_1',
            trace:
              'The MSA Redline v3, received this morning at 8:02 AM, is the active legal working document. Its two flagged comments — Section 12.4 (liability cap) and Section 18.2 (data residency) — define the precise legal gaps that stand between Alex and a signed deal.',
          },
          {
            docId: 'doc_apollo_2',
            trace:
              'The SOW defines Phase 2\'s EU data infrastructure requirements, confirming that the contractual Frankfurt commitment in Amendment 3 aligns with the technical deliverables both sides have already agreed to. No SOW re-negotiation should be needed.',
          },
          {
            docId: 'doc_apollo_14',
            trace:
              'Amendment 3 is the contractual vehicle Elena is preparing to address the data residency blocker. Knowing its current draft language helps Alex speak to it precisely during today\'s call with Ingrid.',
          },
          {
            docId: 'doc_apollo_16',
            trace:
              'The Executive Sponsor Brief prepared for David Park summarizes the deal in one page — a useful final mental refresh for Alex in the 5 minutes before the 9:30 AM call begins.',
          },
          {
            docId: 'doc_salesops_2',
            trace:
              'The pipeline report contextualizes Apollo\'s importance within Q1: Alex is at 61% attainment and Apollo is the single deal that moves her to 84%. This perspective shapes the urgency and risk tolerance she brings to the negotiation.',
          },
          {
            docId: 'doc_salesops_8',
            trace:
              'The Q1 Quota Attainment Tracker shows the three close scenarios and their commission implications — confirming that Apollo is not merely a big deal but the one that determines whether Alex finishes Q1 in the standard band or the accelerator band.',
          },
          {
            docId: 'doc_apollo_12',
            trace:
              'Alex\'s Feb 28 deal desk email confirms that the pricing exception (net-60 terms, 5% Year 2 discount) is approved and factored into the $4.2M ACV — no commercial surprises to manage on today\'s call.',
          },
        ],
      },
      persona_se: {
        contextBrief: 'Based on Jamie\'s pre-call activity — reviewing benchmarks at 8:45 AM, downloading compliance certs at 8:52 AM, opening the technical architecture proposal at 9:05 AM — it appears they are assembling a complete technical status picture of Project Apollo specifically to prepare for the 9:30 AM call with Sarah Chen and Raj Patel. Given that Raj\'s security questionnaire arrived at 8:30 AM and Alex explicitly tasked Jamie with owning the technical track, Jamie is probably trying to confirm that every open technical item is covered before walking into that call. It seems likely they want to enter the room knowing the answer to every objection Sarah and Raj might raise, rather than discovering gaps live.',
        rankedDocumentIds: [
          'doc_apollo_18',
          'doc_tech_1',
          'doc_tech_3',
          'doc_tech_8',
          'doc_apollo_8',
          'doc_apollo_11',
          'doc_tech_4',
          'doc_tech_2',
          'doc_apollo_14',
          'doc_apollo_9',
        ],
        reasoning: [
          {
            docId: 'doc_apollo_18',
            trace:
              'The Technical Architecture Proposal directly answers the Apollo status query from Jamie\'s vantage point — it is the deployment blueprint for Vertex Dynamics covering EU-region data infrastructure, security controls, and integration architecture. With the 9:30 AM call with Sarah Chen and Raj Patel 22 minutes away, and Alex having explicitly tasked Jamie with owning the technical track at 8:38 AM, this is almost certainly the core document Jamie will walk through during the architecture review. Based on Raj\'s security questionnaire arriving at 8:30 AM, Jamie is likely cross-referencing this proposal against the specific technical questions they will need to answer live. The EU data isolation and Frankfurt-region deployment sections are probably the make-or-break elements of whether Vertex\'s infra team signs off today.',
          },
          {
            docId: 'doc_tech_1',
            trace:
              'The EU Data Center Specifications provide the foundational technical evidence for the data residency proof — Frankfurt region infrastructure details, data isolation boundaries, and network topology that either confirm or disprove whether the contractual commitment Ingrid Larsson is demanding can be delivered. Jamie reviewed benchmarks at 8:45 AM and cross-referenced the sovereignty brief at 9:00 AM, suggesting they are building a complete technical evidentiary picture. It seems probable Sarah Chen will push for specific infrastructure specs rather than high-level commitments, making this the most technically critical document on the call.',
          },
          {
            docId: 'doc_tech_3',
            trace:
              'The Frankfurt Region Performance Benchmarks directly address the latency and throughput questions that Vertex\'s infrastructure team is likely to raise about EU deployment viability. Jamie noted benchmarks showed sub-20ms latency to the DACH region at 8:45 AM — this is probably the key data point to preempt Sarah Chen\'s performance skepticism. If the benchmarks support the SLA commitment being drafted in the contract, this document probably unlocks both the technical and contractual data residency resolution in one step.',
          },
          {
            docId: 'doc_tech_8',
            trace:
              'The Compliance Certification Summary covering C5, SOC 2 Type II, and ISO 27001 directly answers the security questionnaire Raj Patel sent at 8:30 AM, which focused on third-party audit certifications and GDPR obligations. Jamie downloaded this document at 8:52 AM, suggesting they already identified it as critical call evidence. Raj\'s technical sign-off is a prerequisite for legal clearance of the MSA, making this one of the most consequential documents for Apollo\'s close probability — a satisfactory answer here likely unblocks the legal track entirely.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'The Apollo Risk Register provides a current view of every open technical blocker as of 8:31 AM — EU data residency and security architecture gaps that map directly to what Sarah and Raj will probe on the call. Based on Jamie\'s thorough pre-call preparation, they are likely verifying that no technical risk has been flagged internally that they haven\'t prepared an answer for. A surprise technical objection raised live with no prepared response could be the difference between Apollo closing on time or slipping past March 7.',
          },
          {
            docId: 'doc_apollo_11',
            trace:
              'The DPA Draft v2 represents what legal plans to commit to technically — Jamie needs this to ensure the architecture actually delivers what is being promised. It defines the data processing boundaries Jamie is expected to guarantee on the call.',
          },
          {
            docId: 'doc_tech_4',
            trace:
              'The Data Sovereignty Technical Brief provides the conceptual architecture underpinning the EU residency proof — useful for explaining the sovereignty approach at an executive level appropriate for Sarah Chen\'s depth.',
          },
          {
            docId: 'doc_tech_2',
            trace:
              'The Frankfurt Architecture Overview provides the infrastructure narrative and deployment diagram that supports the EU data center specs — relevant context for the technical discussion with Vertex\'s infra team.',
          },
          {
            docId: 'doc_apollo_14',
            trace:
              'The EU Data Residency Addendum Draft shows the contractual language legal is drafting — Jamie needs to understand these commitments to ensure the architecture can actually honor them before they are written into the contract.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'The Account Plan provides an overall Apollo status view including the technical workstream — Jamie can use it to confirm their understanding of the full deal picture beyond the specific technical items they own.',
          },
        ],
      },
      persona_ops: {
        contextBrief: 'Based on Priya\'s morning activity — pulling the pipeline report at 8:30 AM, reviewing forecast notes at 8:52 AM, and flagging the missing deal desk exception at 9:05 AM — it appears she is assembling an Apollo status picture not to understand the deal itself but to build a defensible close probability for the 10:00 AM VP Sales forecast review. Given that Apollo is the single largest swing in Q1 attainment (61% to 84% if closed) and she just identified a potential process gap, it seems likely she wants to distinguish between blockers that are days from resolution and ones that could push Apollo past March 7. It is probable she is trying to determine whether to call Apollo at high confidence or reduce her estimate before walking into that meeting.',
        rankedDocumentIds: [
          'doc_salesops_8',
          'doc_apollo_19',
          'doc_apollo_8',
          'doc_salesops_2',
          'doc_apollo_9',
          'doc_apollo_17',
          'doc_salesops_6',
          'doc_apollo_12',
          'doc_salesops_3',
          'doc_salesops_5',
        ],
        reasoning: [
          {
            docId: 'doc_salesops_8',
            trace:
              'The Q1 Quota Attainment Tracker is the most direct answer to Apollo status from Priya\'s perspective — it shows Apollo\'s contribution to Q1 attainment and is the primary document she is building the forecast narrative around for the 10:00 AM VP Sales review. Priya pulled this report at 8:30 AM and it is almost certainly the foundation of the forecast package she is preparing right now. With 52 minutes until the VP review, she is likely checking whether the current numbers reflect the new legal blockers surfaced in this morning\'s MSA redline or whether they need to be revised. This document answers the Apollo status question in the terms that matter most operationally: what does it mean for the Q1 number?',
          },
          {
            docId: 'doc_apollo_19',
            trace:
              'The Q1 Close Plan directly answers what Priya most needs to know — what milestones remain and what is the realistic probability of completing them by March 7? Given that she flagged the missing deal desk exception at 9:05 AM, she is likely trying to confirm whether that gap is reflected in the plan or represents an additional untracked risk. If the close plan shows unresolved items with no completion dates, her confidence call for the 10:00 AM review will likely need to drop below the 75% recorded in the Feb 27 forecast notes.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'The Risk Register shows the open blockers preventing Apollo from closing — two legal issues plus the deal desk exception Priya flagged — which she needs to translate into deal delay probability for the VP forecast. Based on her activity, she is likely counting the total number of unresolved items and assessing their individual timelines to build a defensible estimate. Each item in the register is a potential reason Apollo slips past March 7 and falls out of Q1 attainment.',
          },
          {
            docId: 'doc_salesops_2',
            trace:
              'The Pipeline Report gives Priya the broader Q1 context — she needs to know whether other deals in the commit or best-case bucket provide any buffer if Apollo slips. The report frames Apollo not just as a single deal but as the anchor of a specific attainment scenario she will present at 10:00 AM.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'The Account Plan provides the most complete narrative view of Apollo\'s status across all workstreams — deal stage, open items, and close path — which Priya needs to articulate the deal story to the VP beyond just a percentage. It is probably the source of the qualitative deal narrative she will deliver alongside the numbers.',
          },
          {
            docId: 'doc_apollo_17',
            trace:
              'The Commercial Terms Summary gives Priya the deal economics needed to report Apollo\'s contribution to Q1 accurately — ACV, payment terms, and pricing exceptions that affect revenue recognition.',
          },
          {
            docId: 'doc_salesops_6',
            trace:
              'The Feb 27 Forecast Call Notes show Apollo was called at 75% confidence less than a week ago — Priya needs this as the baseline to explain whether confidence has changed given this morning\'s new legal blockers.',
          },
          {
            docId: 'doc_apollo_12',
            trace:
              'The Pricing Exception Request is a pending deal desk item related to Apollo — Priya is tracking its approval status alongside the liability cap exception as part of the full process picture.',
          },
          {
            docId: 'doc_salesops_3',
            trace:
              'The Deal Desk Process Guide defines what steps are required before Apollo can close — since Priya flagged the missing exception at 9:05 AM, she needs this to confirm exactly what is outstanding and whether it is a hard blocking requirement.',
          },
          {
            docId: 'doc_salesops_5',
            trace:
              'The CRO 1:1 Notes show David Park\'s active engagement on Apollo — CRO-level visibility is a positive signal for close probability that Priya can use to justify a higher confidence call even while process gaps remain.',
          },
        ],
      },
    },
  },

  // ── QUERY 2: EU data residency — contractual options ──

  {
    id: 'query_2',
    text: 'EU data residency — contractual options',
    responses: {
      persona_sales: {
        contextBrief: "Given that the MSA redline v3 received at 8:02 AM flags Section 18.2 as requiring explicit Frankfurt region designation, and Ingrid Larsson's 8:07 AM email reiterating Frankfurt as a board mandate, it appears Alex is searching for contractual language she can bring into her 9:30 AM call with Ingrid Larsson to unblock this issue today. Based on the combination of the impending call, the March 7 Q1 deadline, and EU data residency being the primary open blocker, she likely wants to understand what legal positions and precedents are available — probably so she can propose a specific contractual path to Ingrid rather than leaving the item open. It seems she is trying to walk into that call with a concrete offer, not just an acknowledgment of the problem.",
        rankedDocumentIds: [
          'doc_legal_1',
          'doc_apollo_14',
          'doc_legal_9',
          'doc_apollo_11',
          'doc_legal_3',
          'doc_apollo_3',
          'doc_tech_1',
          'doc_tech_4',
          'doc_legal_4',
          'doc_tech_2',
          'doc_legal_8',
          'doc_apollo_5',
          'doc_apollo_1',
          'doc_tech_3',
          'doc_tech_8',
        ],
        reasoning: [
          {
            docId: 'doc_legal_1',
            trace:
              'Ranked #1 because Alex downloaded this document at 8:38 AM — just 27 minutes ago — specifically triggered by Ingrid Larsson\'s 8:07 AM email naming Frankfurt data residency as a board-mandated non-negotiable. The EU Data Residency Position Paper authored by Elena Vasquez is the definitive internal source on what contractual commitments the company can make and at what approval level. It documents that Amendment 3 (specific Frankfurt designation with 99.9% SLA and right-to-audit) is pre-approved for deals >$2M ACV — Apollo at $4.2M qualifies. This is the document Alex needs to brief herself before the 9:30 AM call and to confirm to Ingrid that a ready-to-execute solution exists. Your session also shows a prior search for "Project Apollo status" — the system carries that context forward, recognizing you\'ve already oriented on the deal overview and are now drilling into the specific contractual position rather than re-reading the status.',
          },
          {
            docId: 'doc_apollo_14',
            trace:
              'Ranked #2 because this is the actual contractual instrument that satisfies Ingrid Larsson\'s board requirement. Amendment 3, drafted by Elena Vasquez on March 2, proposes explicit Frankfurt (eu-central-1) designation, contractual 99.9% uptime SLA for EU processing, right-to-audit with 30-day notice, and sub-processor change notification within 15 days. Critically, it is designed as a standalone amendment to avoid full MSA re-execution — saving time that Alex does not have given the March 7 deadline. Alex should present this on today\'s call as the ready-to-execute solution. The prior "Project Apollo status" search in your session tells the system you already have the deal context loaded — Amendment 3 is elevated here as the immediate next action rather than background reading.',
          },
          {
            docId: 'doc_legal_9',
            trace:
              'Ranked #3 because this document reveals a significant added-value argument: if Frankfurt data residency is contractually committed, Vertex\'s EU customer data never leaves the EU, potentially eliminating the need for Standard Contractual Clauses under GDPR. Elena Vasquez flagged this SCC simplification as a negotiating point — reducing Ingrid\'s compliance burden is a tangible benefit beyond the base requirement, and it gives Alex a "yes, and..." angle to strengthen the proposal on today\'s call.',
          },
          {
            docId: 'doc_apollo_11',
            trace:
              'Ranked #4 because Alex downloaded the DPA draft v2 at 8:38 AM alongside the position paper — it is her other active preparation document for the 9:30 AM call. The DPA\'s Section 6 currently says "EU region" generally; Eva Braun (Vertex DPO) requires Frankfurt specifically. Understanding that Amendment 3 resolves this exact gap in the DPA — and that both documents can be updated together without re-execution — is the core message Alex needs to deliver to Ingrid.',
          },
          {
            docId: 'doc_legal_3',
            trace:
              'Ranked #5 because the DPA Template v4\'s three variants explain why the DPA can incorporate the Frankfurt designation under Variant C (Enterprise) without requiring new DPA execution from scratch. Alex can explain to Ingrid that the contractual and data governance documents are aligned and being updated in parallel — no additional approval cycles needed.',
          },
          {
            docId: 'doc_apollo_3',
            trace:
              'Ingrid\'s 8:07 AM email defines the precise contractual language Vertex requires — "explicitly name the Frankfurt region as primary processing location, with contractual SLA and right-to-audit." Amendment 3 was designed to satisfy this exact specification word for word.',
          },
          {
            docId: 'doc_tech_1',
            trace:
              'The EU Data Center Specifications confirm that Frankfurt is technically certified (C5, ISO 27001, SOC 2 Type II) and delivers 99.95% actual uptime — providing the technical foundation that makes the contractual commitment credible and enforceable.',
          },
          {
            docId: 'doc_tech_4',
            trace:
              'The Data Sovereignty Technical Brief addresses the questions Ingrid and Eva Braun are likely to raise about what prevents data from leaving the EU — equipping Alex with technically accurate answers if the call goes into detail.',
          },
          {
            docId: 'doc_legal_4',
            trace:
              'The GDPR Compliance Checklist confirms that Amendment 3 plus DPA v2 together satisfy all GDPR Art. 28 requirements — giving Alex confidence that the proposed package is complete and will pass Eva Braun\'s compliance review.',
          },
          {
            docId: 'doc_tech_2',
            trace:
              'Frankfurt architecture overview confirms the two-zone active-active configuration and data residency guarantees at the infrastructure level — technical backing for the 99.9% contractual SLA.',
          },
          {
            docId: 'doc_legal_8',
            trace:
              'The DPA FAQ directly answers: "Can we commit to a specific AWS region in the DPA?" — Yes, via Amendment 3. This is exactly the question Ingrid will ask, and Alex can answer it with confidence.',
          },
          {
            docId: 'doc_apollo_5',
            trace:
              'The #apollo-legal Slack shows Elena Vasquez already preparing to engage Marcus Webb — Alex can tell Ingrid that internal alignment on both legal blockers is in motion, not just the data residency piece.',
          },
          {
            docId: 'doc_apollo_1',
            trace:
              'MSA Redline v3 Section 18.2 is the specific location where Frankfurt must be named in the contract — knowing the section number lets Alex speak precisely to Ingrid about what text change is required.',
          },
          {
            docId: 'doc_tech_3',
            trace:
              'Frankfurt performance benchmarks (<50ms p99) confirm the proposed SLA is achievable and already validated with Viktor Petrov — removing any technical objection from Ingrid\'s side.',
          },
          {
            docId: 'doc_tech_8',
            trace:
              'The compliance certification summary is the one-stop reference Alex can cite to Ingrid: C5, SOC 2 Type II, and ISO 27001 all cover the Frankfurt region, confirming the commitment is backed by third-party audit.',
          },
        ],
      },
      persona_se: {
        contextBrief: 'Given that Jamie\'s 9:30 AM call is specifically about proving EU data residency to Sarah Chen and Raj Patel, and that Raj\'s security questionnaire arrived at 8:30 AM asking about GDPR obligations and data processing boundaries, it appears Jamie is searching for the intersection of technical capability and contractual commitment — specifically, what technical proof exists to back each option legal is considering. Based on Alex\'s assignment of the technical track at 8:38 AM, it seems probable Jamie wants to understand what legal is about to promise in the contract so they can confirm the architecture actually delivers it, rather than letting legal commit to something technically impossible to guarantee by March 7. It seems they are trying to align technical evidence with contractual options before either side makes an irrevocable commitment.',
        rankedDocumentIds: [
          'doc_tech_1',
          'doc_tech_4',
          'doc_tech_2',
          'doc_tech_8',
          'doc_tech_3',
          'doc_apollo_11',
          'doc_apollo_14',
          'doc_legal_1',
          'doc_legal_9',
          'doc_legal_4',
        ],
        reasoning: [
          {
            docId: 'doc_tech_1',
            trace:
              'The EU Data Center Specifications directly answer what is technically available to back a data residency contractual commitment — Frankfurt region infrastructure, data isolation boundaries, and network topology that legal can reference when drafting the amendment. This is likely the foundational document Jamie needs to validate before any written commitment is made. Based on Raj\'s security questionnaire and Alex\'s assignment of the technical track, Jamie is probably trying to confirm which capabilities can be contractually guaranteed versus which require qualifications or caveats that could complicate the legal language.',
          },
          {
            docId: 'doc_tech_4',
            trace:
              'The Data Sovereignty Technical Brief explains the architectural approach to EU data sovereignty — how data is isolated, processed, and stored within geographic boundaries — which underpins whatever contractual language legal chooses. Jamie cross-referenced this at 9:00 AM alongside Ingrid\'s contractual demands, suggesting they are actively mapping technical capability against what is being requested. This document likely defines the technical ceiling of what can be promised.',
          },
          {
            docId: 'doc_tech_2',
            trace:
              'The Frankfurt Architecture Overview provides the deployment diagram and infrastructure narrative that supports the contractual data residency commitment — Jamie likely needs this to validate that the architecture actually achieves the isolation and geographic restriction the contractual options describe.',
          },
          {
            docId: 'doc_tech_8',
            trace:
              'The Compliance Certification Summary provides third-party audit evidence (C5, SOC 2 Type II, ISO 27001) that validates the EU data residency architecture — a key requirement Raj Patel raised in this morning\'s questionnaire. Contractual options that reference these certifications are probably more defensible to Vertex\'s legal team than architectural commitments alone, and Jamie downloaded this at 8:52 AM specifically to prepare this evidence.',
          },
          {
            docId: 'doc_tech_3',
            trace:
              'The Frankfurt Performance Benchmarks confirm whether the proposed EU infrastructure can meet SLA commitments that may be embedded in the contractual options — if a specific latency target is required, this document provides the technical proof of feasibility that legal needs to make that commitment credibly.',
          },
          {
            docId: 'doc_apollo_11',
            trace:
              'The DPA Draft v2 shows what technical commitments legal is planning to embed in the Data Processing Addendum — Jamie needs to understand these to confirm the architecture can deliver them and to answer Raj\'s GDPR-specific questions on the call.',
          },
          {
            docId: 'doc_apollo_14',
            trace:
              'The EU Data Residency Amendment Draft is the contractual vehicle being negotiated — understanding its current language helps Jamie identify where technical backing is needed versus where the commitment is purely a legal drafting question.',
          },
          {
            docId: 'doc_legal_1',
            trace:
              'The EU Data Residency Position Paper outlines the internal legal position on what can be committed — Jamie needs this to understand the boundaries of what legal is willing to promise and where technical evidence might expand or constrain those options.',
          },
          {
            docId: 'doc_legal_9',
            trace:
              'The EU Standard Contractual Clauses Module 2 Implementation Guide defines the contractual mechanism for international data transfers — relevant for Jamie to understand if SCCs are being used as part of the data residency solution.',
          },
          {
            docId: 'doc_legal_4',
            trace:
              'The GDPR Compliance Checklist provides a systematic view of compliance requirements — Jamie likely needs this to ensure the technical commitments they are promising collectively satisfy the GDPR obligations Raj is asking about.',
          },
        ],
      },
      persona_ops: {
        contextBrief: 'Given that EU data residency is the primary open blocker on Project Apollo and Priya just identified a deal desk exception gap, it appears she is searching for contractual options not to understand the negotiation but to assess how quickly this blocker can be resolved — specifically, whether there is a ready-made contractual solution that legal can implement before March 7. Based on her 10:00 AM forecast review prep, Priya is probably trying to determine whether to call Apollo at high confidence or reduce her estimate, and the complexity of the EU data residency solution is probably the most important variable she needs to understand. It seems she wants to know if contractual options means a template that already exists or a novel negotiation that could take weeks.',
        rankedDocumentIds: [
          'doc_legal_1',
          'doc_apollo_14',
          'doc_apollo_3',
          'doc_apollo_11',
          'doc_legal_3',
          'doc_legal_9',
          'doc_apollo_1',
          'doc_salesops_7',
          'doc_tech_1',
          'doc_legal_8',
        ],
        reasoning: [
          {
            docId: 'doc_legal_1',
            trace:
              'The EU Data Residency Position Paper directly answers what contractual options exist internally — whether legal has pre-approved language, what conditions apply, and how long implementation takes. From Priya\'s perspective, this document determines whether this blocker is a two-day fix or a two-week problem, which is the single most important question for her 10:00 AM forecast confidence call. With 52 minutes until the VP review, she is likely trying to translate the complexity of this blocker into a probability rather than a legal detail, and the position paper probably tells her whether the option set is narrow and fast or broad and uncertain.',
          },
          {
            docId: 'doc_apollo_14',
            trace:
              'The EU Data Residency Amendment Draft is the document actively being negotiated — its current state tells Priya how far along the resolution actually is. If the draft already contains agreed language, the blocker is near resolution; if it is still marked up with unresolved gaps, it suggests multiple negotiation rounds remain before March 7. This is probably the most direct indicator of how close to resolution the data residency issue actually is.',
          },
          {
            docId: 'doc_apollo_3',
            trace:
              'Ingrid Larsson\'s 8:07 AM email specifying Frankfurt as a board mandate tells Priya exactly what is being demanded — which helps her assess whether the contractual options legal has available match the specific requirement. If legal\'s options include explicit Frankfurt designation language, the blocker is probably resolvable. If they don\'t, it suggests a gap that could push Apollo past March 7.',
          },
          {
            docId: 'doc_apollo_11',
            trace:
              'The DPA Draft v2 is the other legal document in flight alongside the amendment — Priya needs to know whether this represents additional negotiation complexity or a parallel process that can run simultaneously without extending the overall timeline.',
          },
          {
            docId: 'doc_legal_3',
            trace:
              'The DPA Template v4 shows whether there is a standard pre-approved template that could accelerate DPA execution — from an ops perspective, a ready template means faster close. If legal has to draft from scratch, that is additional time risk.',
          },
          {
            docId: 'doc_legal_9',
            trace:
              'The EU SCCs Module 2 Implementation Guide shows whether the SCC framework is the chosen contractual mechanism — a well-understood pre-approved mechanism suggests faster resolution than a novel approach.',
          },
          {
            docId: 'doc_apollo_1',
            trace:
              'The MSA Redline v3 shows the current contract state including Section 18.2 where Frankfurt data residency must be inserted — Priya needs to understand how many contract issues remain beyond data residency to assess total negotiation complexity.',
          },
          {
            docId: 'doc_salesops_7',
            trace:
              'The Enterprise Deal Review Criteria outlines what legal and commercial requirements must be met for a deal to close — Priya likely needs to confirm whether the data residency amendment requires additional internal approvals before execution.',
          },
          {
            docId: 'doc_tech_1',
            trace:
              'The EU Data Center Specifications show whether the technical infrastructure to support the contractual commitment already exists — if the capability is live, legal can commit without qualifications; if it requires buildout, the commitment becomes conditional and the negotiation gets longer.',
          },
          {
            docId: 'doc_legal_8',
            trace:
              'The DPA FAQ provides a quick reference on data processing agreement requirements — useful for Priya to quickly gauge DPA complexity without reading the full draft before her 10:00 AM review.',
          },
        ],
      },
    },
  },

  // ── QUERY 3: Liability cap — how far can legal go? ──

  {
    id: 'query_3',
    text: 'Liability cap — how far can legal go?',
    responses: {
      persona_sales: {
        contextBrief: "With the MSA redline v3 received at 8:02 AM showing Marcus Webb has marked Section 12.4 up from 1× to 2× ACV, and David Park's Slack pre-authorization at 8:44 AM of up to 1.5× for strategic deals, Alex appears to be trying to determine the precise boundary of what legal will accept before she raises the topic with Ingrid on the 9:30 AM call. Based on the gap between Vertex's ask (2×) and current policy (1×), she is likely looking for precedents from comparable deals that could justify the 1.5× position — probably so she can frame it as a meaningful concession rather than a hard no. It seems she wants to enter the call knowing exactly how far she can go and what evidence supports that ceiling.",
        rankedDocumentIds: [
          'doc_legal_2',
          'doc_apollo_4',
          'doc_salesops_5',
          'doc_apollo_1',
          'doc_legal_5',
          'doc_apollo_5',
          'doc_legal_7',
          'doc_apollo_17',
          'doc_apollo_8',
          'doc_salesops_3',
          'doc_salesops_9',
          'doc_apollo_9',
          'doc_apollo_14',
          'doc_legal_6',
          'doc_apollo_11',
        ],
        reasoning: [
          {
            docId: 'doc_legal_2',
            trace:
              'Ranked #1 because this memo is the direct answer to the query. It documents that 1.5× ACV is within precedent for EU data processing deals (3 prior cases in 2024–2025), while 2× ACV — Marcus Webb\'s demand — would set a new precedent requiring board sign-off. Alex needs this data to brief Elena Vasquez on the counteroffer and to frame the negotiation: 1.5× is non-exceptional given Apollo\'s profile as an EU data processing deal, but 2× is a categorically different ask that would stall the deal well past March 7. The CRO\'s pre-authorization of 1.5× this morning (8:44 AM Slack) makes the ceiling clear — and this memo justifies it. Your session context — having searched "EU data residency — contractual options" in a prior query — signals you\'ve already worked through blocker one and are now sequencing to blocker two; the system recognizes this pattern and treats the liability resolution documents as the primary surface.',
          },
          {
            docId: 'doc_apollo_4',
            trace:
              'Ranked #2 because Marcus Webb\'s email chain defines exactly what Alex is up against. His stated rationale — 2× ACV citing "regulatory exposure" and "standard enterprise policy for SaaS deals above $3M" — is the argument Elena must rebut. His note about openness to mutual caps and IP/data breach carve-outs reveals a potential compromise structure: if carve-outs are scoped correctly, the effective exposure at 1.5× ACV may be acceptable to Marcus without violating his policy. Alex needs to walk in knowing Marcus\'s position cold.',
          },
          {
            docId: 'doc_salesops_5',
            trace:
              'Ranked #3 because David Park\'s Feb 28 CRO 1:1 notes are the formal written record authorizing up to 1.5× ACV — confirmed again this morning via Slack at 8:44 AM. This document establishes the approval chain: the CRO has personally authorized the ceiling, it is within deal desk policy (per the Deal Desk Process Guide), and Elena can move immediately without additional internal approvals. Alex and Elena have full authority to offer 1.5× ACV to Marcus Webb today.',
          },
          {
            docId: 'doc_apollo_1',
            trace:
              'Ranked #4 because Section 12.4 of the MSA Redline v3 (received at 8:02 AM today) is the live legal document where Marcus marked up the liability cap from 1× to 2× ACV. This is the active working document — Elena\'s counter-redline will respond to Section 12.4 specifically. Knowing the exact section number and the current markup language helps Alex and Elena respond with a targeted counter rather than a full re-draft.',
          },
          {
            docId: 'doc_legal_5',
            trace:
              'Ranked #5 because the Standard Indemnification Clauses are contractually linked to the liability cap — if the cap moves to 1.5× ACV ($6.3M), the data breach indemnification cap also moves to 1.5× ACV. This is within precedent for EU data processing deals per the liability precedents memo. Understanding this linkage lets Alex anticipate Marcus\'s next question and come to the table with a complete package rather than resolving each clause separately.',
          },
          {
            docId: 'doc_apollo_5',
            trace:
              'The #apollo-legal Slack confirms Elena Vasquez is already engaged with a commitment to contact Marcus Webb directly today — Alex can tell Ingrid on the 9:30 AM call that legal teams are in direct contact, creating momentum on this blocker.',
          },
          {
            docId: 'doc_legal_7',
            trace:
              'The Legal Escalation Matrix confirms the approval path: Elena + CRO covers 1.5× ACV (both already obtained). Marcus\'s 2× demand would require Elena + CRO + Board Legal Committee — a point Alex can use to communicate why 2× cannot be agreed today and why 1.5× is the appropriate resolution.',
          },
          {
            docId: 'doc_apollo_17',
            trace:
              'The Commercial Terms Summary makes the dollar figures explicit: 1× ACV = $4.2M, 1.5× = $6.3M, 2× = $8.4M. Having these numbers at hand prevents any ambiguity in the legal exchange with Marcus Webb.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'The Risk Register categorizes the liability cap as "Medium Probability, High Impact" — indicating it is resolvable given the CRO pre-authorization now in hand, but remains the second most critical blocker after data residency.',
          },
          {
            docId: 'doc_salesops_3',
            trace:
              'The Deal Desk Process Guide confirms that liability caps above 1× ACV require legal review and CRO sign-off — both now obtained, clearing the internal approval path for Elena to move forward.',
          },
          {
            docId: 'doc_salesops_9',
            trace:
              'The Escalation Policy confirms Apollo is at Level 3 (CRO authority covers up to 1.5× ACV). Marcus\'s 2× demand would require Level 4 — CEO involvement — which is why the current ceiling is firm at 1.5×.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'The Account Plan documents both the liability cap and data residency as the only two remaining blockers — confirming that resolving the cap today would reduce open items to one and put execution within reach by March 7.',
          },
          {
            docId: 'doc_apollo_14',
            trace:
              'Amendment 3 addresses the data residency blocker; the liability cap is resolved in the main MSA body (Section 12.4). Understanding which document handles which blocker helps Alex coordinate the parallel legal exchanges without confusion.',
          },
          {
            docId: 'doc_legal_6',
            trace:
              'IP Ownership Policy is not a contested point in Apollo — Marcus\'s redline did not flag IP issues. Surfaced here as a reference in case Marcus raises IP as a negotiating tactic to extract additional concessions.',
          },
          {
            docId: 'doc_apollo_11',
            trace:
              'DPA Draft v2 is a separate document from the liability cap negotiation but Marcus will review both simultaneously — knowing the DPA status helps Alex confirm to Marcus that legal will deliver both documents together, minimizing back-and-forth.',
          },
        ],
      },
      persona_se: {
        contextBrief: 'While the liability cap sits primarily on the commercial and legal track rather than the technical track, it appears Jamie is searching for situational awareness on this issue rather than to participate in the negotiation directly — likely because Raj Patel\'s security questionnaire touched on breach notification SLAs, which carry liability implications that could overlap with the cap being negotiated. Based on the 9:30 AM call being minutes away and the need to understand the full deal picture, it seems probable Jamie wants to confirm the commercial track is progressing in parallel and that no unexpected technical liability commitments will be introduced on today\'s call. It seems likely they want to ensure the two tracks remain aligned rather than discovering a conflict live with Vertex\'s teams.',
        rankedDocumentIds: [
          'doc_legal_2',
          'doc_apollo_4',
          'doc_apollo_1',
          'doc_salesops_5',
          'doc_apollo_5',
          'doc_apollo_17',
          'doc_legal_5',
          'doc_apollo_8',
          'doc_salesops_3',
          'doc_apollo_9',
        ],
        reasoning: [
          {
            docId: 'doc_legal_2',
            trace:
              'The Liability Cap Precedents Memo directly addresses the query by showing what ranges legal has accepted on comparable enterprise deals — Jamie likely needs this to understand whether the 1.5× pre-authorization from David Park represents a realistic resolution or just an opening position. While this is primarily Alex\'s and legal\'s document, Jamie can use it to gauge how close the commercial track is to resolution before committing energy to the technical track. If prior precedents show 1.5× is commonly approved, the commercial blocker is probably days from close rather than weeks.',
          },
          {
            docId: 'doc_apollo_4',
            trace:
              'Marcus Webb\'s email chain defines exactly what Vertex\'s GC is demanding (2× ACV) and the current gap — understanding the specific ask helps Jamie assess whether this is a near-term or long-term resolution risk for the overall deal timeline.',
          },
          {
            docId: 'doc_apollo_1',
            trace:
              'The MSA Redline v3 Section 12.4 is where the liability cap language lives — Jamie can see the specific contract text being negotiated and how far apart the parties are textually, which informs their assessment of how close the commercial track is to close.',
          },
          {
            docId: 'doc_salesops_5',
            trace:
              'The CRO 1:1 Notes show David Park\'s verbal pre-authorization of 1.5× ACV this morning — confirming that executive alignment on the commercial track is in place and the liability cap issue likely has a resolution path before March 7.',
          },
          {
            docId: 'doc_apollo_5',
            trace:
              'The #apollo-legal Slack thread shows Elena Vasquez already engaging Marcus Webb on both blockers — confirming to Jamie that the commercial track is being actively worked in parallel to their technical preparation.',
          },
          {
            docId: 'doc_apollo_17',
            trace:
              'The Commercial Terms Summary provides deal economics context — helpful for Jamie to understand what 1.5× ACV means in dollar terms and why both sides view it as a meaningful concession worth negotiating.',
          },
          {
            docId: 'doc_legal_5',
            trace:
              'The Standard Indemnification Clauses show the baseline terms both parties start from — context for understanding how far the liability cap negotiation has deviated from standard practice.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'The Risk Register lists the liability cap as one of two remaining blockers — confirming Jamie\'s understanding that resolving both the technical and commercial tracks is necessary for close.',
          },
          {
            docId: 'doc_salesops_3',
            trace:
              'The Deal Desk Process Guide shows what approvals the liability cap exception requires internally — Jamie can see how many steps remain before the commercial issue is formally cleared.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'The Account Plan confirms the liability cap and data residency as the only two remaining blockers — giving Jamie confidence that their technical work today addresses one of the two key gates to close.',
          },
        ],
      },
      persona_ops: {
        contextBrief: 'Based on Priya\'s 9:05 AM discovery that the Apollo liability cap exception has not been submitted to deal desk, it appears she is searching for clarity on the liability cap not to understand the legal negotiation but to confirm what process steps are required and whether the CRO\'s verbal Slack authorization this morning is sufficient to move forward. Given that she is 52 minutes from the VP Sales forecast review and has just identified a potential close blocker, it seems probable she wants to determine whether this is a same-day process fix or a multi-day delay risk. It seems she is trying to assess whether the formal deal desk submission is a hard blocking requirement before legal can execute the MSA, or whether the CRO\'s authorization provides a shortcut.',
        rankedDocumentIds: [
          'doc_salesops_3',
          'doc_legal_2',
          'doc_salesops_5',
          'doc_apollo_4',
          'doc_apollo_5',
          'doc_apollo_12',
          'doc_apollo_1',
          'doc_salesops_9',
          'doc_salesops_7',
          'doc_legal_5',
        ],
        reasoning: [
          {
            docId: 'doc_salesops_3',
            trace:
              'The Deal Desk Process Guide directly answers whether a formal exception submission is required before legal can execute the MSA — if the guide confirms this as a blocking step, Priya\'s 9:05 AM flag becomes a critical close risk that she must surface in the 10:00 AM VP review. Based on her activity this morning, this is likely the document she opened at 9:00 AM specifically to check the Apollo exception status, and it probably contains the answer she is building her forecast narrative around. The guide\'s exception workflow section likely defines whether a CRO Slack authorization satisfies the formal submission requirement, which fundamentally changes the close probability assessment.',
          },
          {
            docId: 'doc_legal_2',
            trace:
              'The Liability Cap Precedents Memo shows what range legal has approved on comparable deals — Priya needs this to assess whether 1.5× ACV is within routine precedent and therefore likely to clear deal desk quickly. If 1.5× has been approved multiple times before, the exception is probably fast; if it is novel, it may require additional review that could push past March 7.',
          },
          {
            docId: 'doc_salesops_5',
            trace:
              'The CRO 1:1 Notes contain the record of David Park\'s prior commitments on deal approvals — Priya likely needs this to confirm that the CRO\'s Slack authorization this morning is consistent with documented positions. A Slack message alone may not constitute formal deal desk authorization, and this document is probably the evidence she needs to assess that question.',
          },
          {
            docId: 'doc_apollo_4',
            trace:
              'Marcus Webb\'s email defines the specific liability cap demand (2× ACV) — Priya needs to understand the gap between what Vertex wants and what internal policy allows to assess negotiation complexity and likely resolution timeline.',
          },
          {
            docId: 'doc_apollo_5',
            trace:
              'The #apollo-legal Slack thread shows the deal desk and legal discussion in real time — Priya can confirm whether the exception is being actively processed or sitting idle, which directly affects her close probability call.',
          },
          {
            docId: 'doc_apollo_12',
            trace:
              'The Pricing Exception Request from Feb 28 is a related deal desk item already in the queue — Priya likely needs to check whether it and the liability cap exception need to be processed together or separately.',
          },
          {
            docId: 'doc_apollo_1',
            trace:
              'The MSA Redline v3 shows the current contract state — Priya needs to know how many open issues remain beyond the liability cap to understand total close complexity.',
          },
          {
            docId: 'doc_salesops_9',
            trace:
              'The Sales Escalation Policy defines when and how deals can be escalated past standard deal desk — Priya may need this if the exception approval timeline threatens the March 7 close date.',
          },
          {
            docId: 'doc_salesops_7',
            trace:
              'The Enterprise Deal Review Criteria outlines what commercial terms trigger deal desk review — relevant for confirming whether 1.5× ACV is the only exception required or whether other terms also need approval.',
          },
          {
            docId: 'doc_legal_5',
            trace:
              'The Standard Indemnification Clauses show the baseline terms from which the liability cap deviation is being measured — Priya can use this to understand how non-standard the exception actually is and calibrate approval speed expectations.',
          },
        ],
      },
    },
  },

  // ── QUERY 4: Who are the decision makers at Vertex Dynamics? ──

  {
    id: 'query_4',
    text: 'Who are the decision makers at Vertex Dynamics?',
    responses: {
      persona_sales: {
        contextBrief: "Alex reviewed the stakeholder map at 9:02 AM and appears to be re-checking the Vertex Dynamics decision-making structure immediately before her 9:30 AM call with Ingrid Larsson — suggesting she may be uncertain about who holds final authority or wants to confirm the approval chain is still intact. Based on her role and the open legal blockers raised by Marcus Webb, she is likely trying to assess whether Tomás Reyes and Eva Braun are aligned enough that closing the two legal issues would be sufficient to get a signature, or whether there are other stakeholders who could derail the deal. It seems she probably wants to understand where executive pressure can be applied if the 9:30 AM call surfaces new resistance.",
        rankedDocumentIds: [
          'doc_apollo_10',
          'doc_apollo_9',
          'doc_apollo_16',
          'doc_apollo_3',
          'doc_apollo_4',
          'doc_apollo_6',
          'doc_apollo_7',
          'doc_apollo_13',
          'doc_apollo_15',
          'doc_apollo_5',
          'doc_apollo_19',
          'doc_apollo_8',
          'doc_apollo_2',
          'doc_apollo_20',
          'doc_salesops_5',
        ],
        reasoning: [
          {
            docId: 'doc_apollo_10',
            trace:
              'Ranked #1 because Alex pulled this document at 9:02 AM — 3 minutes before this search — as her final pre-call preparation step. The Stakeholder Map is the definitive decision hierarchy document for Vertex Dynamics, naming all six key stakeholders and their exact roles in the approval chain: Tomás Reyes (CEO, economic buyer, signs contracts >$1M), Ingrid Larsson (CPO, champion, has CEO\'s ear), Marcus Webb (GC, legal approver for both MSA and DPA), Lena Schmidt (procurement coordinator, routes contracts), Viktor Petrov (CTO, technical validator, already aligned), and Eva Braun (DPO, must sign DPA before Tomás executes). With the call in 28 minutes, this is the primary reference.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'Ranked #2 because the Account Plan identifies the approval sequencing — Tomás signs after Marcus approves the MSA and after Eva Braun approves the DPA. It also notes that Lena Schmidt must be looped in for contract routing after Marcus approves. This sequencing helps Alex understand which conversations need to happen in what order and prevents a surprise procurement delay after legal signs off.',
          },
          {
            docId: 'doc_apollo_16',
            trace:
              'Ranked #3 because the Executive Sponsor Brief documents which executive relationships are now active: the CEO relationship email from David Park\'s CEO to Tomás Reyes was sent this morning per the #apollo-exec Slack. This changes the dynamic — when Alex speaks with Ingrid today, she can reference that executive-to-executive alignment is already in place, without disclosing the specific content of the letter, to reinforce momentum from the top.',
          },
          {
            docId: 'doc_apollo_3',
            trace:
              'Ranked #4 because Ingrid\'s 8:07 AM email copies both Tomás Reyes and Marcus Webb — the copy list itself is live intelligence confirming that the CEO is actively monitoring this negotiation and that Ingrid is coordinating through proper channels. It also confirms Ingrid is the one driving board-level urgency, not Tomás directly.',
          },
          {
            docId: 'doc_apollo_4',
            trace:
              'Ranked #5 because Marcus Webb\'s email chain reveals his decision authority: he can accept commercial terms within Vertex\'s standard policy without requiring another board meeting if the terms are structured correctly. His openness to mutual caps and carve-outs suggests he has flexibility within his authority. If Alex can get Elena to engage Marcus at 1.5× ACV with the right carve-out structure, Marcus may be able to approve without escalating to Tomás — accelerating the path to CEO signature.',
          },
          {
            docId: 'doc_apollo_6',
            trace:
              'The kick-off meeting notes list all Vertex attendees and confirm Viktor Petrov is technically engaged and aligned — reducing risk that he surfaces as a blocker at the execution stage after legal is resolved.',
          },
          {
            docId: 'doc_apollo_7',
            trace:
              'The QBR notes document that Ingrid led the data residency escalation at the executive level — confirming she is the primary driver, not Marcus or Tomás. This shapes how Alex prioritizes the relationships.',
          },
          {
            docId: 'doc_apollo_13',
            trace:
              'The #apollo-exec Slack confirms David Park\'s CEO has sent a relationship email to Tomás Reyes — Alex can mention executive alignment at the VP and CEO levels on today\'s call, which often accelerates legal resolution.',
          },
          {
            docId: 'doc_apollo_15',
            trace:
              'Competitive Intel shows that Ingrid is a committed champion while Viktor Petrov previously explored Microsoft — giving Alex a nuanced view: protect and reinforce Ingrid\'s commitment, while not ignoring Viktor as a potential detractor.',
          },
          {
            docId: 'doc_apollo_5',
            trace:
              'The #apollo-legal Slack shows Elena Vasquez engaging Marcus Webb directly — Alex can tell Ingrid on the call that her legal team (VP Legal level) is in direct contact with Marcus, which signals organizational seriousness.',
          },
          {
            docId: 'doc_apollo_19',
            trace:
              'The Close Plan names Lena Schmidt as the contract routing coordinator — Alex should confirm with Ingrid during the call that Lena is on standby to route the final MSA immediately upon Marcus\'s approval, avoiding procurement delays.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'The Risk Register lists Eva Braun (DPO) as a required approver for the DPA — a stakeholder not present on today\'s 9:30 AM call but whose approval gates DPA execution. Alex should ask Ingrid about Eva\'s availability and review timeline.',
          },
          {
            docId: 'doc_apollo_2',
            trace:
              'The SOW lists Phase 2 deliverables and the implementation team structure, confirming that Viktor Petrov has already accepted the technical architecture — one fewer stakeholder decision outstanding.',
          },
          {
            docId: 'doc_apollo_20',
            trace:
              'The NDA was executed by Lena Schmidt on Vertex\'s side — confirming her as the procurement point of contact since December. Alex should ensure Ingrid loops Lena in once Marcus approves to prevent procurement routing delays.',
          },
          {
            docId: 'doc_salesops_5',
            trace:
              'The CRO 1:1 Notes document David Park\'s commitment to the CEO relationship email to Tomás Reyes — providing the formal record of the executive engagement strategy that is now in motion.',
          },
        ],
      },
      persona_se: {
        contextBrief: 'Based on Jamie\'s 9:30 AM call with Sarah Chen and Raj Patel and the security questionnaire Raj sent at 8:30 AM, it appears they are searching for decision-maker information specifically to understand who holds technical sign-off authority at Vertex Dynamics — probably to confirm whether satisfying Sarah and Raj today is the complete technical gate or whether additional stakeholders need to validate their work. Given that Marcus Webb\'s legal demands are downstream of the technical proof Jamie is about to deliver, it seems probable Jamie wants to map the approval chain from today\'s technical call through to final MSA execution. They are likely trying to determine whether a successful 9:30 AM call is sufficient for technical clearance or whether there are other approvers in the security or infrastructure chain.',
        rankedDocumentIds: [
          'doc_apollo_10',
          'doc_apollo_18',
          'doc_apollo_8',
          'doc_apollo_9',
          'doc_apollo_6',
          'doc_apollo_16',
          'doc_apollo_7',
          'doc_apollo_3',
          'doc_apollo_13',
          'doc_apollo_4',
        ],
        reasoning: [
          {
            docId: 'doc_apollo_10',
            trace:
              'The Stakeholder Map directly answers the decision-maker query with the full Vertex Dynamics hierarchy — but Jamie is likely focusing specifically on the technical and security branches rather than the commercial chain. Given the 9:30 AM call with Sarah and Raj, this map probably tells Jamie whether these two stakeholders have independent sign-off authority or whether their technical approval needs ratification by another layer. Understanding the exact chain from technical approval to MSA execution is probably what Jamie most needs from this document — specifically, whether a positive call today directly enables legal to proceed or whether there are additional technical approvers who need to sign off.',
          },
          {
            docId: 'doc_apollo_18',
            trace:
              'The Technical Architecture Proposal shows exactly who Jamie will be presenting to and what technical decisions they are being asked to validate — it implicitly maps the technical decision-making structure by revealing whose sign-off is required on each workstream. Jamie opened this at 9:05 AM and is likely using it to confirm that the proposal is pitched at the right decision level for Sarah Chen and Raj Patel.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'The Risk Register lists specific stakeholders as technical blockers and risk owners — Sarah Chen and Raj Patel for the technical gate, Eva Braun for the DPA — which tells Jamie exactly which decision makers have blocking power on the technical track versus the legal track.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'The Account Plan provides a comprehensive view of all Vertex Dynamics stakeholders and their roles — Jamie can use this to confirm the technical decision chain and identify any non-obvious stakeholders who might influence the outcome of today\'s call.',
          },
          {
            docId: 'doc_apollo_6',
            trace:
              'The Kick-off Call Notes include the initial stakeholder introductions — Jamie can see who was originally designated as the technical point of contact and confirm whether Sarah Chen and Raj Patel were engaged from the start.',
          },
          {
            docId: 'doc_apollo_16',
            trace:
              'The Executive Sponsor Brief names the key decision makers at the executive level — useful for Jamie to understand the executive cover for the technical commitment they are about to make.',
          },
          {
            docId: 'doc_apollo_7',
            trace:
              'The QBR Notes show which stakeholders attended the February business review — useful context for understanding where the business and technical decision-making overlaps at Vertex Dynamics.',
          },
          {
            docId: 'doc_apollo_3',
            trace:
              'Ingrid Larsson\'s email establishes her as a board-mandate champion with direct CEO access — relevant for Jamie to understand that technical sign-off from Sarah and Raj may be necessary but not sufficient if Ingrid\'s board mandate requires broader validation.',
          },
          {
            docId: 'doc_apollo_13',
            trace:
              'The #apollo-exec Slack thread shows real-time executive engagement — context for Jamie to understand the executive environment within which their technical call is taking place.',
          },
          {
            docId: 'doc_apollo_4',
            trace:
              'Marcus Webb\'s email establishes him as the legal decision maker whose clearance depends on Jamie\'s technical proof — understanding his role helps Jamie see the downstream consequence of today\'s call.',
          },
        ],
      },
      persona_ops: {
        contextBrief: 'Based on Priya\'s need to call a confidence level on Apollo for the 10:00 AM VP Sales forecast review, it appears she is searching for decision-maker information not to engage those stakeholders but to assess whether the appropriate authority at Vertex Dynamics is genuinely aligned or whether the current blockers signal resistance at a level that should reduce her confidence estimate. Given that she flagged a process gap this morning and needs a defensible forecast, it seems probable she is trying to distinguish between two blockers that key decision makers are actively working through versus more fundamental misalignment at the approval level. It seems likely she wants to confirm that the people who matter are committed and that the open issues are process obstacles rather than political ones.',
        rankedDocumentIds: [
          'doc_apollo_10',
          'doc_apollo_9',
          'doc_apollo_16',
          'doc_apollo_17',
          'doc_apollo_13',
          'doc_salesops_7',
          'doc_apollo_4',
          'doc_apollo_3',
          'doc_salesops_14',
          'doc_apollo_6',
        ],
        reasoning: [
          {
            docId: 'doc_apollo_10',
            trace:
              'The Stakeholder Map directly answers the decision-maker query — Priya likely needs the full hierarchy to confirm that the right people are aligned and that the current blockers are process issues rather than political ones. From a forecast perspective, she is probably looking for whether the economic buyer (CEO Tomás Reyes) is committed and whether the blockers are purely procedural legal items. If the map shows CEO alignment with only legal-level friction, the 75% close confidence called on Feb 27 is probably still defensible in the 10:00 AM review.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'The Account Plan provides the most complete stakeholder narrative — who is championing, who is blocking, and who has already given verbal approval — which Priya needs to build a coherent deal momentum story for the VP review. Understanding that Ingrid Larsson is a strong champion with CEO access probably strengthens the confidence call despite the open legal issues.',
          },
          {
            docId: 'doc_apollo_16',
            trace:
              'The Executive Sponsor Brief was prepared for David Park and names key decision makers with alignment status — Priya can use this as a quick reference to confirm the executive-level stakeholder picture without reading the full account plan before the 10:00 AM meeting.',
          },
          {
            docId: 'doc_apollo_17',
            trace:
              'The Commercial Terms Summary shows which deal terms have been agreed and who approved them — Priya needs this to understand how much commercial alignment already exists versus how much remains open, which affects overall probability.',
          },
          {
            docId: 'doc_apollo_13',
            trace:
              'The #apollo-exec Slack thread shows real-time executive engagement and the CEO relationship email David Park is sending to Tomás Reyes — active CRO involvement is a positive forecast signal Priya can cite in the VP review.',
          },
          {
            docId: 'doc_salesops_7',
            trace:
              'The Enterprise Deal Review Criteria includes requirements for confirmed decision authority — Priya probably needs to verify that Vertex\'s signing authority is confirmed in the CRM before she can count Apollo in a closed forecast.',
          },
          {
            docId: 'doc_apollo_4',
            trace:
              'Marcus Webb\'s email establishes that the resistance is coming from GC level rather than CEO or board level — a key distinction for Priya\'s forecast, since a negotiable legal issue is a very different risk profile than executive-level misalignment.',
          },
          {
            docId: 'doc_apollo_3',
            trace:
              'Ingrid Larsson\'s email confirms her as a champion with board mandate authority — a CPO-level champion with CEO access is a strong forecast signal even while legal blockers remain open.',
          },
          {
            docId: 'doc_salesops_14',
            trace:
              'The CRM Data Standards guide defines what stakeholder data should be captured in Salesforce — Priya can use this to check whether decision-maker information is current and complete before the VP review.',
          },
          {
            docId: 'doc_apollo_6',
            trace:
              'The Kick-off Call Notes show who was engaged at deal initiation — useful for Priya to confirm that the current decision makers have been involved since the start and represent genuine commitment rather than late-stage intervention.',
          },
        ],
      },
    },
  },

  // ── QUERY 5: Will we make Q1 quota? ──

  {
    id: 'query_5',
    text: 'Will we make Q1 quota?',
    responses: {
      persona_sales: {
        contextBrief: "With an 11:00 AM CRO 1:1 on her calendar and Q1 closing in 4 days, Alex appears to be trying to assess whether her pipeline beyond Project Apollo provides any buffer — or whether she is entirely dependent on closing Vertex Dynamics this week to hit quota. Based on her current attainment (78% of $4.2M) and the fact that Apollo alone would push her to 107%, she is likely looking for a credible forecast narrative she can bring to David Park, not just a raw number. It seems probable she wants to understand the realistic probability of Apollo closing and whether any other deals in her pipeline could partially offset a slip.",
        rankedDocumentIds: [
          'doc_salesops_8',
          'doc_salesops_2',
          'doc_salesops_5',
          'doc_apollo_19',
          'doc_salesops_6',
          'doc_salesops_7',
          'doc_apollo_9',
          'doc_apollo_8',
          'doc_apex_3',
          'doc_titan_5',
          'doc_intel_5',
          'doc_salesops_4',
          'doc_salesops_1',
          'doc_salesops_13',
          'doc_intel_2',
        ],
        reasoning: [
          {
            docId: 'doc_salesops_8',
            trace:
              'Ranked #1 because this is the direct, quantitative answer to the query — updated this morning. Alex is at 61.1% ($11M of $18M) with 28 days remaining in Q1. The tracker projects three scenarios: Apollo only closes (84.4%), Apollo + Apex close (96.1%), Apollo + Apex + Titan close (106.1% with the 1.5× accelerator). The 100% threshold that unlocks the accelerator requires all three deals. The math is clear: Q1 quota attainment is entirely contingent on resolving Apollo\'s legal blockers in the next 4 days, and this document gives Alex the exact numbers she needs for the 11:00 AM CRO 1:1. A prior search for "Project Apollo status" in your session tells the system Apollo is the focal deal in this conversation — reinforcing why this tracker, which shows Apollo\'s exact attainment impact, is the right entry point for the quota question.',
          },
          {
            docId: 'doc_salesops_2',
            trace:
              'Ranked #2 because the Feb 24 pipeline report establishes the committed pipeline of $14.2M against $18M quota — the $3.8M gap means even best-case scenarios require all three Q1 deals to close for Alex to reach 100%. It also shows the team context: 61.9% team attainment versus the $62M team target, creating organizational urgency that David Park will reference in the 11:00 AM 1:1. Alex reviewed this report at 8:15 AM and noted the $6.9M gap — it is front of mind.',
          },
          {
            docId: 'doc_salesops_5',
            trace:
              'Ranked #3 because the CRO 1:1 notes from Feb 28 document David Park\'s threshold: "company needs at least $15M Q1 to satisfy board expectations." Alex\'s current 61% trajectory falls well short of this. The CRO\'s personal involvement in Apollo — pre-authorizing the liability cap, commissioning the CEO email, scheduling today\'s 11:00 AM check-in — reflects the organizational pressure behind this number. These notes give Alex the context for how to frame the 11:00 AM conversation.',
          },
          {
            docId: 'doc_apollo_19',
            trace:
              'Ranked #4 because the Apollo close plan is the critical path document for the deal that most directly determines Q1 quota outcome. Apollo accounts for $4.2M — 23% of Alex\'s $18M annual quota in a single deal. If the close plan\'s critical path (legal positions today, revised MSA March 4, Vertex review March 5, execution March 7) succeeds, Q1 attainment jumps to 84.4%. If Apollo slips past March 7, it triggers Vertex budget re-authorization and likely moves to Q2, dropping attainment back to 61%.',
          },
          {
            docId: 'doc_salesops_6',
            trace:
              'Ranked #5 because the Feb 27 forecast call established the escalation decision that is being executed today: Apollo legal to VP Legal with 24-hour turnaround SLA. It also documented the $15M board floor — meaning Alex must close Apollo at minimum, and needs Apex too, to meet leadership expectations. This call explains why today is the inflection point for Q1 quota.',
          },
          {
            docId: 'doc_salesops_7',
            trace:
              'Deal Review Criteria confirms all three Q1 deals (Apollo, Apex, Titan) meet "must-close" designation — confirming that executive resources and legal attention are correctly prioritized and authorized.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'Apollo\'s Account Plan shows the deal\'s critical path and the $4.2M ACV contribution — the single largest variable in the Q1 quota equation. Resolving the two legal blockers today determines the quarter.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'Apollo\'s Risk Register highlights the budget re-authorization risk as "Critical Impact" — the most acute Q1 quota risk. If March 7 passes without execution, the deal revenue moves to Q2 regardless of how close to signing both sides are.',
          },
          {
            docId: 'doc_apex_3',
            trace:
              'Apex Renewal Risk Assessment shows the $2.1M renewal is genuinely at risk with a 58/100 health score — the upside scenario requires Jordan Lee\'s success report (March 5) and the Brian Walsh call (March 8) to succeed. Apex is Q1\'s second-most impactful variable.',
          },
          {
            docId: 'doc_titan_5',
            trace:
              'Titan\'s Risk Register shows the March 28 close date with security review risk — the highest probability of a Q2 slip among Alex\'s three Q1 deals. If CISO review takes the full 3–4 weeks, Titan moves to Q2, capping Alex at 96.1% even with Apollo and Apex closing.',
          },
          {
            docId: 'doc_intel_5',
            trace:
              'Deal Velocity Analysis provides statistical grounding: 85% of EU deals with legal blockers at day 28 (Apollo\'s current position) close within 15 more days when legal receives 24-hour turnaround SLA — exactly the escalation that was triggered this morning. Historical data is favorable for Apollo closing by March 7.',
          },
          {
            docId: 'doc_salesops_4',
            trace:
              'Commission Structure makes the personal financial stakes explicit: Apollo + Apex = 96.1% (standard band); Apollo + Apex + Titan = 106.1% (1.5× accelerator, ~$330K vs ~$220K variable). The difference between closing all three deals and closing two is approximately $110K in variable compensation for Alex.',
          },
          {
            docId: 'doc_salesops_1',
            trace:
              'The Q1 Sales Playbook\'s "Q1 Crunch Protocol" is the operational framework Alex is executing right now — daily CRO updates, 24-hour legal SLA, executive sponsor engagement. The current actions are fully aligned with the prescribed playbook.',
          },
          {
            docId: 'doc_salesops_13',
            trace:
              'The Comp FAQ clarifies a key question: execution date (not invoice date) determines quarter attribution. Apollo signed March 7 counts for Q1 even if it is billed in April — confirming that the March 7 deadline is the real quota deadline, not any billing milestone.',
          },
          {
            docId: 'doc_intel_2',
            trace:
              'Win/Loss Analysis shows 67% overall win rate and 74% for EU-specific deals at Stage 6 — historical context for the probability of Q1 close across the portfolio. Apollo\'s profile (EU deal, Stage 6, above-average executive engagement) is favorable by historical standards.',
          },
        ],
      },
      persona_se: {
        contextBrief: 'With Jamie\'s 9:30 AM technical call being the critical gate for Apollo\'s March 7 close, and Apollo being the deal that moves Q1 attainment from 61% to 84%, it appears Jamie is searching for quota context to understand the organizational stakes riding on their call today rather than to manage quota directly. Based on the 4-day deadline and Alex\'s urgent framing at 8:38 AM, Jamie is probably trying to confirm that the pressure they are feeling is real — that today\'s call isn\'t just important for their deal but for the entire team\'s Q1 outcome. It seems likely they want to understand how much room the company has if Apollo slips, which probably affects how aggressively Jamie prepares and how definitively they push for technical sign-off today rather than leaving items open for follow-up.',
        rankedDocumentIds: [
          'doc_apollo_19',
          'doc_apollo_8',
          'doc_salesops_8',
          'doc_apollo_9',
          'doc_apollo_13',
          'doc_salesops_6',
          'doc_salesops_2',
          'doc_intel_5',
          'doc_apollo_5',
          'doc_salesops_5',
        ],
        reasoning: [
          {
            docId: 'doc_apollo_19',
            trace:
              'The Q1 Close Plan is the most relevant document for Jamie\'s perspective on quota — it shows the technical milestones that remain before Apollo can close, with Jamie\'s sign-off from today\'s call as a critical path item. If the close plan shows that technical sign-off today is the primary remaining gate, Jamie can see that a successful 9:30 AM call directly enables the March 7 close date and Q1 attainment. This probably confirms what Alex communicated — that today\'s call is the most consequential technical event in the company\'s Q1 close sequence.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'The Risk Register provides Jamie\'s most direct view of technical risks that could still block Apollo\'s close even if today\'s call goes well — understanding exactly what items remain helps Jamie prioritize which questions to resolve definitively on the call versus which can be handled in follow-up documentation without delaying close.',
          },
          {
            docId: 'doc_salesops_8',
            trace:
              'The Q1 Quota Attainment Tracker shows the company is at 61% with Apollo as the single largest remaining deal — Jamie can see the organizational importance of delivering a successful technical call today and why Alex\'s urgency at 8:38 AM was not just deal rhetoric.',
          },
          {
            docId: 'doc_apollo_9',
            trace:
              'The Account Plan confirms the technical track — specifically Sarah and Raj\'s sign-off — as one of two remaining paths to close, which directly ties Jamie\'s work today to the quota question and helps them understand their role in the close sequence.',
          },
          {
            docId: 'doc_apollo_13',
            trace:
              'The #apollo-exec Slack thread shows David Park actively engaged on Apollo — CRO visibility on a deal signals organizational focus and potential escalation if the technical track stalls, which calibrates for Jamie the urgency and consequences of an unsuccessful call.',
          },
          {
            docId: 'doc_salesops_6',
            trace:
              'The Feb 27 Forecast Call Notes show Apollo was called at 75% confidence less than a week ago — Jamie can use this to understand how the sales organization was thinking about the deal before this morning\'s complications.',
          },
          {
            docId: 'doc_salesops_2',
            trace:
              'The Pipeline Report shows what else is in the Q1 pipeline — Jamie can assess whether other deals might offset Apollo if it slips, which affects how much organizational weight is riding on a single technical call.',
          },
          {
            docId: 'doc_intel_5',
            trace:
              'The Deal Velocity Analysis provides statistical context on how EU deals with legal blockers at this stage typically close — useful for Jamie to understand whether a positive technical call today typically leads to rapid legal resolution.',
          },
          {
            docId: 'doc_apollo_5',
            trace:
              'The #apollo-legal Slack shows the deal desk and legal tracks moving in parallel — Jamie can confirm their technical work today isn\'t blocked by other unresolved issues before committing their full focus.',
          },
          {
            docId: 'doc_salesops_5',
            trace:
              'The CRO 1:1 Notes show David Park committed to personally engage Vertex\'s CEO — executive-level parallel engagement often accelerates final close after technical issues are resolved.',
          },
        ],
      },
      persona_ops: {
        contextBrief: 'With the 10:00 AM VP Sales forecast review 52 minutes away and Q1 attainment at 61% of $18M, it appears Priya is searching for everything needed to build a defensible, accurate forecast package. Based on her morning activity — pulling the pipeline report at 8:30 AM, reviewing compensation thresholds at 8:45 AM, checking forecast call notes at 8:52 AM, and flagging a deal desk gap at 9:05 AM — she has likely already formed a preliminary view and is now looking for documents that confirm or complicate that picture. It seems probable her core question is whether to call Apollo at high confidence (requiring evidence that open blockers are days from resolution) or to haircut it (requiring a narrative that explains why 61% is the realistic outcome) — and the answer to that question will define her story for the 10:00 AM meeting.',
        rankedDocumentIds: [
          'doc_salesops_8',
          'doc_salesops_2',
          'doc_salesops_6',
          'doc_apollo_19',
          'doc_salesops_5',
          'doc_apollo_8',
          'doc_intel_5',
          'doc_salesops_4',
          'doc_hr_2',
          'doc_salesops_12',
        ],
        reasoning: [
          {
            docId: 'doc_salesops_8',
            trace:
              'The Q1 Quota Attainment Tracker is the single most important document for this query — it is the primary deliverable Priya is building for the 10:00 AM VP review, and it directly answers the quota question with current attainment, close scenarios, and deal-by-deal breakdown. Priya pulled this report at 8:30 AM and has spent the last 38 minutes assessing whether the numbers are accurate and defensible given new developments. The tracker probably shows three scenarios (Apollo closes, Apollo slips, Apex at risk) that frame the forecast presentation she is about to deliver. This document likely contains the attainment projections the VP will interrogate directly, making accuracy here more consequential than any other document in the corpus.',
          },
          {
            docId: 'doc_salesops_2',
            trace:
              'The Pipeline Report is the backbone of the Q1 forecast — it shows every deal in the commit and best-case buckets with stage, close date, and probability. Priya needs this to answer whether the portfolio beyond Apollo provides any buffer if Apollo slips, or whether Q1 attainment is entirely dependent on a single deal. With 4 days to close, any deal outside Apollo that could realistically close this week needs to be surfaced in the forecast.',
          },
          {
            docId: 'doc_salesops_6',
            trace:
              'The Feb 27 Forecast Call Notes show what was committed to leadership less than a week ago — Apollo at 75% confidence and specific deal stages. Priya needs this to determine whether her current forecast is consistent with prior commitments or whether new developments (this morning\'s MSA blockers, the missing exception) require a downward revision that needs to be explained.',
          },
          {
            docId: 'doc_apollo_19',
            trace:
              'The Q1 Close Plan is the operational forecast for Apollo — it shows remaining milestones, responsible parties, and dates. With the missing deal desk exception flagged at 9:05 AM, Priya is likely cross-referencing this plan to confirm how many open items remain and whether the March 7 close date is still achievable if the exception is submitted today.',
          },
          {
            docId: 'doc_salesops_5',
            trace:
              'The CRO 1:1 Notes show David Park\'s explicit personal engagement on Apollo — including the 1.5× liability cap pre-authorization and CEO engagement strategy. From a forecast perspective, CRO-level personal investment is one of the strongest close signals Priya has and probably allows her to maintain a relatively high confidence call even while process gaps remain.',
          },
          {
            docId: 'doc_apollo_8',
            trace:
              'The Risk Register documents every open blocker on Apollo — Priya needs to translate each one into a realistic probability that it is resolved in 4 days. If the register shows three unresolved items, her confidence call drops; if it shows one with the others on a clear path, it supports a higher probability.',
          },
          {
            docId: 'doc_intel_5',
            trace:
              'The Deal Velocity Analysis provides statistical benchmarks for how similar EU deals at Stage 6 with legal blockers typically close — Priya may use historical data to support her probability call rather than relying purely on qualitative assessment, which is more defensible in a formal forecast review.',
          },
          {
            docId: 'doc_salesops_4',
            trace:
              'The Sales Compensation Structure shows the financial implications of different close scenarios — Priya reviewed this at 8:45 AM specifically to calculate accelerator implications. She likely needs this to present the compensation impact alongside revenue forecast, as the VP will want to see both.',
          },
          {
            docId: 'doc_hr_2',
            trace:
              'The OKR Tracker for the enterprise sales team shows team-level attainment progress — Priya can use this to present the quota picture at the team level rather than just for Apollo, providing a more complete view for the VP review.',
          },
          {
            docId: 'doc_salesops_12',
            trace:
              'The Territory Map shows quota distribution across AEs — Priya may need this to explain which other AEs have remaining close opportunities that could contribute to Q1 attainment beyond the deals she has been tracking closely.',
          },
        ],
      },
    },
  },
]

// ── Convenience lookup map ──
export const documentMap = Object.fromEntries(documents.map(d => [d.id, d]))
