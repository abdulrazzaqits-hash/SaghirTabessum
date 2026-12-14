export type ScriptMode = 'en' | 'ur';

export interface WikipediaEntry {
  code: string;
  language: string;
  nativeLabel: string;
  titleInScript: string;
  url: string;
}

export interface AwardRecord {
  id: string;
  titleEn: string;
  titleUr: string;
  conferredByEn: string;
  conferredByUr: string;
  year: string;
  workEn?: string;
  workUr?: string;
  isbn?: string;
  category: string;
  summaryEn: string;
  summaryUr: string;
  featured?: boolean;
}

export const POET_PROFILE = {
  primaryName: 'Saghir Tabessum',
  urduName: 'صغیر تبسم',
  gurmukhiName: 'ਸਗੀਰ ਤਬੱਸੁਮ',
  hindiName: 'सगीर तबस्सुम',
  transliterationVariants: [
    'Ṣag̲h̲īr Tabassum',
    'Sagheer Tabassum',
    'Tabessum, Saghir',
    'Tabassuma, Sag̲h̲īra',
    'Tabessom, Saghir',
  ],
  roleEn: 'Punjabi Poet, Literary Author & Educator',
  roleUr: 'پاکستانی پنجابی شاعر، محقق، مصنف اور استاد',
  taglineEn:
    'A defining voice of contemporary Punjabi verse from Bahawalnagar—bridging West and East Punjab through social conscience, lyrical depth, and classical Sufi cadence.',
  taglineUr:
    'بہاولنگر، پنجاب سے تعلق رکھنے والے عصرِ حاضر کے نامور پنجابی شاعر، محقق اور استاد—جن کا کلام سماجی شعور، انسانی درد اور پنجاب کی مٹی کی خوشبو کو سرحدوں کے آر پار جوڑتا ہے۔',
  birthDate: 'April 5, 1981',
  birthDateUr: '5 اپریل 1981ء',
  placeOfBirth: 'Bahawalnagar, Punjab, Pakistan',
  placeOfBirthUr: 'بہاولنگر، پنجاب، پاکستان',
  citizenship: 'Pakistan',
  education: 'Bahauddin Zakariya University',
  educationUr: 'بہاء الدین زکریا یونیورسٹی، ملتان',
  academicRole: 'University & College Teacher (Since 2006)',
  academicRoleUr: 'استاد — گورنمنٹ پوسٹ گریجویٹ کالج آف کامرس بہاولنگر (2006ء تا حال)',
  institution: 'Govt. Post Graduate College of Commerce, Bahawalnagar',
  employer: 'Government of Punjab, Pakistan',
  teachingSince: '2006',
  languagesSpoken: ['Punjabi', 'Urdu', 'English'],
  languagesSpokenUr: ['پنجابی', 'اردو', 'انگریزی'],
  contact: {
    email: 'saghirtabessum@gmail.com',
    phoneDisplay: '+92 300 7922071',
    phoneRaw: '+923007922071',
    whatsappUrl: 'https://wa.me/923007922071',
    addressEn: 'Madina Town, Bahawalnagar, Punjab, Pakistan',
    addressUr: 'مدینہ ٹاؤن، بہاولنگر، پنجاب، پاکستان',
  },
  portrait: {
    // Local high-resolution GNN News Studios portrait uploaded by the copyright holder
    defaultSrc: '/assets/aistudio/_ag_h__r_Tabassum__Pakistani_Poet__2026-01-21_122001_PM__2__5c87e7bf.jpg',
    wikimediaFilename: 'Ṣag̲h̲īr_Tabassum_(Pakistani_Poet)_2026-01-21_122001_PM.jpg',
    wikimediaUrl:
      'https://commons.wikimedia.org/wiki/File:%E1%B9%A2ag%CC%B2h%CC%B2%C4%ABr_Tabassum_(Pakistani_Poet)_2026-01-21_122001_PM.jpg',
    resolution: '3,060 × 4,080 px (2.74 MB)',
    capturedAt: 'GNN News Studios',
    dateCaptured: 'January 21, 2026',
    captionEn:
      'Portrait session captured at GNN News Studios (cropped cleanly from studio conversation with actor Naseem Vicky to spotlight Saghir Tabessum). Original photograph uploaded to Wikimedia Commons with creator copyright attribution.',
    captionUr:
      'جی این این نیوز اسٹوڈیوز میں لی گئی اصل پورٹریٹ تصویر، جو مصنف و فوٹوگرافر کی ملکیت اور حقوقِ اشاعت کے ساتھ ویکی میڈیا کامنز پر محفوظ کی گئی ہے۔',
  },
  identifiers: {
    wikidataId: 'Q136467967',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q136467967',
    viafId: '14165107091936452337',
    viafUrl: 'https://viaf.org/viaf/14165107091936452337/',
    locId: 'n2022210321',
    locUrl: 'https://id.loc.gov/authorities/names/n2022210321.html',
    apnaorgUrl: 'https://apnaorg.com/',
    urduWikiMainUrl: 'https://ur.wikipedia.org/wiki/%D8%B5%D8%BA%DB%8C%D8%B1_%D8%AA%D8%A8%D8%B3%D9%85',
  },
  wikipediaEntries: [
    {
      code: 'ur',
      language: 'Urdu',
      nativeLabel: 'اردو ویکیپیڈیا',
      titleInScript: 'صغیر تبسم',
      url: 'https://ur.wikipedia.org/wiki/%D8%B5%D8%BA%DB%8C%D8%B1_%D8%AA%D8%A8%D8%B3%D9%85',
    },
    {
      code: 'pnb',
      language: 'Western Punjabi (Shahmukhi)',
      nativeLabel: 'شاہ مکھی پنجابی',
      titleInScript: 'صغیر تبسم',
      url: 'https://pnb.wikipedia.org/wiki/%D8%B5%D8%BA%DB%8C%D8%B1_%D8%AA%D8%A8%D8%B3%D9%85',
    },
    {
      code: 'pa',
      language: 'Punjabi (Gurmukhi)',
      nativeLabel: 'ਪੰਜਾਬੀ (ਗੁਰਮੁਖੀ)',
      titleInScript: 'ਸਗੀਰ ਤਬੱਸੁਮ',
      url: 'https://pa.wikipedia.org/wiki/%E0%A8%B8%E0%A8%97%E0%A9%80%E0%A8%B0_%E0%A8%A4%E0%A8%AC%E0%A9%B1%E0%A8%B8%E0%A9%81%E0%A8%AE',
    },
    {
      code: 'hi',
      language: 'Hindi',
      nativeLabel: 'हिन्दी विकिपीडिया',
      titleInScript: 'सगीर तबस्सुम',
      url: 'https://hi.wikipedia.org/wiki/%E0%A4%B8%E0%A4%97%E0%A5%80%E0%A4%B0_%E0%A4%A4%E0%A4%AC%E0%A4%B8%E0%A5%8D%E0%A4%B8%E0%A5%81%E0%A4%AE',
    },
    {
      code: 'fa',
      language: 'Persian (Farsi)',
      nativeLabel: 'ویکی‌پدیای فارسی',
      titleInScript: 'صغیر تبسم',
      url: 'https://fa.wikipedia.org/wiki/%D8%B5%D8%BA%DB%8C%D8%B1_%D8%AA%D8%A8%D8%B3%D9%85',
    },
  ] as WikipediaEntry[],
  biographyEn: [
    'Born in Bahawalnagar, Punjab, Pakistan, Saghir Tabessum (Ṣag̲h̲īr Tabassum) is one of contemporary Punjabi literature’s most resonant poets, literary researchers, and educators. Educated at Bahauddin Zakariya University, he has served since 2006 as a lecturer and educator at the Govt. Post Graduate College of Commerce, Bahawalnagar under the Government of Punjab.',
    'Writing primarily in Punjabi while fluent across Urdu and English, his verse fuses the lyrical compassion of classical Sufi heritage—echoing Waris Shah, Bulleh Shah, and Shah Hussain—with sharp contemporary social conscience. Literary critics across both West and East Punjab have praised his empathetic voice for the marginalized and his unvarnished devotion to the soil, language, and folkways of Punjab.',
    'Author of eleven published creative and critical volumes printed across Pakistan (in Shahmukhi) and India (in Gurmukhi), his celebrated 2024 long poem and book "Urdu Bolan Waliye Kuriye" (ISBN 978-627-7546-05-8) earned national distinction including the Syed Waris Shah Award conferred by the Pakistan Academy of Letters. His bibliographic record is formally indexed in VIAF, the Library of Congress Authorities, Wikidata, five language editions of Wikipedia, and the digital archives of APNAORG.COM.',
  ],
  biographyUr: [
    'صغیر تبسم (پیدائش: بہاولنگر، پنجاب، پاکستان) جدید پنجابی ادب کے نمایاں شاعر، محقق، مصنف اور استاد ہیں۔ انہوں نے بہاء الدین زکریا یونیورسٹی سے اعلیٰ تعلیم حاصل کی اور 2006ء سے گورنمنٹ پوسٹ گریجویٹ کالج آف کامرس بہاولنگر (حکومتِ پنجاب) میں تدریسی خدمات انجام دے رہے ہیں۔',
    'ان کی شاعری غزل اور نظم دونوں اصناف کا احاطہ کرتی ہے، جس میں پنجاب کی دھرتی، دیہاتی ثقافت، صوفیانہ رچاؤ، انسانی درد اور محروم و نادار طبقے سے گہری وابستگی نمایاں ہے۔ پاکستان اور بھارتی پنجاب کے ادبی حلقوں میں ان کے منفرد اور دردمندانہ لہجے کو غیر معمولی پذیرائی حاصل ہے۔',
    'ان کی گیارہ تخلیقی و تحقیقی کتب پاکستان (شاہ مکھی) اور بھارت (گرمکھی) دونوں ملکوں سے شائع ہو چکی ہیں۔ ان کی شہرہ آفاق طویل پنجابی نظم اور کتاب «اُردو بولن والیے کُڑیے» (2024ء) پر انہیں اکادمی ادبیاتِ پاکستان کی جانب سے قومی ادبی اعزاز «سید وارث شاہ ایوارڈ» سے نوازا گیا۔ ان کا علمی و ادبی ریکارڈ لائبریری آف کانگریس، ویاف، ویکی ڈیٹا، پانچ زبانوں کی ویکیپیڈیا اور اپنارگ (APNAORG.COM) پر محفوظ ہے۔',
  ],
  awards: [
    {
      id: 'waris-shah-pal',
      titleEn: 'Syed Waris Shah National Literary Award',
      titleUr: 'سید وارث شاہ قومی ادبی ایوارڈ برائے پنجابی شاعری',
      conferredByEn: 'Pakistan Academy of Letters',
      conferredByUr: 'اکادمی ادبیاتِ پاکستان',
      year: '2024',
      workEn: 'Urdu Bolan Waliye Kuriye (Book)',
      workUr: 'اُردو بولن والیے کُڑیے',
      isbn: '978-627-7546-05-8',
      category: 'National Award · Punjabi Poetry',
      summaryEn:
        'Conferred by the Pakistan Academy of Letters in recognition of literary excellence in Punjabi poetry for the landmark 2024 volume "Urdu Bolan Waliye Kuriye".',
      summaryUr:
        'اکادمی ادبیاتِ پاکستان کی جانب سے پنجابی شاعری کی شہرہ آفاق کتاب «اُردو بولن والیے کُڑیے» پر عطا کیا جانے والا اعلیٰ قومی ادبی اعزاز۔',
      featured: true,
    },
    {
      id: 'pilac-award',
      titleEn: 'PILAC Literary Recognition',
      titleUr: 'پنجاب انسٹی ٹیوٹ آف لینگویج آرٹ اینڈ کلچر (پیلاک) ایوارڈ',
      conferredByEn: 'Punjab Institute of Language, Art & Culture (PILAC)',
      conferredByUr: 'پنجاب انسٹی ٹیوٹ آف لینگویج آرٹ اینڈ کلچر، لاہور',
      year: 'Recognized',
      category: 'Language & Cultural Preservation',
      summaryEn:
        'Honored for sustained contributions to contemporary Punjabi verse, cultural advocacy, and literary scholarship in Punjab.',
      summaryUr:
        'پنجابی زبان، شاعری اور ثقافتی ورثے کے فروغ میں نمایاں ادبی خدمات کے اعتراف میں اعزاز۔',
    },
    {
      id: 'masood-khaddarposh',
      titleEn: 'Masood Khaddarposh Trust Literary Award',
      titleUr: 'مسعود کھدر پوش ٹرسٹ ادبی ایوارڈ',
      conferredByEn: 'Masood Khaddarposh Trust, Lahore',
      conferredByUr: 'مسعود کھدر پوش ٹرسٹ، لاہور',
      year: 'Recognized',
      category: 'Punjabi Literature',
      summaryEn:
        'Acknowledged by one of Pakistan’s foremost institutions dedicated to Punjabi literary heritage and mother-tongue publishing.',
      summaryUr:
        'پنجابی ادب اور مادری زبان کی ترویج کے نامور ادارے مسعود کھدر پوش ٹرسٹ کی جانب سے ادبی اعزاز۔',
    },
    {
      id: 'baba-farid-pride',
      titleEn: 'Baba Farid Literary Award & Pride of Punjab',
      titleUr: 'بابا فرید ادبی ایوارڈ اور پرائیڈ آف پنجاب',
      conferredByEn: 'Regional & Cross-Border Literary Forums',
      conferredByUr: 'ادبی و ثقافتی فورمز، پنجاب',
      year: 'Recognized',
      category: 'Cross-Border Literary Prestige',
      summaryEn:
        'Celebrated across literary societies in Pakistan and East Punjab for carrying forward the humanistic voice of classical Punjabi poetry.',
      summaryUr:
        'پاکستان اور مشرقی پنجاب کے ادبی حلقوں میں کلاسیکی پنجابی روایت اور انسانی ہمدردی کے فروغ پر خصوصی پذیرائی۔',
    },
  ] as AwardRecord[],
};
