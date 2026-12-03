// English content. Written for an international institutional audience —
// not a literal translation of the Arabic. Edit, then run: npm run build

const ctaPartner = [
  { label: 'Partner as an educator', href: 'contact#partner' },
  { label: 'Become a local partner', href: 'local-partner', style: 'light' },
  { label: 'Register as a provider', href: 'contact#provider', style: 'light' },
  { label: 'Commission a program', href: 'contact#immersion', style: 'light' },
];

const methodSteps = [
  { title: 'Needs assessment', text: 'We start by understanding your objectives, participants, expected outcomes and constraints of time and budget — and turn them into a clear written brief.', points: ['Discovery meeting with your team', 'Success measures agreed up front'] },
  { title: 'Program design', text: 'We shape the structure, content, activities and schedule, balancing learning value, quality of experience and cost.', points: ['An initial concept to discuss', 'Options for cities, durations and components'] },
  { title: 'Partner selection', text: 'Academic partners, local partners and service providers are chosen against written criteria covering competence, reliability, safety and reputation.', points: ['Due diligence on every partner', 'Verification visits or calls where needed'] },
  { title: 'Roles & responsibilities', text: 'Every party\'s role, deliverables and hand-offs are documented, so no task is left without an owner.', points: ['A responsibility matrix (RACI)', 'Agreed communication and escalation lines'] },
  { title: 'Planning & readiness', text: 'We prepare the operating plan, the day-by-day schedule and the risk and emergency plan, and brief participants before travel.', points: ['Operating plan and daily schedule', 'Risk register and emergency plan'] },
  { title: 'Coordination & delivery', text: 'We run day-to-day delivery with partners and providers on the ground and handle the unexpected quickly and transparently.', points: ['On-site coordinator, single point of contact', 'Daily quality and compliance checks'] },
  { title: 'Monitoring & oversight', text: 'We track progress against agreed standards and keep the commissioning organisation informed with regular reports.', points: ['Concise periodic reports', 'Issues resolved as they arise'] },
  { title: 'Evaluation & improvement', text: 'We measure participant satisfaction, partner performance and outcomes, and feed the lessons into the next program.', points: ['Surveys and outcome measurement', 'Final report with recommendations'] },
];

module.exports = {
  brand: {
    name: 'Refadah Elite',
    seoTitle: 'Partnerships, Programs & International Experiences',
    motto: 'We align efforts and integrate roles to create experiences worthy of the Guests of Allah.',
    description: 'Refadah Elite manages international partnerships, programs and experiences — language immersion programs in selected cities worldwide, education and youth programs, and experiences for pilgrims and delegations.',
  },
  ui: {
    home: 'Home', contact: 'Contact us', otherLang: 'العربية', menu: 'Menu', mainNav: 'Main navigation', skip: 'Skip to content',
    more: 'Learn more', breadcrumb: 'Breadcrumb', scroll: 'Scroll to content', close: 'Close', toTop: 'Back to top',
    filter: 'Filter cities by status', all: 'All', requestCity: 'Request a program in this city',
    mapNote: 'The map shows target cities and cities under study for future programs. Unless a city is marked otherwise, it does not indicate a branch, an operating location or an existing partnership. Details are indicative and are confirmed when each program is designed.',
    formType: 'Request type', choose: 'Select…', send: 'Send request',
    consent: 'By submitting this form you agree that we may use your details solely to respond to your request. We never share them without your permission.',
    formsOnly: 'We currently receive all requests through the forms above; the relevant team member will be in touch.',
    sending: 'Sending…', sent: 'Thank you — your request has been received and our team will be in touch shortly. Reference:',
    invalid: 'Please complete the required fields and correct the highlighted ones.', failed: 'We could not send your request just now. Please try again shortly.',
  },
  status: { target: 'Target city', study: 'Under study', partner: 'Approved partner', delivered: 'Program delivered' },
  cityFields: {
    country: 'Country', language: 'Target language', type: 'Program type', audience: 'Audience', environment: 'Learning environment',
    activities: 'Suggested activities', stay: 'Accommodation', access: 'Getting there', season: 'Best season', status: 'Partnership status',
  },
  nav: [
    { label: 'Home', slug: 'index' },
    { label: 'About', slug: 'about' },
    { label: 'What we do', children: [
      { label: 'Services', slug: 'services', icon: 'layers', desc: 'Partnerships, programs, experiences, quality' },
      { label: 'Language Immersion', slug: 'language-immersion', icon: 'language', desc: 'Learn the language. Live the city.' },
      { label: 'Education & Youth', slug: 'education-youth', icon: 'university', desc: 'Academic, youth and cultural programs' },
      { label: 'Pilgrims & Delegations', slug: 'guests-delegations', icon: 'mosque', desc: 'Experiences worthy of the Guests of Allah' },
      { label: 'Areas of work', slug: 'sectors', icon: 'compass', desc: 'Eight connected areas' },
    ] },
    { label: 'Network', children: [
      { label: 'City network', slug: 'cities', icon: 'globe', desc: 'Target cities and their status' },
      { label: 'Partner model', slug: 'partners', icon: 'network', desc: 'How we orchestrate the ecosystem' },
      { label: 'Case studies', slug: 'case-studies', icon: 'scroll', desc: 'Documented programs' },
    ] },
    { label: 'Approach', children: [
      { label: 'Methodology', slug: 'methodology', icon: 'route', desc: 'Eight stages, from idea to evaluation' },
      { label: 'Quality & safeguarding', slug: 'quality', icon: 'quality', desc: 'Quality, safety and duty of care' },
    ] },
    { label: 'Partner with us', children: [
      { label: 'Partnership opportunities', slug: 'partnerships', icon: 'handshake', desc: 'For institutions and providers' },
      { label: 'Become a local partner', slug: 'local-partner', icon: 'pin', desc: 'Join the network in your city' },
    ] },
  ],
  footer: {
    about: 'Refadah Elite manages international partnerships, programs and experiences — connecting institutions, expertise and service providers, and orchestrating every step from concept to delivery.',
    cols: [
      { title: 'What we do', links: [{ label: 'Language immersion', slug: 'language-immersion' }, { label: 'Education & youth', slug: 'education-youth' }, { label: 'Pilgrims & delegations', slug: 'guests-delegations' }, { label: 'All services', slug: 'services' }, { label: 'Areas of work', slug: 'sectors' }] },
      { title: 'Company', links: [{ label: 'About', slug: 'about' }, { label: 'Methodology', slug: 'methodology' }, { label: 'Quality & safeguarding', slug: 'quality' }, { label: 'City network', slug: 'cities' }, { label: 'Partner model', slug: 'partners' }] },
      { title: 'Partner with us', links: [{ label: 'Opportunities', slug: 'partnerships' }, { label: 'Local partners', slug: 'local-partner' }, { label: 'Case studies', slug: 'case-studies' }, { label: 'Contact', slug: 'contact' }] },
    ],
    contactTitle: 'Get in touch', contactText: 'Commission a program, propose a partnership or register as a provider — we would be glad to hear from you.',
    rights: 'All rights reserved.', cr: 'CR', safeguarding: 'Participant safety & safeguarding',
  },

  pages: {
    index: {
      title: 'Home',
      description: 'Refadah Elite manages international partnerships, programs and experiences: language immersion in selected cities worldwide, education and youth programs, and experiences for pilgrims and delegations.',
      sections: [
        { type: 'hero', title: 'Global partnerships. <span class="gold">Programs that create exceptional experiences.</span>',
          lead: 'We connect educational, youth and tourism institutions, and we design and manage international programs — from language immersion in selected cities to experiences for pilgrims and official delegations.',
          motto: 'We align efforts and integrate roles to create experiences worthy of the Guests of Allah.',
          actions: [{ label: 'Explore our services', href: 'services' }, { label: 'Start a partnership', href: 'partnerships', style: 'ghost' }] },
        { type: 'split', eyebrow: 'Who we are', title: 'We make institutions and expertise work as one',
          paras: ['Refadah Elite specialises in managing international partnerships, programs and experiences. We build bridges between educational and youth institutions and service providers, and turn ideas and opportunities into integrated programs run with a clear methodology and defined quality standards.',
            'We are not an event organiser, a travel agency or a broker. We design the ecosystem, select the parties, align their roles and stand behind the quality of the experience — from first concept to final evaluation.'],
          actions: [{ label: 'About Refadah Elite', href: 'about', style: 'link' }], art: 'network' },
        { type: 'cards', tone: 'ivory', eyebrow: 'Core services', title: 'Four capabilities. One integrated experience.', cols: 4, items: [
          { icon: 'handshake', title: 'Partnerships & relations', text: 'Building institutional and international relationships, developing collaboration and connecting organisations with shared goals.', href: 'services#partnerships' },
          { icon: 'program', title: 'Programs & events', text: 'Designing educational, youth, cultural and academic programs — then planning and coordinating their delivery.', href: 'services#programs' },
          { icon: 'guests', title: 'Guest & delegation experiences', text: 'Coordinating reception, hospitality, accommodation, transport, visits and accompanying programs with trusted providers.', href: 'guests-delegations' },
          { icon: 'quality', title: 'Quality & development', text: 'Monitoring delivery quality, evaluating experiences and partners, measuring satisfaction and improving performance.', href: 'quality' },
        ] },
        { type: 'feature', id: 'immersion', eyebrow: 'Comprehensive Language Immersion', title: 'Learn the language.<br>Live the city.',
          lead: 'We design and coordinate integrated language immersion programs in selected cities around the world — combining structured instruction, daily practice, community engagement and cultural experiences through a network of local educational institutions, youth organisations and service providers.',
          items: [{ icon: 'book', title: 'Structured language instruction' }, { icon: 'chat', title: 'Daily language practice' }, { icon: 'users', title: 'Local community engagement' }, { icon: 'star', title: 'Cultural & youth activities' }, { icon: 'university', title: 'Educational visits' }, { icon: 'target', title: 'Applied, task-based activities' }, { icon: 'chart', title: 'Progress assessment' }],
          actions: [{ label: 'Discover immersion programs', href: 'language-immersion', style: 'gold' }] },
        { type: 'map', compact: true, eyebrow: 'International city network', title: 'Programs rooted in cities. Reaching the world.',
          intro: 'Selected cities we are targeting and studying for immersion, education and youth programs. Select a city to see its profile.',
          actions: [{ label: 'Explore the city network', href: 'cities', style: 'outline' }] },
        { type: 'network', tone: 'ivory', eyebrow: 'Partner ecosystem model', title: 'We orchestrate the whole ecosystem',
          intro: 'Every successful program relies on several parties. Our role is to design the program, connect those parties, define who does what, and oversee quality.',
          center: { title: 'Refadah Elite', sub: 'Integration management', roles: ['Design', 'Coordination', 'Relationship management', 'Role integration', 'Quality oversight'] },
          nodes: [
            { icon: 'university', title: 'Academic partner', roles: ['Curriculum', 'Instructors', 'Teaching', 'Assessment'] },
            { icon: 'users', title: 'Youth partner', roles: ['Participants', 'Activities', 'Supervision', 'Engagement'] },
            { icon: 'bed', title: 'Hospitality partner', roles: ['Accommodation', 'Reception', 'Guest services'] },
            { icon: 'compass', title: 'Local destination partner', roles: ['Visits', 'Experiences', 'Transport', 'City orientation'] },
          ],
          note: 'Refadah Elite does not necessarily own every service. We coordinate approved partners and providers and take responsibility for how the experience fits together.' },
        { type: 'cards', eyebrow: 'Partners', title: 'Who we work with', intro: 'We build our network with organisations that share our goals and our commitment to quality.', cols: 4, items: [
          { icon: 'university', title: 'Universities & educational institutions' }, { icon: 'language', title: 'Language institutes & centres' }, { icon: 'users', title: 'Youth organisations' }, { icon: 'mosque', title: 'Islamic centres' },
          { icon: 'compass', title: 'Tourism organisations' }, { icon: 'bed', title: 'Hotels & hospitality providers' }, { icon: 'bus', title: 'Transport & service companies' }, { icon: 'handshake', title: 'Associations & related bodies' },
        ], actions: [{ label: 'See our partner model', href: 'partners', style: 'link' }] },
        { type: 'cards', tone: 'ivory', eyebrow: 'Areas of work', title: 'Eight areas. One methodology.', cols: 4, style: 'numbered', items: [
          { title: 'Serving the Guests of Allah', href: 'guests-delegations' }, { title: 'Language immersion', href: 'language-immersion' }, { title: 'Education programs', href: 'education-youth' }, { title: 'Youth programs', href: 'education-youth#youth' },
          { title: 'International delegations & visits', href: 'guests-delegations#delegations' }, { title: 'Academic events & forums', href: 'sectors#events' }, { title: 'Cultural experiences', href: 'sectors#culture' }, { title: 'International partnership management', href: 'services#partnerships' },
        ] },
        { type: 'steps', interactive: true, id: 'method', eyebrow: 'How we work', title: 'From idea to evaluation, in eight clear stages', intro: 'Select a stage to see what happens in it.', items: methodSteps },
        { type: 'cta', eyebrow: 'Partner with us', title: 'Together, we build programs without borders', text: 'Outstanding experiences begin with strong partnerships. We invite educational and youth institutions, local and international organisations, and service providers to build lasting collaboration with us.', actions: ctaPartner },
      ],
    },

    about: {
      title: 'About us', description: 'About Refadah Elite: a specialist in managing international partnerships, programs and experiences, connecting institutions, expertise and service providers into one coordinated system.',
      sections: [
        { type: 'pageHero', eyebrow: 'About us', title: 'We make institutions and expertise work as one', subtitle: 'رفادة النخبة', lead: 'Refadah Elite manages international partnerships, programs and experiences. We connect educational and youth institutions with service providers, and turn opportunities and ideas into integrated, well-run programs.', art: 'network' },
        { type: 'split', eyebrow: 'Our position', title: 'Not an event organiser. Not a travel agency.',
          paras: ['Organisations usually deal with separate suppliers: a school that teaches, a hotel that hosts, a company that drives, a guide who shows the city. Making all of them work together is left to the client.',
            'That is the responsibility we take on. We design each program as a single system, select its parties, define their roles and oversee delivery and quality — so our clients get an integrated experience with one accountable partner.'],
          quote: 'We align efforts and integrate roles to create experiences worthy of the Guests of Allah.' },
        { type: 'cards', tone: 'ivory', eyebrow: 'What sets us apart', title: 'Values you will see in every program', cols: 4, items: [
          { icon: 'shield', title: 'Reliability', text: 'Written commitments, clear roles — and no promise we cannot keep.' },
          { icon: 'quality', title: 'Quality of delivery', text: 'Defined standards at every stage, on-site oversight, evaluation after every program.' },
          { icon: 'handshake', title: 'Strong relationships', text: 'A network built carefully with organisations that share our values.' },
          { icon: 'mosque', title: 'Authenticity', text: 'A genuine Islamic and Arab identity, confidently open to the world.' },
          { icon: 'globe', title: 'International outlook', text: 'Programs designed for global audiences, run in a language institutions understand.' },
          { icon: 'layers', title: 'Integration', text: 'We see a program as one system, not a list of separate services.' },
          { icon: 'eye', title: 'Transparency', text: 'We are clear about what we deliver ourselves and what we coordinate with partners.' },
          { icon: 'refresh', title: 'Continuous improvement', text: 'Every program leaves a lesson that makes the next one better.' },
        ] },
        { type: 'checks', eyebrow: 'Delivered vs. coordinated', title: 'Clarity of roles starts with us', intro: 'We distinguish clearly between what Refadah Elite delivers directly and what we coordinate with approved partners and providers.', cols: 2, items: [
          { icon: 'star', text: '<strong>We deliver directly:</strong> needs assessment, program design, partner selection, relationship management, planning, coordination, quality oversight, evaluation and reporting.' },
          { icon: 'network', text: '<strong>We coordinate with partners:</strong> teaching and training, accommodation and hospitality, transport, local tours and experiences, venues and logistics.' },
        ] },
        { type: 'cta', title: 'Let\'s design your next program together', text: 'Share your idea and we will come back with an initial concept and a clear plan.', actions: [{ label: 'Contact us', href: 'contact' }, { label: 'Explore our services', href: 'services', style: 'light' }] },
      ],
    },

    services: {
      title: 'Services', description: 'Refadah Elite services: international partnership management, program and event design and management, guest and delegation experiences, language immersion, and quality and institutional development.',
      sections: [
        { type: 'pageHero', eyebrow: 'Services', title: 'From partnership to experience — managed end to end', subtitle: 'خدماتنا', lead: 'Five core services that work together, giving you one integrated program and one accountable partner.', art: 'arches' },
        { type: 'split', id: 'partnerships', eyebrow: '01', title: 'International partnerships & relations',
          paras: ['We build and develop institutional and international relationships, connect organisations with shared objectives, and turn mutual interest into agreements and deliverable programs.'],
          bullets: ['Identifying and assessing the right partners', 'Drafting MoUs and collaboration models', 'Managing relationships and tracking commitments', 'Growing new opportunities with existing partners'], art: 'network' },
        { type: 'split', id: 'programs', tone: 'ivory', reverse: true, eyebrow: '02', title: 'Program & event design and management',
          paras: ['We design educational, youth, cultural and academic programs from scratch — or strengthen existing ones — and plan and coordinate their delivery with our partners.'],
          bullets: ['Content, activities and scheduling', 'Academic and cultural forums and events', 'Operating plans and resource management', 'On-site delivery management'], actions: [{ label: 'Education & youth programs', href: 'education-youth', style: 'link' }], art: 'steps' },
        { type: 'split', id: 'guests', eyebrow: '03', title: 'Guest & delegation experiences',
          paras: ['We coordinate reception, hospitality, accommodation, transport, visits and accompanying programs with trusted providers, so every guest enjoys a seamless experience from arrival to departure.'],
          actions: [{ label: 'Pilgrims & delegations', href: 'guests-delegations', style: 'link' }], art: 'door' },
        { type: 'split', id: 'immersion', tone: 'ivory', reverse: true, eyebrow: '04', title: 'Comprehensive language immersion',
          paras: ['Learning-and-living programs in selected cities worldwide that combine structured instruction, daily practice, community engagement and cultural experience.'],
          actions: [{ label: 'Discover immersion programs', href: 'language-immersion', style: 'link' }], art: 'globe' },
        { type: 'split', id: 'quality', eyebrow: '05', title: 'Quality & institutional development',
          paras: ['We monitor delivery quality, evaluate experiences and partners, measure beneficiary satisfaction, and help organisations strengthen their own programs and processes.'],
          actions: [{ label: 'Quality & safeguarding', href: 'quality', style: 'link' }], art: 'shield' },
        { type: 'cta', title: 'What do you need?', text: 'Choose the right request and the relevant team will be in touch.', actions: [{ label: 'Immersion program', href: 'contact#immersion' }, { label: 'Delegation management', href: 'contact#delegation', style: 'light' }, { label: 'Partnership', href: 'contact#partner', style: 'light' }] },
      ],
    },

    'language-immersion': {
      title: 'Comprehensive Language Immersion Programs', navTitle: 'Language Immersion', description: 'Refadah Elite language immersion programs: structured instruction, daily practice, community engagement and cultural activities in selected cities worldwide, with a flexible hybrid model.',
      sections: [
        { type: 'pageHero', eyebrow: 'Flagship program', title: 'Comprehensive Language Immersion Programs', subtitle: 'برامج الانغماس اللغوي الشامل', motto: 'Learn the language. Live the city.',
          lead: 'Integrated learning-and-living programs, designed and coordinated in selected cities around the world. They combine structured language instruction with daily practice, community engagement, and cultural and youth activities — delivered through a network of local educational institutions, youth organisations and service providers.',
          actions: [{ label: 'Request a program', href: 'contact#immersion' }, { label: 'Explore cities', href: 'cities', style: 'ghost' }], art: 'globe' },
        { type: 'cards', tone: 'ivory', eyebrow: 'Program components', title: 'Eight components of real immersion', style: 'tile', cols: 4, items: [
          { icon: 'book', title: 'Structured instruction', text: 'Level-appropriate classes with an approved academic partner.' },
          { icon: 'chat', title: 'Practice beyond the classroom', text: 'Real, everyday situations that turn learning into use.' },
          { icon: 'users', title: 'Community engagement', text: 'Organised encounters with local institutions in a safe, appropriate setting.' },
          { icon: 'star', title: 'Cultural activities', text: 'The history, culture and landmarks of the host city.' },
          { icon: 'university', title: 'Educational visits', text: 'Universities, institutes, Islamic centres and related institutions.' },
          { icon: 'sport', title: 'Youth & sports activities', text: 'Group activities that build confidence and connection.' },
          { icon: 'language', title: 'Native-speaker contact', text: 'Conversation partners and regular dialogue with native speakers.' },
          { icon: 'chart', title: 'Progress measurement', text: 'Pre- and post-assessment with ongoing progress tracking.' },
        ] },
        { type: 'steps', eyebrow: 'How a program is built', title: 'Eight steps to an immersion program', items: [
          { title: 'Define the audience', text: 'Age, level, goals and group size.' }, { title: 'Choose language & city', text: 'The best fit for language, objective, budget and season.' },
          { title: 'Select the academic partner', text: 'An accredited institution, chosen against written criteria.' }, { title: 'Prepare content & curriculum', text: 'A tailored syllabus that links the classroom to the city.' },
          { title: 'Design applied activities', text: 'Daily, cultural and youth activities tied to learning goals.' }, { title: 'Coordinate stay & services', text: 'Accommodation, transport and services with approved providers.' },
          { title: 'Welcome & delivery', text: 'Arrival, orientation and an on-site coordinator throughout.' }, { title: 'Evaluate & follow up', text: 'Outcomes, satisfaction and a final report.' },
        ] },
        { type: 'hybrid', tone: 'ivory', eyebrow: 'Hybrid model', title: 'A flexible eleven-month pathway', intro: 'An optional model that multiplies the impact of on-site immersion with preparation before and follow-up after.',
          phases: [
            { span: 5, mode: 'remote', label: 'Remote', title: 'Five months of online learning', text: 'Building the language foundation and cultural readiness before travel.' },
            { span: 1, mode: 'onsite', label: 'On-site', title: 'One month', text: 'Immersion in the host city.' },
            { span: 5, mode: 'remote', label: 'Remote', title: 'Five months of follow-up', text: 'Consolidating gains, continued learning and assessment.' },
          ],
          note: 'This is an adaptable model, not a fixed requirement. Programs can be fully on-site or run over different durations, depending on each client\'s needs.' },
        { type: 'audience', eyebrow: 'Who it is for', title: 'Designed for', items: ['Universities', 'Schools & institutes', 'Islamic centres', 'Youth associations', 'Educational institutions', 'University students', 'Young people', 'Learners of Arabic or other languages, depending on the program'] },
        { type: 'map', tone: 'ivory', eyebrow: 'Program cities', title: 'Select a city to see its profile', intro: 'Each profile covers language, program type, learning environment, accommodation, best season and partnership status.' },
        { type: 'forms', id: 'request', eyebrow: 'Get started', title: 'Request a language immersion program', only: ['immersion'] },
      ],
    },

    'education-youth': {
      title: 'Education & Youth Programs', description: 'Education, youth, cultural and academic programs designed and managed by Refadah Elite with universities, institutes and youth organisations — with clear safety and supervision standards.',
      sections: [
        { type: 'pageHero', eyebrow: 'What we do', title: 'Education & Youth Programs', subtitle: 'البرامج التعليمية والشبابية', lead: 'Carefully designed programs that bring together knowledge, experience and values — delivered with approved academic and youth partners, under clear supervision and written safety standards.', art: 'book' },
        { type: 'cards', eyebrow: 'Education programs', title: 'Learning beyond the lecture hall', cols: 3, items: [
          { icon: 'university', title: 'Short academic programs', text: 'Summer and semester programs with selected universities and institutes.' },
          { icon: 'scroll', title: 'Islamic & academic studies', text: 'Courses and scholarly encounters with specialist institutions.' },
          { icon: 'mic', title: 'Forums & conferences', text: 'Designing academic forums and coordinating programs and speakers.' },
          { icon: 'language', title: 'Language programs', text: 'Arabic or other languages within our immersion programs.', href: 'language-immersion' },
          { icon: 'eye', title: 'Educational visits', text: 'Structured visits to educational, research and heritage institutions.' },
          { icon: 'clipboard', title: 'Professional development', text: 'Programs for teachers, administrators and education leaders.' },
        ] },
        { type: 'cards', id: 'youth', tone: 'ivory', eyebrow: 'Youth programs', title: 'Experiences that build character', cols: 3, items: [
          { icon: 'compass', title: 'Youth camps & expeditions', text: 'Group programs that combine learning, adventure and discipline.' },
          { icon: 'sport', title: 'Sports activities', text: 'Safe, well-supervised activities that build team spirit.' },
          { icon: 'star', title: 'Leadership & skills', text: 'Practical workshops and challenges in leadership and communication.' },
          { icon: 'handshake', title: 'Youth exchange', text: 'Structured exchanges between youth organisations across countries.' },
          { icon: 'leaf', title: 'Volunteering & service', text: 'Community service initiatives with local organisations.' },
          { icon: 'mosque', title: 'Faith & heritage programs', text: 'Programs that strengthen identity and explore Islamic civilisation.' },
        ] },
        { type: 'notice', icon: 'shield', title: 'Participant safety comes first', paras: ['Programs involving minors follow additional controls: defined supervision ratios, parental consent, vetting of partners and supervisors, and an approved emergency plan before travel.', '<a href="quality.html#safeguarding">Read our safety and safeguarding approach</a>'] },
        { type: 'cta', title: 'Have a program in mind?', text: 'Tell us about your participants and goals, and we will design an integrated program with you.', actions: [{ label: 'Commission a program', href: 'contact#immersion' }, { label: 'Partner as an educator', href: 'contact#partner', style: 'light' }] },
      ],
    },

    'guests-delegations': {
      title: 'Pilgrims & Delegations', description: 'Coordinating an integrated system of partners, services and accompanying programs for delegations and pilgrims: reception, accommodation, transport, visits, enrichment programs and quality monitoring.',
      sections: [
        { type: 'pageHero', eyebrow: 'Pilgrims & delegations', title: 'Experiences worthy of the Guests of Allah', subtitle: 'تجارب تليق بضيوف الرحمن',
          lead: 'We coordinate an integrated system of partners, services and accompanying programs for delegations and pilgrims — raising the quality of every experience and making every party work in step.',
          actions: [{ label: 'Request delegation support', href: 'contact#delegation' }], art: 'dome' },
        { type: 'cards', eyebrow: 'Services', title: 'Everything around the guest, in one system', cols: 4, items: [
          { icon: 'plane', title: 'Delegation reception', text: 'Organised arrivals and advance guest briefings.' },
          { icon: 'bed', title: 'Accommodation & hospitality', text: 'With approved hotels and hospitality providers, to defined standards.' },
          { icon: 'bus', title: 'Transport & transfers', text: 'Clear movement plans with licensed transport companies.' },
          { icon: 'mosque', title: 'Cultural & scholarly visits', text: 'Landmarks, institutions and meaningful accompanying programs.' },
          { icon: 'book', title: 'Educational & enrichment programs', text: 'Scholarly meetings, lectures and awareness programs.' },
          { icon: 'clipboard', title: 'Delegation needs management', text: 'One point of contact for every need and every change.' },
          { icon: 'quality', title: 'Service quality monitoring', text: 'Written standards and daily follow-up with every provider.' },
          { icon: 'chart', title: 'Experience evaluation reports', text: 'Guest satisfaction measured, with a final report and recommendations.' },
        ] },
        { type: 'split', id: 'delegations', tone: 'ivory', eyebrow: 'International delegations', title: 'Official, academic and institutional delegations',
          paras: ['We coordinate programs for official, academic and institutional delegations visiting Saudi Arabia or travelling abroad: meeting schedules, visits, hospitality, transfers and accompanying programs.'],
          bullets: ['Visit programs designed around the delegation\'s goals', 'Meetings coordinated with host organisations', 'Authentic Arabian hospitality, delivered professionally', 'A final report for the sending organisation'], art: 'door' },
        { type: 'notice', icon: 'eye', title: 'Clear about our role', paras: ['Refadah Elite does not own hotels, vehicles or hospitality facilities. We coordinate approved, licensed service providers, and take responsibility for designing the experience, integrating every party\'s role and overseeing quality.', 'Hajj- and Umrah-related services are provided through licensed entities and providers, in line with the regulations of the Kingdom of Saudi Arabia.'] },
        { type: 'quote', text: 'We align efforts and integrate roles to create experiences worthy of the Guests of Allah.' },
        { type: 'forms', eyebrow: 'Start coordinating', title: 'Delegation management request', only: ['delegation'] },
      ],
    },

    sectors: {
      title: 'Areas of Work', description: 'Refadah Elite areas of work: serving pilgrims, language immersion, education and youth programs, international delegations, academic events, cultural experiences and international partnership management.',
      sections: [
        { type: 'pageHero', eyebrow: 'Areas of work', title: 'Eight areas. One methodology.', subtitle: 'مجالات عملنا', lead: 'The fields differ; the method stays the same — clear design, carefully chosen partners, tight coordination and measured quality.', art: 'star' },
        { type: 'cards', cols: 4, items: [
          { icon: 'mosque', title: 'Serving the Guests of Allah', text: 'Coordinating the experience and accompanying programs with licensed providers.', href: 'guests-delegations' },
          { icon: 'language', title: 'Language immersion', text: 'Learn the language, live the city — in selected destinations.', href: 'language-immersion' },
          { icon: 'university', title: 'Education programs', text: 'Academic and scholarly programs with accredited institutions.', href: 'education-youth' },
          { icon: 'users', title: 'Youth programs', text: 'Camps, exchanges, leadership and safe activities.', href: 'education-youth#youth' },
          { icon: 'plane', title: 'International delegations', text: 'Official, academic and institutional visit programs.', href: 'guests-delegations#delegations' },
          { icon: 'mic', title: 'Academic events & forums', text: 'Designing forums and managing their programs and guests.', href: 'sectors#events' },
          { icon: 'star', title: 'Cultural experiences', text: 'Experiences that open up civilisation, heritage and cities.', href: 'sectors#culture' },
          { icon: 'handshake', title: 'International partnerships', text: 'Building, managing and growing partnerships.', href: 'services#partnerships' },
        ] },
        { type: 'split', id: 'events', tone: 'ivory', eyebrow: 'Academic events & forums', title: 'Forums designed around content',
          paras: ['We design academic and educational forums starting from their purpose and content, then coordinate speakers, venues, hospitality, registration and side programs with our partners.'],
          bullets: ['Academic program and session design', 'Speaker and guest coordination', 'Registration and communications', 'Post-event reporting'], art: 'arches' },
        { type: 'split', id: 'culture', reverse: true, eyebrow: 'Cultural experiences', title: 'The city as an open book',
          paras: ['We turn a visit into a learning journey: heritage trails, meetings with cultural institutions, and encounters with Islamic arts, manuscripts and architecture — guided by qualified local experts.'], art: 'book' },
        { type: 'cta', title: 'Don\'t see your field?', text: 'We design bespoke programs around each organisation\'s needs.', actions: [{ label: 'Contact us', href: 'contact' }] },
      ],
    },

    cities: {
      title: 'International City Network', navTitle: 'City network', description: 'Interactive map of Refadah Elite target cities and cities under study: Jakarta, Bandung, Yogyakarta, Malang, Sarajevo, Istanbul, Kyrgyzstan, Kashmir, and selected cities in Europe, Africa and North America.',
      sections: [
        { type: 'pageHero', eyebrow: 'International city network', title: 'Programs rooted in cities. Reaching the world.', subtitle: 'شبكة المدن والبرامج الدولية', lead: 'We choose cities for their learning environment, accessibility, safety and cultural value — and we label each one clearly according to its actual status.', art: 'globe' },
        { type: 'map', title: 'Interactive map', intro: 'Filter by status, then select any city to see its profile and request a program there.' },
        { type: 'cards', tone: 'ivory', eyebrow: 'City status', title: 'What each status means', cols: 4, items: [
          { icon: 'target', title: 'Target city', text: 'A city where we see a strong opportunity and are working to build programs.' },
          { icon: 'eye', title: 'Under study', text: 'A city or region whose suitability and potential partners we are assessing.' },
          { icon: 'handshake', title: 'Approved partner', text: 'A city where we have an approved partner under a documented agreement.' },
          { icon: 'quality', title: 'Program delivered', text: 'A city where a documented program has actually been delivered.' },
        ] },
        { type: 'cta', title: 'Is your organisation in one of these cities?', text: 'Join our program network as an academic partner, youth partner or service provider.', actions: [{ label: 'Become a local partner', href: 'local-partner' }, { label: 'Request a program in a city', href: 'contact#immersion', style: 'light' }] },
      ],
    },

    partners: {
      title: 'Partner Network & Model', navTitle: 'Partner model', description: 'The Refadah Elite partner ecosystem: how we connect academic, youth, hospitality and local destination partners, and take responsibility for integration and quality.',
      sections: [
        { type: 'pageHero', eyebrow: 'Partners', title: 'Partnerships that work as one system', subtitle: 'شركاؤنا ونموذج الشراكة', lead: 'A program is only as strong as its parties and the clarity between them. Here is how we build that ecosystem and keep it aligned.', art: 'network' },
        { type: 'network', eyebrow: 'Partner ecosystem model', title: 'Who does what?', intro: 'Each partner has a defined role. Refadah Elite designs, coordinates, manages integration and oversees quality.',
          center: { title: 'Refadah Elite', sub: 'Integration management', roles: ['Design', 'Coordination', 'Relationship management', 'Role integration', 'Quality oversight'] },
          nodes: [
            { icon: 'university', title: 'Academic partner', roles: ['Curriculum', 'Instructors', 'Teaching', 'Assessment'] },
            { icon: 'users', title: 'Youth partner', roles: ['Participants', 'Activities', 'Supervision', 'Engagement'] },
            { icon: 'bed', title: 'Hospitality partner', roles: ['Accommodation', 'Reception', 'Guest services'] },
            { icon: 'compass', title: 'Local destination partner', roles: ['Visits', 'Experiences', 'Transport', 'City orientation'] },
          ],
          note: 'Refadah Elite orchestrates the ecosystem; it does not necessarily own every service within it.' },
        { type: 'cards', tone: 'ivory', eyebrow: 'Partner categories', title: 'Who we work with', cols: 4, items: [
          { icon: 'university', title: 'Universities & educational institutions', text: 'Academic partnerships and joint programs.' }, { icon: 'language', title: 'Language institutes & centres', text: 'Accredited language teaching and assessment.' },
          { icon: 'users', title: 'Youth organisations', text: 'Participants, activities and supervision.' }, { icon: 'mosque', title: 'Islamic centres', text: 'Faith, cultural and educational programs.' },
          { icon: 'compass', title: 'Tourism organisations', text: 'Local experiences, visits and trails.' }, { icon: 'bed', title: 'Hotels & hospitality providers', text: 'Accommodation and hospitality to defined standards.' },
          { icon: 'bus', title: 'Transport & service companies', text: 'Safe transfers and logistics.' }, { icon: 'handshake', title: 'Associations & related bodies', text: 'Collaboration on programs and initiatives.' },
        ] },
        { type: 'checks', eyebrow: 'Partner selection criteria', title: 'No partner joins without due diligence', cols: 2, items: ['Valid licensing and institutional record', 'Proven experience and reputation', 'Recognised safety and quality practices', 'Capacity and operational readiness', 'Alignment with our values and cultural guidelines', 'Commitment to evaluation and continuous improvement'] },
        { type: 'partnersLogos', tone: 'ivory', title: 'Approved partners', empty: 'Partner logos will appear here once partnerships are approved and each organisation has given documented consent to display its logo.' },
        { type: 'cta', title: 'Join our partner network', actions: ctaPartner },
      ],
    },

    'case-studies': {
      title: 'Case Studies', description: 'Documented case studies of programs delivered by Refadah Elite in language immersion, education and youth programs, and delegation experiences.',
      sections: [
        { type: 'pageHero', eyebrow: 'Case studies', title: 'Documented programs. Measured results.', subtitle: 'دراسات الحالة وقصص النجاح', lead: 'This is where we publish programs we have actually delivered — their objectives, outcomes and lessons learned.', art: 'book' },
        { type: 'cases', title: '', empty: 'We are documenting our programs to a clear standard. Case studies will be published here once verified and approved by the partner organisations involved.' },
        { type: 'cta', title: 'Let\'s write the next success story together', actions: [{ label: 'Commission a program', href: 'contact#immersion' }] },
      ],
    },

    methodology: {
      title: 'Methodology', description: 'How Refadah Elite manages programs and partnerships: eight stages from needs assessment to evaluation and improvement, with clear roles and written standards.',
      sections: [
        { type: 'pageHero', eyebrow: 'Methodology', title: 'From idea to evaluation, with a clear method', subtitle: 'منهجية العمل', lead: 'A written, institutional methodology: every stage has outputs, every task has an owner and every decision has a reference.', art: 'steps' },
        { type: 'steps', interactive: true, id: 'method', title: 'Eight stages', intro: 'Select a stage to see what we do and what it delivers.', items: methodSteps },
        { type: 'checks', tone: 'ivory', eyebrow: 'Our commitments', title: 'What this methodology guarantees', cols: 2, items: [
          { icon: 'layers', text: 'Clear roles and responsibilities across every party' }, { icon: 'handshake', text: 'Partners selected against defined, written criteria' },
          { icon: 'calendar', text: 'Advance planning and detailed schedules' }, { icon: 'alert', text: 'Risk management and emergency planning' },
          { icon: 'eye', text: 'Day-to-day operational monitoring' }, { icon: 'chart', text: 'Beneficiary satisfaction measurement' },
          { icon: 'quality', text: 'Partner performance reviews after every program' }, { icon: 'refresh', text: 'Continuous improvement and documented lessons learned' },
        ], actions: [{ label: 'Quality & safeguarding', href: 'quality', style: 'link' }] },
        { type: 'cta', title: 'Ready to start with stage one?', text: 'Tell us what you need and we will begin with a needs assessment.', actions: [{ label: 'Contact us', href: 'contact' }] },
      ],
    },

    quality: {
      title: 'Quality & Safeguarding', description: 'Refadah Elite quality commitments: partner selection, risk management, satisfaction measurement and continuous improvement, plus participant safety and safeguarding of minors in youth programs.',
      sections: [
        { type: 'pageHero', eyebrow: 'Quality & excellence', title: 'Quality is not a stage. It is how we work.', subtitle: 'الجودة والتميز', lead: 'We build quality into every stage: partner selection, planning, delivery, measurement and improvement.', art: 'shield' },
        { type: 'cards', eyebrow: 'Quality pillars', title: 'Eight commitments we hold ourselves to', cols: 4, items: [
          { icon: 'layers', title: 'Clear roles', text: 'A signed responsibility matrix with every partner.' }, { icon: 'handshake', title: 'Partner selection', text: 'Written criteria and prior due diligence.' },
          { icon: 'calendar', title: 'Advance planning', text: 'Operating plans and detailed schedules.' }, { icon: 'alert', title: 'Risk management', text: 'A risk register and response plans.' },
          { icon: 'eye', title: 'Operational monitoring', text: 'On-site coordination and daily follow-up.' }, { icon: 'chart', title: 'Satisfaction', text: 'Surveys and interviews after every program.' },
          { icon: 'quality', title: 'Partner reviews', text: 'Documented performance reviews inform every renewal.' }, { icon: 'refresh', title: 'Continuous improvement', text: 'Lessons learned built into the next program.' },
        ] },
        { type: 'split', id: 'safeguarding', tone: 'ivory', eyebrow: 'Participant safety & safeguarding', title: 'Our duty of care to every participant',
          paras: ['Youth programs, and any program involving minors, follow additional controls — planned before the program and reviewed after it:'],
          bullets: ['<strong>Risk planning:</strong> a written risk assessment for every program, activity and destination, updated when circumstances change.', '<strong>Supervision:</strong> defined supervision ratios by age and activity, with qualified, vetted supervisors.', '<strong>Consent:</strong> written consent from parents or guardians and relevant bodies, with full program disclosure.', '<strong>Emergency procedures:</strong> a 24/7 emergency plan and contacts, with clear reporting and response steps.', '<strong>Conduct & protection:</strong> a code of conduct for supervisors and partners, and safe channels to raise concerns.'],
          quote: 'Our approach to managing risk on youth and educational trips is guided by the practices set out in <span dir="ltr">ISO 31031:2024</span>. This is guidance we follow; it does not imply certification.' },
        { type: 'notice', icon: 'eye', title: 'Certifications & accreditations', text: 'Any certification or accreditation the company obtains will be listed here once formally issued. We do not claim accreditations we do not hold.' },
        { type: 'cta', title: 'Have specific quality requirements?', text: 'We align our programs with your own policies and standards.', actions: [{ label: 'Contact us', href: 'contact' }] },
      ],
    },

    partnerships: {
      title: 'Partnership Opportunities', navTitle: 'Opportunities', description: 'Partner with Refadah Elite: opportunities for universities, language institutes, Islamic centres, youth organisations, tourism companies, hotels, transport companies and local service providers.',
      sections: [
        { type: 'pageHero', eyebrow: 'Partner with us', title: 'Together, we build programs without borders', subtitle: 'فرص التعاون والشراكة', lead: 'Outstanding experiences begin with strong partnerships. We invite educational and youth institutions, local and international organisations, and service providers to build lasting collaboration with us.', actions: [{ label: 'Propose a partnership', href: 'contact#partner' }], art: 'network' },
        { type: 'cards', eyebrow: 'Who these opportunities are for', title: 'Find your place in the network', cols: 3, items: [
          { icon: 'university', title: 'Universities & educational institutions', text: 'Host immersion programs, co-design academic programs, exchange students.', href: 'contact#partner', more: 'Propose a partnership' },
          { icon: 'language', title: 'Language institutes & centres', text: 'Deliver language teaching and assessment within our programs.', href: 'contact#partner', more: 'Propose a partnership' },
          { icon: 'mosque', title: 'Islamic centres', text: 'Educational, cultural and faith programs, and hosting delegations.', href: 'contact#partner', more: 'Propose a partnership' },
          { icon: 'users', title: 'Youth organisations', text: 'Send or host participants, run joint activities and supervision.', href: 'contact#partner', more: 'Propose a partnership' },
          { icon: 'compass', title: 'Tourism companies', text: 'Design local experiences, visits and heritage trails.', href: 'contact#provider', more: 'Register as a provider' },
          { icon: 'bed', title: 'Hotels & accommodation providers', text: 'Host participants and delegations to defined standards.', href: 'contact#provider', more: 'Register as a provider' },
          { icon: 'bus', title: 'Transport companies', text: 'Safe, licensed transport and transfers.', href: 'contact#provider', more: 'Register as a provider' },
          { icon: 'pin', title: 'Local service providers', text: 'Catering, venues, logistics and guiding.', href: 'local-partner', more: 'Become a local partner' },
          { icon: 'target', title: 'Organisations seeking a program', text: 'We design and manage your international program end to end.', href: 'contact#immersion', more: 'Commission a program' },
        ] },
        { type: 'steps', tone: 'ivory', eyebrow: 'How it starts', title: 'Four simple steps', items: [
          { title: 'Submit your request', text: 'Use the right form and tell us about your organisation.' }, { title: 'Introductory meeting', text: 'We learn about your capabilities and goals and explore opportunities.' },
          { title: 'Due diligence & agreement', text: 'We review criteria and document roles in a clear agreement.' }, { title: 'First program', text: 'We start with a joint program and evaluate it together.' },
        ] },
        { type: 'forms', title: 'Submit your request', only: ['partner', 'provider', 'immersion'] },
      ],
    },

    'local-partner': {
      title: 'Become a Local Partner in Your City', navTitle: 'Become a local partner', description: 'How your educational institution, youth organisation or service company can join the Refadah Elite international program network in your city.',
      sections: [
        { type: 'pageHero', eyebrow: 'Local partnership', title: 'Become a local partner in your city', subtitle: 'كن شريكًا محليًا في مدينتك', lead: 'If your educational institution, youth organisation or service company is based in a city that hosts — or could host — our programs, you can become part of the Refadah Elite network.', actions: [{ label: 'Register your interest', href: '#request' }], art: 'arches' },
        { type: 'cards', eyebrow: 'Local partner roles', title: 'Where you can contribute', cols: 4, items: [
          { icon: 'university', title: 'Academic partner', text: 'Teaching, curriculum and assessment for participants.' },
          { icon: 'users', title: 'Youth partner', text: 'Joint activities, conversation partners and supervision.' },
          { icon: 'bed', title: 'Hospitality partner', text: 'Accommodation, reception and guest services.' },
          { icon: 'compass', title: 'Destination partner', text: 'Visits, experiences, transport and city orientation.' },
        ] },
        { type: 'checks', tone: 'ivory', eyebrow: 'What you gain', title: 'Why join the network', cols: 2, items: ['A steady flow of international programs to your city', 'Clear roles and written agreements', 'Advance planning that lets you prepare', 'One point of contact throughout each program', 'Joint evaluation that helps you improve your services', 'Opportunities to grow into other programs in the network'] },
        { type: 'checks', eyebrow: 'What we expect', title: 'Partnership requirements', cols: 2, items: ['A valid operating licence', 'Proven experience in your field', 'Commitment to the agreed safety and quality standards', 'Respect for participants\' values and cultural guidelines', 'Openness to evaluation and continuous improvement', 'A firm commitment to safeguarding, especially of minors'] },
        { type: 'steps', tone: 'ivory', title: 'Your path to joining', items: [{ title: 'Register', text: 'Using the form below.' }, { title: 'Meet & assess', text: 'An introductory call and criteria review.' }, { title: 'Agree', text: 'Roles and commitments documented.' }, { title: 'Join', text: 'Included in suitable programs.' }] },
        { type: 'forms', title: 'Register your interest', only: ['provider', 'partner'] },
      ],
    },

    contact: {
      title: 'Contact Us', description: 'Contact Refadah Elite to request a language immersion program, propose an institutional partnership, register as a service provider or arrange delegation support.',
      sections: [
        { type: 'pageHero', eyebrow: 'Contact', title: 'Let\'s start the conversation', subtitle: 'تواصل معنا', lead: 'Choose the type of request and it will go straight to the right team.', art: 'door' },
        { type: 'contactInfo', items: [
          { key: 'immersion', icon: 'language', title: 'Language immersion', text: 'Design a program for your students or organisation.' },
          { key: 'partner', icon: 'handshake', title: 'Institutional partnership', text: 'For universities, institutes, centres and associations.' },
          { key: 'provider', icon: 'bed', title: 'Service provider', text: 'For hotels, transport and tourism companies.' },
          { key: 'delegation', icon: 'mosque', title: 'Delegation support', text: 'For delegations and pilgrims.' },
        ] },
        { type: 'forms', tone: 'ivory' },
      ],
    },
  },
};
