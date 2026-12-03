// ─────────────────────────────────────────────────────────────
//  Form definitions — shared by the page builder (labels, fields)
//  and the server (validation). Add or rename fields here only.
// ─────────────────────────────────────────────────────────────
const cities = require('./cities');

const opt = (value, ar, en) => ({ value, ar, en });
const cityOptions = [
  ...cities.map(c => opt(c.id, c.ar.name, c.en.name)),
  opt('other', 'مدينة أخرى (تُذكر في التفاصيل)', 'Another city (specify in details)'),
];

const contactFields = [
  { name: 'contactName', type: 'text', required: true, max: 120, ar: 'اسم المسؤول', en: 'Contact person' },
  { name: 'email', type: 'email', required: true, max: 160, ar: 'البريد الإلكتروني', en: 'Email' },
  { name: 'phone', type: 'tel', max: 40, ar: 'رقم الجوال / واتساب', en: 'Phone / WhatsApp' },
];

module.exports = {
  immersion: {
    ar: { tab: 'برنامج انغماس لغوي', title: 'طلب برنامج انغماس لغوي', intro: 'أخبرنا عن الفئة والمدينة واللغة، وسنعود إليك بتصور أولي للبرنامج.' },
    en: { tab: 'Language immersion', title: 'Request a language immersion program', intro: 'Tell us about your group, city and language, and we will come back with an initial program outline.' },
    fields: [
      { name: 'name', type: 'text', required: true, max: 120, ar: 'الاسم', en: 'Full name' },
      { name: 'organization', type: 'text', max: 160, ar: 'المؤسسة', en: 'Organisation' },
      { name: 'email', type: 'email', required: true, max: 160, ar: 'البريد الإلكتروني', en: 'Email' },
      { name: 'phone', type: 'tel', max: 40, ar: 'رقم الجوال / واتساب', en: 'Phone / WhatsApp' },
      { name: 'country', type: 'text', required: true, max: 80, ar: 'الدولة', en: 'Country' },
      { name: 'city', type: 'select', required: true, options: cityOptions, ar: 'المدينة المطلوبة', en: 'Preferred city' },
      { name: 'language', type: 'text', required: true, max: 80, ar: 'اللغة المستهدفة', en: 'Target language' },
      { name: 'participants', type: 'number', required: true, min: 1, maxNum: 5000, ar: 'عدد المشاركين', en: 'Number of participants' },
      { name: 'ageGroup', type: 'select', required: true, ar: 'الفئة العمرية', en: 'Age group', options: [
        opt('under18', 'أقل من 18 سنة', 'Under 18'), opt('18-24', '18–24 سنة', '18–24'), opt('25plus', '25 سنة فأكثر', '25 and over'), opt('mixed', 'فئات متعددة', 'Mixed') ] },
      { name: 'duration', type: 'select', ar: 'المدة المقترحة', en: 'Proposed duration', options: [
        opt('2-4w', 'من أسبوعين إلى أربعة أسابيع', '2–4 weeks'), opt('1-3m', 'من شهر إلى ثلاثة أشهر', '1–3 months'), opt('hybrid', 'النموذج الهجين (عن بُعد + حضوري)', 'Hybrid model (remote + on-site)'), opt('tbd', 'تُحدد لاحقًا', 'To be decided') ] },
      { name: 'startDate', type: 'month', ar: 'موعد التنفيذ المتوقع', en: 'Expected start' },
      { name: 'details', type: 'textarea', max: 3000, wide: true, ar: 'تفاصيل إضافية', en: 'Additional details' },
    ],
  },
  partner: {
    ar: { tab: 'طلب شراكة', title: 'طلب شراكة مؤسسية', intro: 'للجامعات والمعاهد والمراكز الإسلامية والمؤسسات الشبابية والجهات الراغبة في التعاون.' },
    en: { tab: 'Partnership', title: 'Institutional partnership request', intro: 'For universities, institutes, Islamic centres, youth organisations and any institution exploring collaboration.' },
    fields: [
      { name: 'orgName', type: 'text', required: true, max: 160, ar: 'اسم المؤسسة', en: 'Organisation name' },
      { name: 'country', type: 'text', required: true, max: 80, ar: 'الدولة', en: 'Country' },
      { name: 'orgType', type: 'select', required: true, ar: 'نوع المؤسسة', en: 'Organisation type', options: [
        opt('university', 'جامعة أو مؤسسة تعليمية', 'University / educational institution'), opt('language', 'معهد أو مركز لغوي', 'Language institute / centre'),
        opt('islamic', 'مركز إسلامي', 'Islamic centre'), opt('youth', 'جمعية أو مؤسسة شبابية', 'Youth organisation'),
        opt('tourism', 'جهة سياحية', 'Tourism organisation'), opt('other', 'أخرى', 'Other') ] },
      { name: 'field', type: 'select', required: true, ar: 'مجال التعاون', en: 'Area of collaboration', options: [
        opt('immersion', 'برامج الانغماس اللغوي', 'Language immersion'), opt('education', 'البرامج التعليمية', 'Education programs'),
        opt('youth', 'البرامج الشبابية', 'Youth programs'), opt('guests', 'ضيوف الرحمن والوفود', 'Pilgrims & delegations'),
        opt('events', 'الفعاليات والملتقيات العلمية', 'Academic events & forums'), opt('other', 'أخرى', 'Other') ] },
      ...contactFields,
      { name: 'about', type: 'textarea', required: true, max: 3000, wide: true, ar: 'نبذة عن المؤسسة ومقترح التعاون', en: 'About your organisation and the collaboration you have in mind' },
    ],
  },
  provider: {
    ar: { tab: 'تسجيل مزود خدمة', title: 'تسجيل مزود خدمة', intro: 'للفنادق ومزودي الإقامة وشركات النقل والجهات السياحية ومزودي الخدمات المحليين.' },
    en: { tab: 'Service provider', title: 'Register as a service provider', intro: 'For hotels and accommodation providers, transport companies, tourism operators and local service providers.' },
    fields: [
      { name: 'company', type: 'text', required: true, max: 160, ar: 'اسم الشركة', en: 'Company name' },
      { name: 'city', type: 'text', required: true, max: 80, ar: 'المدينة', en: 'City' },
      { name: 'country', type: 'text', required: true, max: 80, ar: 'الدولة', en: 'Country' },
      { name: 'serviceType', type: 'select', required: true, ar: 'نوع الخدمة', en: 'Service type', options: [
        opt('accommodation', 'إقامة وضيافة', 'Accommodation & hospitality'), opt('transport', 'نقل وتنقلات', 'Transport'),
        opt('tourism', 'جولات وتجارب سياحية', 'Tours & experiences'), opt('education', 'خدمات تعليمية وتدريبية', 'Education & training'),
        opt('catering', 'إعاشة', 'Catering'), opt('venues', 'قاعات وفعاليات', 'Venues & events'), opt('other', 'أخرى', 'Other') ] },
      { name: 'coverage', type: 'text', max: 200, ar: 'نطاق التغطية', en: 'Coverage area' },
      ...contactFields,
      { name: 'about', type: 'textarea', required: true, max: 3000, wide: true, ar: 'نبذة عن الخدمات والطاقة الاستيعابية', en: 'About your services and capacity' },
    ],
  },
  delegation: {
    ar: { tab: 'إدارة وفد', title: 'طلب إدارة وفد', intro: 'لتنسيق استقبال الوفود وضيوف الرحمن وبرامجهم المصاحبة مع مزودي الخدمات.' },
    en: { tab: 'Delegation', title: 'Delegation management request', intro: 'For coordinating the reception and accompanying programs of delegations and pilgrims with service providers.' },
    fields: [
      { name: 'entity', type: 'text', required: true, max: 160, ar: 'اسم الجهة', en: 'Organisation' },
      { name: 'size', type: 'number', required: true, min: 1, maxNum: 10000, ar: 'عدد أفراد الوفد', en: 'Delegation size' },
      { name: 'arrival', type: 'date', required: true, ar: 'موعد الوصول', en: 'Arrival date' },
      { name: 'duration', type: 'text', required: true, max: 80, ar: 'مدة البرنامج', en: 'Program length' },
      { name: 'services', type: 'checkboxes', wide: true, ar: 'الخدمات المطلوبة', en: 'Services needed', options: [
        opt('reception', 'الاستقبال', 'Reception'), opt('accommodation', 'الإقامة والضيافة', 'Accommodation & hospitality'),
        opt('transport', 'النقل والتنقلات', 'Transport'), opt('visits', 'الزيارات والبرامج الثقافية', 'Visits & cultural program'),
        opt('enrichment', 'البرامج التعليمية والإثرائية', 'Educational & enrichment program'), opt('reporting', 'تقرير تقييم التجربة', 'Experience evaluation report') ] },
      ...contactFields,
      { name: 'requirements', type: 'textarea', max: 3000, wide: true, ar: 'متطلبات إضافية', en: 'Additional requirements' },
    ],
  },
  general: {
    ar: { tab: 'استفسار عام', title: 'استفسار عام', intro: 'لأي سؤال أو اقتراح، وسيتواصل معك الفريق المختص.' },
    en: { tab: 'General enquiry', title: 'General enquiry', intro: 'For any question or suggestion — the right person on our team will get back to you.' },
    fields: [
      { name: 'name', type: 'text', required: true, max: 120, ar: 'الاسم', en: 'Full name' },
      { name: 'email', type: 'email', required: true, max: 160, ar: 'البريد الإلكتروني', en: 'Email' },
      { name: 'phone', type: 'tel', max: 40, ar: 'رقم الجوال', en: 'Phone' },
      { name: 'subject', type: 'text', max: 160, ar: 'الموضوع', en: 'Subject' },
      { name: 'message', type: 'textarea', required: true, max: 3000, wide: true, ar: 'الرسالة', en: 'Message' },
    ],
  },
};
