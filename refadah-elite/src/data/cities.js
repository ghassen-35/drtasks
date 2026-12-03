// ─────────────────────────────────────────────────────────────
//  International city network.
//  status — one of:
//    'target'      مدينة مستهدفة          Target city
//    'study'       مدينة قيد الدراسة       Under study
//    'partner'     لديها شريك معتمد        Approved partner in place
//    'delivered'   لديها برنامج منفّذ       Program delivered
//  Only move a city to 'partner' or 'delivered' once it is documented.
//  All descriptive fields are indicative and are confirmed when a program is designed.
// ─────────────────────────────────────────────────────────────
module.exports = [
  {
    id: 'jakarta', lat: -6.2, lon: 106.85, status: 'target',
    ar: { name: 'جاكرتا', country: 'إندونيسيا', language: 'الإندونيسية، والعربية لبرامج الطلاب المحليين', type: 'انغماس لغوي حضري وبرامج مؤسسية', audience: 'طلاب الجامعات والشباب والمؤسسات التعليمية', environment: 'عاصمة كبرى تضم جامعات ومراكز لغات ومراكز إسلامية متعددة', activities: 'زيارات مؤسسية، تواصل مع مراكز إسلامية، جولات ثقافية، أنشطة شبابية', stay: 'سكن طلابي، شقق فندقية، فنادق بحسب البرنامج', access: 'مطار سوكارنو-هاتا الدولي برحلات مباشرة من مدن خليجية', season: 'الموسم الجاف تقريبًا من مايو إلى سبتمبر' },
    en: { name: 'Jakarta', country: 'Indonesia', language: 'Indonesian; Arabic for local-student programs', type: 'Urban immersion and institutional programs', audience: 'University students, youth and educational institutions', environment: 'A capital city with a dense mix of universities, language centres and Islamic institutions', activities: 'Institutional visits, Islamic-centre exchanges, cultural walks, youth activities', stay: 'Student housing, serviced apartments or hotels, depending on the program', access: 'Soekarno-Hatta International Airport, with direct Gulf connections', season: 'Dry season, roughly May to September' },
  },
  {
    id: 'bandung', lat: -6.91, lon: 107.61, status: 'target',
    ar: { name: 'باندونغ', country: 'إندونيسيا', language: 'الإندونيسية، والعربية لبرامج الطلاب المحليين', type: 'انغماس لغوي في بيئة جامعية', audience: 'طلاب الجامعات والشباب', environment: 'مدينة جامعية على هضبة معتدلة المناخ تعرف بمؤسساتها التعليمية', activities: 'شراكات جامعية، أنشطة طلابية، رحلات طبيعية، ورش ثقافية', stay: 'سكن طلابي، إقامة لدى أسر مختارة وفق ضوابط البرنامج، فنادق', access: 'نحو ثلاث ساعات برًّا أو بالقطار السريع من جاكرتا', season: 'الموسم الجاف تقريبًا من مايو إلى سبتمبر، والطقس معتدل طوال العام' },
    en: { name: 'Bandung', country: 'Indonesia', language: 'Indonesian; Arabic for local-student programs', type: 'University-based immersion', audience: 'University students and youth', environment: 'A highland university city with a mild climate and a strong academic scene', activities: 'University partnerships, student activities, nature excursions, cultural workshops', stay: 'Student housing, vetted host arrangements where the program allows, hotels', access: 'About three hours from Jakarta by road, or by high-speed rail', season: 'Dry season roughly May–September; mild all year' },
  },
  {
    id: 'yogyakarta', lat: -7.8, lon: 110.36, status: 'target',
    ar: { name: 'يوجياكرتا', country: 'إندونيسيا', language: 'الإندونيسية، والعربية لبرامج الطلاب المحليين', type: 'انغماس لغوي وثقافي', audience: 'طلاب الجامعات والمدارس والشباب', environment: 'مدينة تعليمية وثقافية عريقة تضم جامعات كبرى ومعاهد إسلامية', activities: 'تعليم لغوي، زيارات للمعاهد، تجارب تراثية، خدمة مجتمعية', stay: 'سكن طلابي، دور ضيافة، فنادق', access: 'مطار يوجياكرتا الدولي، ورحلات داخلية من جاكرتا', season: 'الموسم الجاف تقريبًا من مايو إلى سبتمبر' },
    en: { name: 'Yogyakarta', country: 'Indonesia', language: 'Indonesian; Arabic for local-student programs', type: 'Language and cultural immersion', audience: 'University and school students, youth', environment: 'A historic centre of learning and culture, home to major universities and pesantren', activities: 'Language instruction, pesantren visits, heritage experiences, community service', stay: 'Student housing, guesthouses, hotels', access: 'Yogyakarta International Airport, with domestic links from Jakarta', season: 'Dry season roughly May–September' },
  },
  {
    id: 'malang', lat: -7.98, lon: 112.63, status: 'target',
    ar: { name: 'مالانغ', country: 'إندونيسيا', language: 'الإندونيسية، والعربية لبرامج الطلاب المحليين', type: 'انغماس لغوي في بيئة هادئة', audience: 'طلاب الجامعات والشباب', environment: 'مدينة جامعية هادئة معتدلة المناخ وتكاليف المعيشة فيها مناسبة', activities: 'برامج جامعية، أنشطة شبابية ورياضية، رحلات طبيعية', stay: 'سكن طلابي، شقق، فنادق', access: 'مطار مالانغ الداخلي، أو عبر مطار سورابايا الدولي', season: 'الموسم الجاف تقريبًا من مايو إلى سبتمبر' },
    en: { name: 'Malang', country: 'Indonesia', language: 'Indonesian; Arabic for local-student programs', type: 'Immersion in a calm academic setting', audience: 'University students and youth', environment: 'A relaxed university city with a cool climate and moderate living costs', activities: 'University programs, youth and sports activities, nature trips', stay: 'Student housing, apartments, hotels', access: 'Malang domestic airport, or via Surabaya International Airport', season: 'Dry season roughly May–September' },
  },
  {
    id: 'sarajevo', lat: 43.86, lon: 18.41, status: 'target',
    ar: { name: 'سراييفو', country: 'البوسنة والهرسك', language: 'البوسنية، أو العربية والإنجليزية بحسب البرنامج', type: 'انغماس لغوي وثقافي وتاريخي', audience: 'طلاب الجامعات والشباب والمراكز الإسلامية', environment: 'مدينة أوروبية ذات إرث إسلامي عريق ومؤسسات تعليمية ودينية', activities: 'زيارات تاريخية، لقاءات مع مؤسسات إسلامية، أنشطة ثقافية وطبيعية', stay: 'فنادق، شقق فندقية، سكن طلابي', access: 'مطار سراييفو الدولي برحلات من إسطنبول ومدن خليجية', season: 'الربيع والصيف والخريف المبكر' },
    en: { name: 'Sarajevo', country: 'Bosnia and Herzegovina', language: 'Bosnian, or Arabic/English depending on the program', type: 'Language, cultural and heritage immersion', audience: 'University students, youth and Islamic centres', environment: 'A European city with a deep Islamic heritage and established religious and academic institutions', activities: 'Heritage visits, meetings with Islamic institutions, cultural and outdoor activities', stay: 'Hotels, serviced apartments, student housing', access: 'Sarajevo International Airport, with links via Istanbul and the Gulf', season: 'Spring, summer and early autumn' },
  },
  {
    id: 'istanbul', lat: 41.01, lon: 28.98, status: 'target',
    ar: { name: 'إسطنبول', country: 'تركيا', language: 'التركية، أو العربية بحسب البرنامج', type: 'انغماس لغوي وبرامج حضارية', audience: 'طلاب الجامعات والشباب والوفود التعليمية', environment: 'مدينة عالمية تجمع جامعات ومعاهد لغات ومعالم حضارية إسلامية', activities: 'تعليم لغوي، جولات في المعالم التاريخية، زيارات جامعية، أنشطة ثقافية', stay: 'فنادق، شقق فندقية، سكن طلابي', access: 'مطار إسطنبول ومطار صبيحة كوكتشن برحلات واسعة', season: 'الربيع والخريف بوجه خاص' },
    en: { name: 'Istanbul', country: 'Türkiye', language: 'Turkish, or Arabic depending on the program', type: 'Language immersion and civilisation programs', audience: 'University students, youth and educational delegations', environment: 'A global city of universities, language schools and landmarks of Islamic civilisation', activities: 'Language instruction, heritage tours, university visits, cultural programs', stay: 'Hotels, serviced apartments, student housing', access: 'Istanbul Airport and Sabiha Gökçen, with extensive international links', season: 'Spring and autumn in particular' },
  },
  {
    id: 'kyrgyzstan', lat: 42.87, lon: 74.59, status: 'study', region: true,
    ar: { name: 'مدن مختارة في قيرغيزستان', country: 'قيرغيزستان', language: 'القيرغيزية والروسية، أو العربية بحسب البرنامج', type: 'انغماس لغوي وتجارب طبيعية وثقافية', audience: 'الشباب وطلاب الجامعات', environment: 'مدن جامعية في بيئة جبلية وطبيعة مفتوحة', activities: 'برامج لغوية، رحلات طبيعية، تعرف على ثقافة آسيا الوسطى', stay: 'فنادق، دور ضيافة، سكن طلابي', access: 'مطار ماناس الدولي في بيشكيك', season: 'أواخر الربيع والصيف' },
    en: { name: 'Selected cities in Kyrgyzstan', country: 'Kyrgyzstan', language: 'Kyrgyz and Russian, or Arabic depending on the program', type: 'Language immersion with nature and culture', audience: 'Youth and university students', environment: 'University cities set among mountains and open landscapes', activities: 'Language programs, nature expeditions, Central Asian culture', stay: 'Hotels, guesthouses, student housing', access: 'Manas International Airport, Bishkek', season: 'Late spring and summer' },
  },
  {
    id: 'kashmir', lat: 34.08, lon: 74.8, status: 'study', region: true,
    ar: { name: 'كشمير', country: 'منطقة كشمير', language: 'الأردية والكشميرية، أو العربية بحسب البرنامج', type: 'برامج ثقافية وتعليمية', audience: 'الشباب والمؤسسات التعليمية', environment: 'منطقة ذات طبيعة جبلية وتراث إسلامي وعلمي', activities: 'زيارات تعليمية، تجارب ثقافية، أنشطة طبيعية', stay: 'فنادق ودور ضيافة', access: 'تُدرس وفق اشتراطات السفر والأمان المعتمدة وقت التخطيط', season: 'الربيع والصيف' },
    en: { name: 'Kashmir', country: 'Kashmir region', language: 'Urdu and Kashmiri, or Arabic depending on the program', type: 'Cultural and educational programs', audience: 'Youth and educational institutions', environment: 'A mountain region with a rich Islamic and scholarly heritage', activities: 'Educational visits, cultural experiences, outdoor activities', stay: 'Hotels and guesthouses', access: 'Assessed against current travel and safety requirements at the planning stage', season: 'Spring and summer' },
  },
  {
    id: 'europe', lat: 50.5, lon: 6, status: 'study', region: true,
    ar: { name: 'مدن مختارة في أوروبا', country: 'أوروبا', language: 'بحسب المدينة والبرنامج', type: 'انغماس لغوي وبرامج تعليمية', audience: 'طلاب الجامعات والشباب', environment: 'مدن جامعية ذات بيئات تعليمية متقدمة وجاليات مسلمة', activities: 'برامج لغوية، زيارات جامعية ومؤسسية، أنشطة ثقافية', stay: 'سكن طلابي، فنادق، شقق', access: 'تختلف بحسب المدينة', season: 'تختلف بحسب المدينة' },
    en: { name: 'Selected European cities', country: 'Europe', language: 'Depends on the city and program', type: 'Language immersion and education programs', audience: 'University students and youth', environment: 'University cities with strong learning environments and established Muslim communities', activities: 'Language programs, university and institutional visits, cultural activities', stay: 'Student housing, hotels, apartments', access: 'Varies by city', season: 'Varies by city' },
  },
  {
    id: 'africa', lat: 9, lon: 15, status: 'study', region: true,
    ar: { name: 'مدن مختارة في أفريقيا', country: 'أفريقيا', language: 'بحسب المدينة والبرنامج', type: 'برامج لغوية وتعليمية وشبابية', audience: 'الشباب والمؤسسات التعليمية والمراكز الإسلامية', environment: 'مدن ذات حضور علمي وإسلامي وتنوع ثقافي', activities: 'برامج لغوية، زيارات تعليمية، أنشطة مجتمعية', stay: 'فنادق، سكن طلابي', access: 'تختلف بحسب المدينة', season: 'تختلف بحسب المدينة' },
    en: { name: 'Selected African cities', country: 'Africa', language: 'Depends on the city and program', type: 'Language, education and youth programs', audience: 'Youth, educational institutions and Islamic centres', environment: 'Cities with scholarly and Islamic traditions and great cultural diversity', activities: 'Language programs, educational visits, community activities', stay: 'Hotels, student housing', access: 'Varies by city', season: 'Varies by city' },
  },
  {
    id: 'north-america', lat: 42, lon: -88, status: 'study', region: true,
    ar: { name: 'مدن مختارة في أمريكا الشمالية', country: 'أمريكا الشمالية', language: 'الإنجليزية، أو العربية بحسب البرنامج', type: 'انغماس لغوي وبرامج جامعية', audience: 'طلاب الجامعات والشباب', environment: 'مدن جامعية ومراكز إسلامية نشطة', activities: 'برامج لغوية، زيارات جامعية، أنشطة مجتمعية وثقافية', stay: 'سكن طلابي، فنادق', access: 'تختلف بحسب المدينة', season: 'تختلف بحسب المدينة' },
    en: { name: 'Selected North American cities', country: 'North America', language: 'English, or Arabic depending on the program', type: 'Language immersion and university programs', audience: 'University students and youth', environment: 'University cities with active Islamic centres', activities: 'Language programs, campus visits, community and cultural activities', stay: 'Student housing, hotels', access: 'Varies by city', season: 'Varies by city' },
  },
];
