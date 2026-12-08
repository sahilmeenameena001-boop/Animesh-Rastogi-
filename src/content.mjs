// All site copy lives here. scripts/build-pages.mjs turns it into the pages.
// Sources: the client's template export (_legacy-export/) and the identity proposal in LOGO/.
// Anything the client still has to confirm is listed in README.md under "Open items".

export const site = {
  name: 'Animesh Rastogi',
  firm: 'Chambers of Animesh Rastogi',
  role: 'Advocate',
  city: 'New Delhi',
  panel: 'Senior Panel Counsel, Government of India',
  panelFull: 'Senior Panel Counsel, Government of India, Ministry of Law and Justice, Department of Legal Affairs (Judicial Section)',
  tagline: 'Championing your cause, shaping the future.',
  sub: 'Clear legal advice for the way you work today.',
  // Contact details: still to come from the client. Empty values are hidden on the site.
  phone: '',
  email: '',
  address: '',
  whatsapp: '',
  formEndpoint: '', // e.g. a Formspree URL; until set, the form explains how to reach the chambers
  linkedin: '',
  values: [
    ['Integrity', 'Advice that holds up in court, in an audit and in a boardroom, because it is honest about risk.'],
    ['Transparency', 'Clients know the plan, the cost and the next date. Nothing is kept vague to keep a matter running.'],
    ['Collaboration', 'Advocates and chartered accountants work from the same brief, so legal and financial advice never pull apart.'],
  ],
  years: '15+',
};

export const forums = [
  ['Supreme Court of India', 'Special leave petitions, appeals and writ petitions before the apex court.'],
  ['Delhi High Court', 'Writ petitions, commercial and civil disputes, criminal petitions and appeals.'],
  ['District Courts', 'Civil suits, cheque dishonour complaints, matrimonial cases and criminal trials.'],
];

export const pillars = [
  {
    slug: 'litigation-dispute-resolution',
    n: '01',
    title: 'Litigation & Dispute Resolution',
    short: 'Litigation',
    image: 'sc-dome',
    lead: 'From the Supreme Court to the District Courts, research-driven advocacy for every dispute.',
    intro: [
      'A dispute is won or lost on preparation: the documents gathered early, the remedy chosen with care and the forum used well. The chambers handles civil, criminal and commercial litigation for individuals, families and businesses, and represents clients before the Supreme Court of India, the Delhi High Court and the District Courts.',
      'Because chartered accountants sit on the same team, matters with a financial core, such as cheque dishonour, recovery suits, tax-linked disputes and commercial claims, are prepared with the numbers checked before they are argued.',
    ],
    covers: [
      'Civil suits, recovery and injunctions',
      'Cheque dishonour under Section 138 of the Negotiable Instruments Act',
      'Criminal complaints, bail and defence',
      'Writ petitions in the High Court and the Supreme Court',
      'Matrimonial and family disputes',
      'Commercial disputes and arbitration',
    ],
    features: [
      ['Courtroom reach', 'Representation before the Supreme Court of India, the Delhi High Court, the District Courts, tribunals and arbitral forums.'],
      ['Integrated strategy', 'Legal, financial and compliance perspectives are aligned from the first notice to the final order.'],
      ['Client-centred advocacy', 'Strategy is shaped by what is at stake for the client, in business and in life, not by the legal issue alone.'],
    ],
    steps: [
      ['Assessment', 'Documents, dates and limitation are checked first, so the strongest remedy is chosen before anything is filed.'],
      ['Pleadings', 'Petitions, plaints and replies are drafted to be read quickly and relied on fully.'],
      ['Hearings', 'Every date is prepared for, with short notes for the bench and a clear update for the client afterwards.'],
      ['Resolution', 'Settlement, decree or order, followed by execution and compliance so the result is actually realised.'],
    ],
    faqs: [
      ['My cheque has bounced. How long do I have to act?', 'A legal demand notice must be sent within 30 days of learning of the dishonour. The drawer then has 15 days to pay, and the complaint must be filed within one month after that period ends. Missing these dates can end the case before it starts, so speak to the chambers as soon as the bank returns the cheque.'],
      ['Do you handle matrimonial and divorce cases?', 'Yes. The chambers handles divorce, judicial separation, child custody, maintenance and domestic violence matters with sensitivity and discretion.'],
      ['Can a case be settled after it is filed?', 'Often, yes. Many civil and commercial disputes, and some criminal ones, can be settled through mediation or a compromise recorded by the court. Settlement is considered at every stage.'],
    ],
  },
  {
    slug: 'corporate-commercial-law',
    n: '02',
    title: 'Corporate & Commercial Law',
    short: 'Corporate',
    image: 'contract',
    lead: 'End-to-end corporate counsel, from business formation and contracts to regulatory compliance and insolvency.',
    intro: [
      'Most commercial disputes begin as drafting problems. The chambers advises founders, family businesses and companies on setting up the right structure, documenting relationships clearly and keeping on the right side of regulators, so that fewer problems reach a courtroom.',
      'Company law, contract and regulatory work is handled alongside the tax and accounting team, so that every structure is tested for its financial and compliance consequences before it is signed.',
    ],
    covers: [
      'Incorporation of private limited companies, LLPs, OPCs and Section 8 companies',
      'PAN, TAN, GST and sector-specific registrations',
      'Contracts, NDAs, shareholder and investor agreements',
      'ROC and FEMA compliance',
      'UPRERA registration and ongoing compliance',
      'Insolvency and Bankruptcy Code matters',
    ],
    features: [
      ['Formation & compliance', 'End-to-end setup and management for private companies, LLPs, OPCs and regulated entities.'],
      ['Commercial documentation', 'Contracts, NDAs, shareholder agreements and investor documents drafted for clarity and enforceability.'],
      ['Regulatory navigation', 'ROC, FEMA, UPRERA, RBI and IBC requirements managed so that operations stay secure.'],
    ],
    steps: [
      ['Understand the business', 'How the business earns, who it deals with and where it is exposed.'],
      ['Structure', 'The right entity, ownership and agreements, tested for tax and compliance consequences.'],
      ['Document', 'Clear drafting, negotiated with the other side and explained to the client line by line.'],
      ['Maintain', 'A compliance calendar for filings, renewals and notices, so nothing is left to the last minute.'],
    ],
    faqs: [
      ['Can you help register my startup?', 'Yes. The chambers handles the full incorporation process for private limited companies, LLPs, OPCs and Section 8 entities, including PAN, TAN, GST and sector-specific registrations.'],
      ['Do you handle UPRERA registrations?', 'Yes. The chambers assists real estate agents and developers with UPRERA agent registration, project registration and the quarterly compliance filings that follow.'],
      ['Should I sign a contract the other side has drafted?', 'Not before it has been reviewed. Standard-looking terms often carry unlimited indemnities, one-sided termination rights or an inconvenient forum for disputes. A review costs far less than the dispute it can prevent.'],
    ],
  },
  {
    slug: 'audit-tax-financial-advisory',
    n: '03',
    title: 'Audit, Tax & Financial Advisory',
    short: 'Tax & Advisory',
    image: 'desk',
    lead: 'Chartered accountants on the same team: tax precision, audit rigour and strategic financial advice under one retainer.',
    intro: [
      'Tax notices, audits and financial decisions carry legal consequences, and legal disputes carry financial ones. Chartered accountants working with the chambers handle registrations, returns, audits and advisory work, with an advocate available the moment a notice turns into a dispute.',
      'For growing businesses, a Virtual CFO retainer brings budgeting, cash-flow planning and compliance oversight without the cost of a full-time finance head.',
    ],
    covers: [
      'GST registration and monthly and quarterly returns',
      'GST notices, assessments and appeals',
      'Income tax returns, notices and assessments',
      'Statutory, tax and internal audits',
      'Business valuation and financial due diligence',
      'Virtual CFO retainers for growing businesses',
    ],
    features: [
      ['Financial intelligence', 'Audit, tax and valuation work together to give a clearer picture of the business and better decisions.'],
      ['Risk mitigation', 'Notice exposure, compliance gaps and litigation triggers are spotted early, before they become disputes.'],
      ['Growth support', 'CFO-level financial planning for startups, family offices and corporate clients.'],
    ],
    steps: [
      ['Review the books', 'Accounts, filings and past notices are reviewed to find gaps before the department does.'],
      ['Plan', 'A filing calendar and tax position built around how the business actually operates.'],
      ['File and respond', 'Returns filed on time, and notices answered with the documents and the law in order.'],
      ['Advise', 'Regular reviews, with legal advice on hand when a tax question becomes a legal one.'],
    ],
    faqs: [
      ['Can you file my GST returns?', 'Yes. The chartered accountants handle GST registration and monthly and quarterly filings, and respond to GST notices and assessments on the client\'s behalf.'],
      ['What is the Virtual CFO service?', 'Virtual CFO gives a growing business strategic financial leadership on a retainer: budgeting, cash-flow forecasting, compliance oversight and reporting to founders and investors, without hiring a full-time finance head.'],
      ['I have received a tax notice. What should I do first?', 'Note the deadline for the reply and do not ignore it. Gather the return, the books and any earlier correspondence for the period concerned, and have the notice reviewed before you respond.'],
    ],
  },
];

export const mission = [
  ['The Mission', 'Deliver integrated legal and financial solutions that protect, empower and advance every client.'],
  ['The Vision', 'To be the benchmark multi-disciplinary practice in India, known for unyielding standards and measurable outcomes.'],
  ['The Promise', 'Absolute confidentiality, strategic clarity and the relentless pursuit of the best result for each client.'],
];

export const advantages = [
  ['Integrated strategy', 'Legal counsel and financial advisory delivered as one strategy. No hand-off between your lawyer and your CA: they share the same table, the same brief and the same objective.'],
  ['Three forums', 'Matters are taken from the District Courts through the Delhi High Court to the Supreme Court of India, by the same team that prepared them.'],
  ['End-to-end compliance', 'From incorporation to annual filings and notices, compliance runs on a calendar, not on memory, so deadlines are met before they become problems.'],
  ['Speed', 'Rapid response, with no delay between the legal and financial sides of the practice.'],
  ['Strategy', 'Integrated advice that weighs legal risk and financial impact together.'],
  ['Secrecy', 'Absolute privilege and confidentiality across every service.'],
];

export const homeFaqs = [
  ['Can you help register my startup?', 'Yes. The chambers handles the full incorporation process for private limited companies, LLPs, OPCs and Section 8 entities, including PAN, TAN, GST and sector-specific registrations.'],
  ['Do you handle UPRERA registrations?', 'Yes. The chambers assists real estate agents and developers with UPRERA agent registration, project registration and ongoing quarterly compliance filings.'],
  ['Can you file my GST returns?', 'The chartered accountants manage GST registration and monthly and quarterly filings, and handle GST notices and assessments on your behalf.'],
  ['Do you handle matters for NRIs?', 'Yes. Property, family and financial matters for clients living abroad can be handled through a power of attorney, with consultations held online.'],
  ['Do you handle matrimonial and divorce cases?', 'The chambers handles divorce, legal separation, child custody, maintenance and domestic violence matters with sensitivity and strategic precision.'],
  ['What is the Virtual CFO service?', 'Virtual CFO gives growing businesses strategic financial leadership on a retainer basis, covering budgeting, cash-flow planning, compliance oversight and investor reporting.'],
];

// Blog posts are read from BLOG/*.md; this adds the tags, image and order for each one.
export const blogMeta = {
  'the-security-cheque-trap': {
    order: 1,
    tags: ['Supreme Court of India', 'Negotiable Instruments Act', 'Section 138', 'Settled law'],
    image: 'contract',
    areas: ['litigation-dispute-resolution'],
  },
  'the-stop-payment-myth': {
    order: 2,
    tags: ['Supreme Court of India', 'Negotiable Instruments Act', 'Section 138', 'Criminal liability'],
    image: 'desk',
    areas: ['litigation-dispute-resolution'],
  },
  'the-jurisdiction-carousel': {
    order: 3,
    tags: ['Statutory amendment', 'Negotiable Instruments Act', 'Section 142(2)', 'Territorial jurisdiction'],
    image: 'sc-corridor',
    areas: ['litigation-dispute-resolution'],
  },
};

// Third-party images that need a credit (shown in the footer of every page).
export const credits = [
  ['Supreme Court of India photographs', 'Pinakpani', 'https://commons.wikimedia.org/wiki/File:Supreme_Court_of_India,_inside_buildings_01_(cropped).jpg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
  ['Bombay High Court photograph', 'Ronakshah1990', 'https://commons.wikimedia.org/wiki/File:Bombay_High_Court_-_Lit_up_at_night_-_1.jpg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
  ['Bombay High Court arcade detail', 'A.Savin', 'https://commons.wikimedia.org/wiki/File:Mumbai_03-2016_40_Bombay_High_Court.jpg', 'Free Art License 1.3', 'https://artlibre.org/licence/lal/en/'],
  ['Contract photograph', 'Blogtrepreneur', 'https://commons.wikimedia.org/wiki/File:Legal_Contract_%26_Signature_-_Warm_Tones.jpg', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
];

// Knowledge series, from Content/introduction to series .docx. The document offers several versions
// of each introduction; `option` records which one is used. Slides: [heading, lines, list?].
export const series = [
  {
    slug: 'drafting-essentials',
    n: '01',
    title: 'Drafting Essentials',
    tagline: 'What to plead. What to annex. What to avoid.',
    image: 'contract',
    option: 2,
    intro: 'A series on the practical side of legal drafting: the small decisions that can make a significant difference to how a case is presented.',
    topics: ['Common drafting mistakes', 'Framing facts and legal grounds', 'Procedural requirements', 'Lessons from judicial decisions'],
    slides: [
      ['The law tells us what to argue. But who teaches us how to draft it?', ["Between understanding a legal principle and putting it into a pleading, there's a learning curve we don't talk about enough.", 'I want to talk about it.']],
      ["Sometimes, it's not the law that leaves us stuck.", ["It's knowing which facts to include.", 'Which grounds to emphasise.', 'What to leave out.', 'And whether the draft actually says what we intend it to.', 'These are the questions I want to explore.']],
      ['Introducing Drafting Essentials.', ['What to plead. What to annex. What to avoid.', "I'm starting this series to unpack the practical side of legal drafting — the small decisions that can make a significant difference to how a case is presented."]],
      ["Let's talk about what goes into a good draft.", ["From SLPs and appeals to writ petitions, I'll explore:", 'One issue. One insight. One step towards greater clarity.'], ['Common drafting mistakes.', 'Framing facts and legal grounds.', 'Procedural requirements.', 'Lessons from judicial decisions.']],
      ['A judgment tells us what the court decided. I want to explore what it can teach us.', ['Not just the outcome.', 'But the reasoning, the drafting issues and the lessons we can carry into practice.', 'Because knowing the law and applying it are two different skills.']],
      ["No matter how long we've been in law, there's always more to learn.", ["Whether you're drafting your first petition or your hundredth, some questions are worth asking again.", "I'll be exploring them here.", 'Welcome to Drafting Essentials.', "Let's make every word count."]],
    ],
  },
  {
    slug: 'courtroom-practice',
    n: '02',
    title: 'Courtroom Practice',
    tagline: 'From filing to final orders.',
    image: 'sc-corridor',
    option: 1,
    intro: 'A series on courtroom procedures, practical challenges and the role of counsel at different stages of litigation.',
    topics: ['What happens after a petition is filed', 'How admission hearings work', 'What counsel does at different stages', 'How appeals and transfer petitions proceed', 'The procedural decisions that shape a case'],
    slides: [
      ['I was prepared for the law. But was I prepared for the courtroom?', ['I could read judgments, study procedures and prepare arguments.', 'But knowing when to speak, what to expect and how to navigate a hearing?', "That's a different kind of learning.", "And it's the kind I wish someone had talked about sooner."]],
      ["Sometimes, it's not the case that confuses us. It's what comes next.", ['What happens after filing?', 'What should I prepare for the first hearing?', 'What if the court asks something unexpected?', "I've realised these practical questions deserve more attention."]],
      ["So, I'm starting a conversation about what really happens in court.", ['Courtroom Practice: from filing to final orders.', "A series where I'll explore courtroom procedures, practical challenges and the role of counsel at different stages of litigation."]],
      ['I want to take you through the stages that matter.', ["I'll explore:", 'One stage at a time.'], ['What happens after a petition is filed.', 'How admission hearings work.', 'What counsel does at different stages.', 'How appeals and transfer petitions proceed.', 'The procedural decisions that shape a case.']],
      ["I don't want to just explain procedure. I want to explain its purpose.", ['Why does a particular hearing matter?', 'What is the court considering?', 'What should counsel be prepared for?', "I'll use judicial decisions and practical examples to make these stages easier to understand."]],
      ['Every courtroom experience has something to teach us.', ["Whether you're preparing for your first appearance or refining your courtroom approach, there's always something worth learning.", "I'll be exploring those lessons here.", 'Welcome to Courtroom Practice.', "Let's understand what happens beyond the case file."]],
    ],
  },
  {
    slug: 'judicial-insights',
    n: '03',
    title: 'Judicial Insights',
    tagline: 'What courts decide. Why they decide. What we can learn.',
    image: 'sc-dome',
    option: 4,
    intro: 'A series that examines recurring legal questions through the lens of judicial decisions.',
    topics: ['Findings unsupported by evidence', 'Appellate interference with acquittals', 'Substantial questions of law', 'Jurisdictional errors', 'Constitutional remedies'],
    slides: [
      ["The part of a judgment that interests me most isn't who won. It's what convinced the court.", ['Sometimes, a single judicial observation raises questions that extend far beyond the case itself.', "That's where I find the most interesting legal discussions begin."]],
      ['Why does a court interfere in one case but decline to interfere in another?', ['What makes a finding perverse?', 'When can an acquittal be overturned?', 'What makes a question of law significant?', 'I want to explore the reasoning behind these distinctions.']],
      ['Introducing Judicial Insights.', ['What courts decide. Why they decide. What we can learn.', "A series where I'll examine recurring legal questions through the lens of judicial decisions."]],
      ["I'm not here to simply retell judgments.", ['I want to examine the principles behind them, compare judicial approaches and explore their implications for legal practice.', 'From appellate interference to jurisdictional boundaries and constitutional remedies.']],
      ["The judgment may end. The legal conversation doesn't have to.", ["I'll be exploring one legal question at a time, bringing together judicial reasoning and practical perspectives.", 'Welcome to Judicial Insights.', "There's always more to a judgment."]],
    ],
  },
  {
    slug: 'appellate-trial-advocacy',
    n: '04',
    title: 'Appellate & Trial Advocacy',
    tagline: 'Different stages. Different strategies.',
    image: 'pillars',
    option: 2,
    intro: 'A series on how legal arguments and procedural considerations evolve throughout litigation.',
    topics: ['Preparing appellate challenges', 'Understanding limitation', 'Navigating different stages of SLPs', 'Examining standards of review', 'Learning from judicial decisions'],
    slides: [
      ['Something I found particularly interesting in my legal journey was how the same case demands a different approach at different stages.', ['The facts may remain the same, but the questions, arguments and strategy can change.', 'I want to explore what goes into making those decisions.']],
      ["I've come to appreciate that advocacy is never a one-size-fits-all approach.", ['A trial.', 'An admission hearing.', 'An appellate challenge.', 'Each demands its own preparation, perspective and purpose.']],
      ['Introducing Appellate & Trial Advocacy.', ['Different stages. Different strategies.', "Through this series, I'll explore how legal arguments and procedural considerations evolve throughout litigation."]],
      ['The strategy behind every stage.', ["From civil and criminal appeals to special leave petitions, I'll explore procedural developments, judicial interference and the decisions that shape an appellate challenge."]],
      ['I believe understanding when and why to change our approach is part of becoming a better advocate.', ["That's the perspective I want to explore through this series.", 'Welcome to Appellate & Trial Advocacy.']],
    ],
  },
  {
    slug: 'civil-criminal-litigation',
    n: '05',
    title: 'Civil & Criminal Litigation',
    tagline: 'Question the facts. Understand the law.',
    image: 'desk',
    option: 2,
    intro: 'A series on the issues that shape legal disputes and how courts examine them.',
    topics: ['Evidentiary and procedural challenges', 'Investigation and trial irregularities', 'Material witness contradictions', 'Jurisdictional questions', 'Civil and criminal appeals'],
    slides: [
      ["When I look at a case, I'm interested in more than what happened. I want to know what can actually be established.", ['The difference between an allegation, a fact and legally admissible evidence is something I find particularly important.']],
      ['Some of the most important questions arise when we begin to examine the details.', ['Was relevant evidence overlooked?', 'Were there contradictions in the testimony?', 'Was the prescribed procedure followed?', 'These questions deserve careful consideration.']],
      ['Introducing Civil & Criminal Litigation.', ['Question the facts. Understand the law.', "I'm starting this series to explore the issues that shape legal disputes and how courts examine them."]],
      ["What's coming?", ["I'll explore the significance of evidence, procedural irregularities, jurisdictional challenges and the legal grounds that may arise in civil and criminal appeals.", 'All through relevant judicial decisions.']],
      ['I want to look beyond the arguments and explore what gives them legal substance.', ['One dispute. One legal question. One practical insight at a time.', 'Welcome to Civil & Criminal Litigation.']],
    ],
  },
];
