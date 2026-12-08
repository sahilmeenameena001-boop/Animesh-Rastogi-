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
    ['Collaboration', 'Client and counsel work from the same brief, so advice, drafting and argument never pull apart.'],
  ],
  years: '15+',
};

export const forums = [
  ['Supreme Court of India', 'Special leave petitions, appeals and writ petitions before the apex court.'],
  ['Delhi High Court', 'Writ petitions, commercial and civil disputes, criminal petitions and appeals.'],
  ['District Courts', 'Civil suits, cheque dishonour complaints, matrimonial cases and criminal trials.'],
];

// Practice areas. 01 and 05 have the fullest pages and keep their original slugs. features, steps and faqs are optional: a page without
// its own steps uses defaultSteps below.
export const defaultSteps = [
  ['Consultation', 'The facts, documents and deadlines are reviewed at the first meeting, and the options are explained plainly.'],
  ['Strategy', 'The remedy and the forum are chosen deliberately, with the likely timeline set out in advance.'],
  ['Action', 'Notices, pleadings and filings are prepared with care, and every hearing is prepared for.'],
  ['Follow-through', 'Orders are complied with or enforced, and you are updated after every step.'],
];

export const pillars = [
  {
    slug: 'litigation-dispute-resolution',
    n: '01',
    title: 'Litigation & Dispute Resolution',
    short: 'Litigation',
    image: 'sc-dome',
    blurb: 'Representation before courts and tribunals, with arbitration and mediation as alternatives.',
    lead: 'From the Supreme Court to the District Courts, research-driven advocacy for every dispute.',
    intro: [
      'A dispute is won or lost on preparation: the documents gathered early, the remedy chosen with care and the forum used well. The chambers handles civil, criminal and commercial litigation for individuals, families and businesses, and represents clients before the Supreme Court of India, the Delhi High Court and the District Courts.',
      'Where it serves the client better, arbitration and mediation are pursued as faster routes to a result, and settlement is considered at every stage.',
    ],
    covers: [
      'Civil suits, recovery and injunctions',
      'Cheque dishonour under Section 138 of the Negotiable Instruments Act',
      'Criminal complaints, bail and defence',
      'Writ petitions in the High Court and the Supreme Court',
      'Commercial disputes and tribunal proceedings',
      'Arbitration and mediation',
    ],
    features: [
      ['Courtroom reach', 'Representation before the Supreme Court of India, the Delhi High Court, the District Courts, tribunals and arbitral forums.'],
      ['Considered strategy', 'Every legal and procedural option is weighed from the first notice to the final order.'],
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
      ['Can a case be settled after it is filed?', 'Often, yes. Many civil and commercial disputes, and some criminal ones, can be settled through mediation or a compromise recorded by the court. Settlement is considered at every stage.'],
      ['When is arbitration better than going to court?', 'When the contract provides for it, or when the parties want a quicker, private decision by a specialist. Arbitral awards can be challenged only on narrow grounds, so the choice should be made deliberately.'],
    ],
  },
  {
    slug: 'criminal-law',
    n: '02',
    title: 'Criminal Law',
    short: 'Criminal',
    image: 'sc-corridor',
    blurb: 'Defence and prosecution across assault, theft, fraud, dowry harassment and serious offences.',
    lead: 'Defence and prosecution in criminal matters, where liberty and reputation are at stake.',
    intro: [
      'Every criminal case carries real consequences for liberty and reputation, and the law that governs it changes often. The chambers represents clients in matters involving physical assault, theft, homicide, sexual offences, extortion, dowry harassment, caste atrocities and financial fraud.',
      'From the first application for bail to the trial and the appeal, each step is prepared against the record, and the client is told plainly where the case stands.',
    ],
    covers: ['Bail and anticipatory bail', 'Trial representation', 'Economic offences and fraud', 'Dowry harassment matters', 'Caste atrocity proceedings', 'Criminal appeals and revisions'],
    faqs: [
      ['What is the difference between regular bail and anticipatory bail?', 'Anticipatory bail is sought before arrest, by someone who expects to be arrested for a non-bailable offence; regular bail is sought after arrest. Both depend on the facts, the seriousness of the allegation and the conduct of the accused.'],
      ['Can an FIR be quashed?', 'In suitable cases, yes. The High Court can quash an FIR or criminal proceedings, for example where the allegations, even taken at face value, disclose no offence, or where the parties have settled a dispute that is essentially private.'],
    ],
  },
  {
    slug: 'civil-law',
    n: '03',
    title: 'Civil Litigation',
    short: 'Civil',
    image: 'heritage/bombay-hc-arcade',
    blurb: 'Suits, appeals and every stage of civil proceedings, from the first legal notice to execution.',
    lead: 'Every stage of civil proceedings, from the first legal notice to the execution of the decree.',
    intro: [
      'The chambers handles court matters across the full range of civil disputes. A case is taken from the pleadings through evidence and arguments, and stays with the same team through appeal and execution.',
      'Limitation, jurisdiction and the right remedy are settled first, because a civil case that starts on the wrong footing is hard to recover.',
    ],
    covers: ['Civil suits and recovery', 'Injunctions and declarations', 'Civil appeals and revisions', 'Execution of decrees', 'Contractual disputes', 'Legal notices and replies'],
    faqs: [
      ['How long do I have to file a civil suit?', 'The Limitation Act, 1963 sets a time limit for each kind of suit; for many money claims and contract disputes it is three years. Once that period has passed the claim may be barred, so limitation is the first thing checked.'],
      ['Do I need to send a legal notice before filing a suit?', 'It is often advisable, and in suits against the government it is mandatory under Section 80 of the Code of Civil Procedure. A well-drafted notice can also settle a dispute without litigation.'],
    ],
  },
  {
    slug: 'family-law',
    n: '04',
    title: 'Divorce & Family',
    short: 'Family',
    image: 'desk',
    blurb: 'Divorce, custody, maintenance, adoption and domestic violence, handled with care and discretion.',
    lead: 'Divorce, custody, maintenance and adoption, handled with care, sensitivity and discretion.',
    intro: [
      'Family matters involve emotion as much as law. The chambers advises on marriage, adoption, custody, marital breakdown, maintenance and alimony, and on sensitive cases of domestic violence and divorce, with confidentiality throughout.',
      'Where both sides are willing, mediation and settlement are explored first; where they are not, the case is pursued firmly in court.',
    ],
    covers: ['Mutual and contested divorce', 'Child custody and guardianship', 'Maintenance and alimony', 'Domestic violence', 'Adoption', 'Property settlements'],
    faqs: [
      ['How long does a divorce by mutual consent take?', 'Under the Hindu Marriage Act, the second motion is ordinarily made at least six months after the first, but the court can waive this cooling-off period in suitable cases. Where the parties have settled everything, the process is comparatively quick.'],
      ['Are family matters kept confidential?', 'Every matter is handled with discretion. Family proceedings can be held in camera, and mediation offers a private route to settlement where both parties are willing.'],
    ],
  },
  {
    slug: 'corporate-commercial-law',
    n: '05',
    title: 'Corporate & Commercial Law',
    short: 'Corporate',
    image: 'contract',
    blurb: 'Company formation, contracts, compliance, joint ventures and M&A, for startups to established groups.',
    lead: 'End-to-end corporate counsel, from business formation and contracts to regulatory compliance and insolvency.',
    intro: [
      'Most commercial disputes begin as drafting problems. The chambers advises founders, family businesses and companies on setting up the right structure, documenting relationships clearly and keeping on the right side of regulators, so that fewer problems reach a courtroom.',
      'Company law, contract and regulatory work is done with litigation in mind, so that every structure and agreement is tested for how it would hold up in a dispute before it is signed.',
    ],
    covers: [
      'Incorporation of private limited companies, LLPs, OPCs and Section 8 companies',
      'Mergers, acquisitions and joint ventures',
      'Contracts, NDAs, shareholder and investor agreements',
      'ROC and FEMA compliance and corporate governance',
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
      ['Structure', 'The right entity, ownership and agreements, tested for their legal and compliance consequences.'],
      ['Document', 'Clear drafting, negotiated with the other side and explained to the client line by line.'],
      ['Maintain', 'A compliance calendar for filings, renewals and notices, so nothing is left to the last minute.'],
    ],
    faqs: [
      ['Can you help register my startup?', 'Yes. The chambers handles the full incorporation process for private limited companies, LLPs, OPCs and Section 8 entities, including the statutory and sector-specific registrations a new business needs.'],
      ['Do you handle UPRERA registrations?', 'Yes. The chambers assists real estate agents and developers with UPRERA agent registration, project registration and the quarterly compliance filings that follow.'],
      ['Should I sign a contract the other side has drafted?', 'Not before it has been reviewed. Standard-looking terms often carry unlimited indemnities, one-sided termination rights or an inconvenient forum for disputes. A review costs far less than the dispute it can prevent.'],
    ],
  },
  {
    slug: 'intellectual-property',
    n: '06',
    title: 'Patents & Trademarks',
    short: 'IP',
    image: 'sc-dome-stone',
    blurb: 'Trademark registration, patent filings, copyright protection and enforcement of IP rights.',
    lead: 'Registration, protection and enforcement of trademarks, patents and copyright.',
    intro: [
      'A trademark tells the market where your products and services come from; a patent protects what you invent. The chambers helps clients register, protect and enforce their trademarks, patents and copyrights.',
      'When a mark or a work is copied, the chambers acts quickly, because in infringement matters an early injunction is often worth more than a later decree.',
    ],
    covers: ['Trademark search and registration', 'Patent filings', 'Copyright protection', 'Oppositions and objections', 'Infringement actions', 'Enforcement of IP rights'],
    faqs: [
      ['How long does a trademark registration last?', 'Ten years from the date of application, and it can be renewed indefinitely for further periods of ten years each.'],
      ['Can I use the ® symbol once I have applied?', 'No. The ® symbol may be used only after the mark is registered. While the application is pending, ™ can be used to show that you claim the mark.'],
    ],
  },
  {
    slug: 'cyber-law',
    n: '07',
    title: 'Cyber Law',
    short: 'Cyber',
    image: 'sc-dome',
    blurb: 'Disputes arising from online transactions, data misuse, digital fraud and e-commerce.',
    lead: 'Online fraud, data misuse and e-commerce disputes, in a field that changes every year.',
    intro: [
      'Business has moved online, and so have its disputes. The cyber law practice handles online transactions, digital fraud, data misuse and the other questions this fast-changing field raises.',
      'Speed matters: evidence online disappears quickly, so complaints are filed and records preserved from the first day.',
    ],
    covers: ['Online fraud', 'E-commerce disputes', 'Data and privacy issues', 'Cyber crime complaints', 'Social media matters', 'IT Act proceedings'],
    faqs: [
      ['What should I do first after an online fraud?', 'Act quickly: report it on the national cyber crime helpline (1930) or at cybercrime.gov.in, tell your bank so the transaction can be flagged, and keep every message, screenshot and transaction reference.'],
      ['Can defamatory content be taken down?', 'Often, yes. Platforms can be asked to remove unlawful content under the IT Rules, and courts can order its removal where a complaint to the platform does not work.'],
    ],
  },
  {
    slug: 'taxation',
    n: '08',
    title: 'Taxation',
    short: 'Taxation',
    image: 'sc-corridor',
    blurb: 'Tax disputes, notices, assessments and appeals for businesses and individuals.',
    lead: 'Tax disputes handled as legal matters: notices, assessments and appeals before the authorities and the courts.',
    intro: [
      'A tax question becomes a legal question the moment a notice arrives. The chambers advises businesses and individuals on direct and indirect tax disputes, from the first reply to a notice through appeals before the tax authorities, the tribunal and the High Court.',
      'The focus is on the law: whether a demand is within time and jurisdiction, whether the procedure was followed, and how the strongest record can be built for appeal.',
    ],
    covers: ['Direct tax disputes', 'Indirect tax and GST disputes', 'Replies to tax notices and assessments', 'Appeals before tax authorities and tribunals', 'Writ petitions against tax orders', 'Regulatory advice for businesses'],
    faqs: [
      ['I have received a tax notice. What should I do first?', 'Note the deadline for the reply and do not ignore it. Gather the return, the records and any earlier correspondence for the period concerned, and have the notice reviewed before you respond.'],
      ['Can a tax assessment be challenged?', 'Yes. An assessment order can be appealed before the appellate authorities and then the tribunal, and questions of law can be taken to the High Court. Appeals have strict time limits, so the order should be reviewed as soon as it arrives.'],
    ],
  },
  {
    slug: 'real-estate',
    n: '09',
    title: 'Real Estate & Property',
    short: 'Property',
    image: 'heritage/bombay-hc-arcade',
    blurb: 'Acquisitions, leases, title due diligence and property disputes.',
    lead: 'Property transactions made legally sound, and property disputes pursued to a result.',
    intro: [
      'The chambers advises on real estate transactions, including property acquisition, lease agreements and title due diligence, and represents clients in property disputes, so that deals are legally sound and risks are kept low.',
      'Before money changes hands, the title is traced and the records checked; after a dispute arises, possession and partition claims are pursued firmly.',
    ],
    covers: ['Property acquisition', 'Title due diligence', 'Lease agreements', 'Property disputes', 'Partition and possession', 'Documentation and registration'],
    faqs: [
      ['What does title due diligence involve?', 'Tracing the chain of ownership through the title deeds and revenue records, checking for encumbrances, litigation and unpaid dues, and confirming that the seller has the right to sell.'],
      ['Does a lease need to be registered?', 'A lease of immovable property for more than one year must be registered under the Registration Act, 1908. An unregistered long lease can be difficult to rely on in court.'],
    ],
  },
  {
    slug: 'employment-law',
    n: '10',
    title: 'Employment & Labour',
    short: 'Employment',
    image: 'desk',
    blurb: 'Labour compliance, employment contracts, workplace disputes and terminations.',
    lead: 'Fair workplaces and full compliance with labour law, for employers and employees alike.',
    intro: [
      'The chambers advises employers and employees on labour compliance, employment contracts, workplace disputes and termination procedures, aiming for fair working relationships and full compliance with labour law.',
      'Most employment disputes turn on the contract and the procedure followed, so both are reviewed before any step is taken.',
    ],
    covers: ['Labour law compliance', 'Employment contracts', 'Workplace disputes', 'Termination procedures', 'Policies and handbooks', 'Representation before labour forums'],
    faqs: [
      ['Can an employer terminate employment without notice?', 'It depends on the employment contract, the standing orders that apply and whether the employee is a workman under labour law. A termination that ignores these can be challenged, so both sides should check the terms before acting.'],
      ['Do you advise employers as well as employees?', 'Yes. The chambers advises employers on contracts, policies and compliance, and represents both employers and employees in workplace disputes.'],
    ],
  },
];

export const mission = [
  ['The Mission', 'Deliver clear, well-prepared legal solutions that protect, empower and advance every client.'],
  ['The Vision', 'To be a benchmark chambers in India, known for unyielding standards and measurable outcomes.'],
  ['The Promise', 'Absolute confidentiality, strategic clarity and the relentless pursuit of the best result for each client.'],
];

export const advantages = [
  ['One brief, one team', 'The advocate who prepares your matter is the one who argues it. No hand-offs: the same table, the same brief and the same objective from start to finish.'],
  ['Three forums', 'Matters are taken from the District Courts through the Delhi High Court to the Supreme Court of India, by the same team that prepared them.'],
  ['End-to-end compliance', 'From incorporation to annual filings and notices, compliance runs on a calendar, not on memory, so deadlines are met before they become problems.'],
  ['Speed', 'Rapid response, with every update given in plain language.'],
  ['Strategy', 'Advice that weighs legal risk against what is really at stake for the client.'],
  ['Secrecy', 'Absolute privilege and confidentiality across every service.'],
];

export const homeFaqs = [
  ['Can you help register my startup?', 'Yes. The chambers handles the full incorporation process for private limited companies, LLPs, OPCs and Section 8 entities, including the statutory and sector-specific registrations a new business needs.'],
  ['Do you handle UPRERA registrations?', 'Yes. The chambers assists real estate agents and developers with UPRERA agent registration, project registration and ongoing quarterly compliance filings.'],
  ['What is the difference between regular bail and anticipatory bail?', 'Anticipatory bail is sought before arrest, by someone who expects to be arrested for a non-bailable offence; regular bail is sought after arrest. Both depend on the facts, the seriousness of the allegation and the conduct of the accused.'],
  ['Do you handle matters for NRIs?', 'Yes. Property, family and business matters for clients living abroad can be handled through a power of attorney, with consultations held online.'],
  ['Do you handle matrimonial and divorce cases?', 'The chambers handles divorce, legal separation, child custody, maintenance and domestic violence matters with sensitivity and strategic precision.'],
  ['How long does a trademark registration last?', 'Ten years from the date of application, and it can be renewed indefinitely for further periods of ten years each.'],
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
