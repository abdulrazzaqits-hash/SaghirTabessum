export type ScriptMode = 'en' | 'ur';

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
  honorificEn: 'Celebrated across literary circles as the contemporary voice of Punjabi humanism',
  roleEn: 'Punjabi Poet, Literary Author & Educator',
  roleUr: 'پاکستانی پنجابی شاعر، محقق، مصنف اور استاد',
  taglineEn:
    'A defining voice of modern Punjabi poetry from Bahawalnagar—uniting classical Sufi grace with contemporary human conscience across Pakistan, India, and the global diaspora.',
  taglineUr:
    'بہاولنگر، پنجاب سے تعلق رکھنے والے عصرِ حاضر کے نامور پنجابی شاعر، محقق اور استاد—جن کا کلام صوفیانہ رچاؤ، سماجی شعور اور پنجاب کی مٹی کی خوشبو کو سرحدوں کے آر پار جوڑتا ہے۔',
  birthDate: 'April 5, 1981',
  birthDateUr: '5 اپریل 1981ء',
  placeOfBirth: 'Bahawalnagar, Punjab, Pakistan',
  placeOfBirthUr: 'بہاولنگر، پنجاب، پاکستان',
  citizenship: 'Pakistan',
  education: 'Bahauddin Zakariya University, Multan',
  educationUr: 'بہاء الدین زکریا یونیورسٹی، ملتان',
  academicRole: 'College & University Educator (Since 2006)',
  academicRoleUr: 'استاد — گورنمنٹ پوسٹ گریجویٹ کالج آف کامرس بہاولنگر (2006ء تا حال)',
  institution: 'Govt. Post Graduate College of Commerce, Bahawalnagar',
  employer: 'Government of Punjab, Pakistan',
  teachingSince: '2006',
  languagesSpoken: ['Punjabi (Shahmukhi & Gurmukhi)', 'Urdu', 'English'],
  contact: {
    email: 'saghirtabessum@gmail.com',
    phoneDisplay: '+92 300 7922071',
    phoneRaw: '+923007922071',
    whatsappUrl: 'https://wa.me/923007922071',
    addressEn: 'Madina Town, Bahawalnagar, Punjab, Pakistan',
    addressUr: 'مدینہ ٹاؤن، بہاولنگر، پنجاب، پاکستان',
  },
  portrait: {
    defaultSrc: '/assets/aistudio/_ag_h__r_Tabassum__Pakistani_Poet__2026-01-21_122001_PM__2__5c87e7bf.jpg',
    capturedAt: 'GNN News Studios',
    dateCaptured: 'January 2026',
    captionEn:
      'Official studio portrait captured during a broadcast session at GNN News Studios. Exclusive editorial frame highlighting Saghir Tabessum.',
    captionUr:
      'جی این این نیوز اسٹوڈیوز میں نشریاتی نشست کے دوران لی گئی صغیر تبسم کی خصوصی پورٹریٹ تصویر۔',
  },
  globalPresence: {
    apnaorgUrl: 'https://apnaorg.com/',
    libraries: [
      'Library of Congress, Washington, D.C.',
      'University of California, Berkeley',
      'Academy of the Punjab in North America (APNA)',
    ],
    mediaAndStages: [
      'GNN News Studios',
      'SBS Punjabi (Australia)',
      'The Islamia University of Bahawalpur',
      'Pakistan Academy of Letters',
    ],
  },
  biographyEn: [
    'Born on April 5, 1981 in Bahawalnagar, Punjab, Saghir Tabessum (صغیر تبسم) stands among the most deeply admired voices in contemporary Punjabi literature. Educated at Bahauddin Zakariya University, he has served since 2006 as a dedicated educator at the Govt. Post Graduate College of Commerce, Bahawalnagar, mentoring generations of students while shaping modern Punjabi poetic sensibilities.',
    'Writing with effortless command across both nazm and ghazal, his verse carries the unmistakable scent of Punjab’s earth—echoing the timeless mystical lineage of Waris Shah, Bulleh Shah, and Shah Hussain while speaking fiercely for ordinary people, human dignity, and unspoken sorrow. Critics across West and East Punjab have hailed his poignant lyricism, frequently noting the rare emotional intensity that bridges audiences on both sides of the border.',
    'Author of eleven published creative, autobiographical, and critical books spanning Shahmukhi editions in Pakistan and Gurmukhi editions in India—including his newest November 2026 autobiography "Rail Gaddi" (Print Media Publications, Lahore; ISBN 978-627-7546-17-5) chronicling Bahawalnagar’s 40-year history and geography, his 2026 India poetry collection "Sakht Saza Ton Baad", and his landmark 2024 Syed Waris Shah National Award–winning book "Urdu Bolan Waliye Kuriye" (ISBN 978-627-7546-05-8)—his works are held in international research collections including the Library of Congress and UC Berkeley, broadcast on platforms such as SBS Punjabi, and treasured by readers worldwide.',
  ],
  biographyUr: [
    'پانچ اپریل 1981ء کو بہاولنگر (پنجاب، پاکستان) میں پیدا ہونے والے صغیر تبسم جدید پنجابی ادب کے ممتاز شاعر، محقق، مصنف اور استاد ہیں۔ انہوں نے بہاء الدین زکریا یونیورسٹی سے اعلیٰ تعلیم حاصل کی اور 2006ء سے گورنمنٹ پوسٹ گریجویٹ کالج آف کامرس بہاولنگر میں تدریسی خدمات انجام دے رہے ہیں۔',
    'ان کی شاعری نظم اور غزل دونوں اصناف میں منفرد مقام رکھتی ہے، جس میں پنجاب کی دھرتی، دیہاتی ثقافت، صوفیانہ رچاؤ، انسانی درد اور محروم طبقے سے سچی محبت نمایاں ہے۔ پاکستان اور بھارتی پنجاب کے ادبی حلقوں میں ان کے دردمندانہ لہجے اور سحر انگیز اسلوب کو غیر معمولی پذیرائی حاصل ہے۔',
    'ان کی گیارہ تخلیقی، سوانحی و تحقیقی کتابیں پاکستان (شاہ مکھی) اور بھارت (گرمکھی) دونوں ملکوں سے شائع ہو چکی ہیں—جن میں نومبر 2026ء میں لاہور سے شائع ہونے والی خودنوشت سوانح عمری «ریل گڈی» (بہاولنگر کی چالیس سالہ تاریخ و جغرافیہ)، بھارت سے 2026ء میں شائع ہونے والا شعری مجموعہ «سخت سزا توں بعد» اور 2024ء میں «سید وارث شاہ قومی ادبی ایوارڈ» جیتنے والی کتاب «اُردو بولن والیے کُڑیے» شامل ہیں۔ ان کی کتب عالمی کتب خانوں اور ادبی فورمز میں محفوظ ہیں۔',
  ],
  awards: [
    {
      id: 'waris-shah-pal',
      titleEn: 'Syed Waris Shah National Literary Award',
      titleUr: 'سید وارث شاہ قومی ادبی ایوارڈ برائے پنجابی شاعری',
      conferredByEn: 'Pakistan Academy of Letters',
      conferredByUr: 'اکادمی ادبیاتِ پاکستان',
      year: '2024',
      workEn: 'Urdu Bolan Waliye Kuriye',
      workUr: 'اُردو بولن والیے کُڑیے',
      isbn: '978-627-7546-05-8',
      category: 'National Literary Honour · Punjabi Poetry',
      summaryEn:
        'Awarded by the Pakistan Academy of Letters in recognition of extraordinary poetic achievement for the 2024 book "Urdu Bolan Waliye Kuriye"—a cultural phenomenon celebrated across Pakistan, India, and the global Punjabi diaspora.',
      summaryUr:
        'اکادمی ادبیاتِ پاکستان کی جانب سے پنجابی شاعری کی شہرہ آفاق کتاب «اُردو بولن والیے کُڑیے» پر عطا کیا جانے والا اعلیٰ قومی ادبی اعزاز۔',
      featured: true,
    },
    {
      id: 'pilac-award',
      titleEn: 'PILAC Literary Award',
      titleUr: 'پیلاک (PILAC) ادبی اعزاز',
      conferredByEn: 'Punjab Institute of Language, Art & Culture',
      conferredByUr: 'پنجاب انسٹی ٹیوٹ آف لینگویج آرٹ اینڈ کلچر، لاہور',
      year: 'Honoured',
      category: 'Language & Cultural Heritage',
      summaryEn:
        'Recognized for enduring contributions to the preservation, vitality, and modern literary elegance of the Punjabi language.',
      summaryUr:
        'پنجابی زبان، شاعری اور ثقافتی ورثے کے فروغ میں نمایاں ادبی خدمات کے اعتراف میں اعزاز۔',
    },
    {
      id: 'masood-khaddarposh',
      titleEn: 'Masood Khaddarposh Trust Award',
      titleUr: 'مسعود کھدر پوش ٹرسٹ ادبی ایوارڈ',
      conferredByEn: 'Masood Khaddarposh Trust, Lahore',
      conferredByUr: 'مسعود کھدر پوش ٹرسٹ، لاہور',
      year: 'Honoured',
      category: 'Punjabi Literary Excellence',
      summaryEn:
        'Conferred by one of Punjab’s most respected literary trusts dedicated to mother-tongue scholarship and publishing.',
      summaryUr:
        'پنجابی ادب اور مادری زبان کی ترویج کے نامور ادارے مسعود کھدر پوش ٹرسٹ کی جانب سے ادبی اعزاز۔',
    },
    {
      id: 'baba-farid-pride',
      titleEn: 'Baba Farid Award & Pride of Punjab',
      titleUr: 'بابا فرید ادبی ایوارڈ اور پرائیڈ آف پنجاب',
      conferredByEn: 'Cross-Border Literary & Cultural Forums',
      conferredByUr: 'پاک و ہند ادبی و ثقافتی فورمز',
      year: 'Honoured',
      category: 'Cross-Border Literary Prestige',
      summaryEn:
        'Celebrated across literary assemblies in both Pakistan and East Punjab for uniting classical Sufi humanism with contemporary verse.',
      summaryUr:
        'پاکستان اور مشرقی پنجاب کے ادبی حلقوں میں کلاسیکی پنجابی روایت اور انسانی ہمدردی کے فروغ پر خصوصی پذیرائی۔',
    },
  ] as AwardRecord[],
};
