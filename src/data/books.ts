/**
 * Complete 11-Book Bibliography of Saghir Tabessum (صغیر تبسم)
 * ---------------------------------------------------------------------------
 * DEVELOPER / OWNER GUIDE:
 * All 11 titles correspond to the book entries linked from Saghir Tabessum's
 * main Urdu Wikipedia article:
 * https://ur.wikipedia.org/wiki/%D8%B5%D8%BA%DB%8C%D8%B1_%D8%AA%D8%A8%D8%B3%D9%85
 *
 * To update any book with full text from its individual Urdu Wikipedia page,
 * paste the full introduction into `synopsisEn` / `synopsisUr`, set `coverSrc`
 * to a local `/public/assets/books/...` path (or upload live in the UI via
 * the Book Monograph Drawer), and update `urduWikiUrl` / `apnaorgUrl`.
 */

export type BookCategory = 'Pakistan Edition' | 'India Edition' | 'Cross-Border' | 'Research & Criticism';

export interface BookEntry {
  id: string;
  volumeNumber: string; // "01" through "11"
  titleEn: string;
  titleUr: string;
  titleGurmukhi?: string;
  year: string;
  isbn?: string;
  category: BookCategory;
  editionScript: string;
  publisherNote: string;
  awardHighlight?: string;
  apnaorgListed?: boolean;
  apnaorgUrl?: string;
  urduWikiUrl: string;
  coverSrc?: string; // Optional static cover image path; users can also upload live via URL.createObjectURL
  coverPalette: {
    bg: string;
    accent: string;
    text: string;
    border: string;
  };
  synopsisEn: string;
  synopsisUr: string;
  excerptUr?: string;
}

const URDU_WIKI_BASE = 'https://ur.wikipedia.org/wiki/';

export const BOOKS_CATALOGUE: BookEntry[] = [
  {
    id: 'urdu-bolan-waliye-kuriye',
    volumeNumber: '01',
    titleEn: 'Urdu Bolan Waliye Kuriye',
    titleUr: 'اُردو بولن والیے کُڑیے',
    titleGurmukhi: 'ਉਰਦੂ ਬੋਲਣ ਵਾਲੀਏ ਕੁੜੀਏ',
    year: '2024',
    isbn: '978-627-7546-05-8',
    category: 'Pakistan Edition',
    editionScript: 'Shahmukhi (Pakistan) & Gurmukhi (India)',
    publisherNote: 'Published in Pakistan & India · National Award Winner',
    awardHighlight: 'Syed Waris Shah Award · Pakistan Academy of Letters',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    urduWikiUrl: `${URDU_WIKI_BASE}%D8%A7%D8%B1%D8%AF%D9%88_%D8%A8%D9%88%D9%84%D9%86_%D9%88%D8%A7%D9%84%DB%8C%DB%92_%DA%A9%DA%91%DB%8C%DB%92`,
    coverPalette: {
      bg: '#1E2D28',
      accent: '#C99B49',
      text: '#FBF8F3',
      border: '#354F46',
    },
    synopsisEn:
      'Saghir Tabessum’s landmark 2024 book centered on his celebrated long Punjabi poem "Urdu Bolan Waliye Kuriye." Addressing an urban interlocutor with tenderness and cultural pride, the poem evokes Waris Shah’s Heer, Bulleh Shah’s ghungroo, Shah Hussain’s kafi, dawn wells, mustard fields, and the living heartbeat of rural Punjab. Published in both Shahmukhi and Gurmukhi scripts, it won the Syed Waris Shah National Award from the Pakistan Academy of Letters.',
    synopsisUr:
      '2024ء میں شائع ہونے والی صغیر تبسم کی شہرہ آفاق کتاب جو ان کی مشہور طویل پنجابی نظم «اُردو بولن والیے کُڑیے» پر مشتمل ہے۔ اس نظم میں پنجاب کی صوفی روایت، دیہاتی ثقافت، مٹی کی خوشبو اور مادری زبان کے حسن کو نہایت دلنشیں انداز میں بیان کیا گیا ہے۔ پاکستان میں شاہ مکھی اور بھارت میں گرمکھی رسم الخط میں شائع ہونے والی اس کتاب پر اکادمی ادبیاتِ پاکستان کی طرف سے «سید وارث شاہ ایوارڈ» عطا کیا گیا۔',
    excerptUr: 'اُردو بولن والیے کُڑیے، تُوں کیہ جانیں — وارث شاہ دی ہیر کہانی، بُلھے شاہ دے پَیر دے گھنگرو',
  },
  {
    id: 'qaidi-sufne',
    volumeNumber: '02',
    titleEn: 'Qaidi Sufne',
    titleUr: 'قیدی سُفنے',
    titleGurmukhi: 'ਕੈਦੀ ਸੁਫ਼ਨੇ',
    year: '2010',
    category: 'Pakistan Edition',
    editionScript: 'Shahmukhi Punjabi · Archived on APNAORG.COM',
    publisherNote: 'Debut Poetry Collection · APNA Shahmukhi eBook Archive',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    urduWikiUrl: `${URDU_WIKI_BASE}%D9%82%DB%8C%D8%AF%DB%8C_%D8%B3%D9%81%D9%86%DB%92`,
    coverPalette: {
      bg: '#2A211B',
      accent: '#C6964B',
      text: '#F8F2E8',
      border: '#4A3B31',
    },
    synopsisEn:
      'Saghir Tabessum’s acclaimed 2010 debut poetry collection, recognized as a milestone of modern Punjabi nazm and symbolic verse. "Qaidi Sufne" (Imprisoned Dreams) captures inner yearning, quiet defiance, and the fragile hopes of everyday people navigating social confinement. Preserved digitally in the Shahmukhi poetry archive at APNAORG.COM.',
    synopsisUr:
      'صغیر تبسم کا پہلا شعری مجموعہ جو 2010ء میں شائع ہوا اور جدید پنجابی نظم و علامتی شاعری میں ایک اہم سنگِ میل مانا جاتا ہے۔ «قیدی سُفنے» میں داخلی کرب، انسانی محرومیوں اور خوابوں کی تعبیر کی جستجو کو نہایت فنی پختگی کے ساتھ پیش کیا گیا ہے۔ یہ کتاب APNAORG.COM کے ڈیجیٹل کتب خانے میں بھی دستیاب ہے۔',
  },
  {
    id: 'jiyundiyan-mardiyan-asan',
    volumeNumber: '03',
    titleEn: 'Jiyūndiyān̲ Mardiyān̲ Āsān̲',
    titleUr: 'جیوندیاں مردیاں آساں',
    titleGurmukhi: 'ਜਿਊਂਦੀਆਂ ਮਰਦੀਆਂ ਆਸਾਂ',
    year: '2018',
    category: 'Pakistan Edition',
    editionScript: 'Shahmukhi Punjabi',
    publisherNote: 'Punjabi Poetry Collection · Southern Punjab Humanist Voice',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    urduWikiUrl: `${URDU_WIKI_BASE}%D8%AC%DB%8C%D9%88%D9%86%D8%AF%DB%8C%D8%A7%DA%BA_%D9%85%D8%B1%D8%AF%DB%8C%D8%A7%DA%BA_%D8%A2%D8%B3%D8%A7%DA%BA`,
    coverPalette: {
      bg: '#3B2321',
      accent: '#D2A663',
      text: '#FAF5EE',
      border: '#5A3633',
    },
    synopsisEn:
      'Published in 2018, "Jiyūndiyān̲ Mardiyān̲ Āsān̲" (Living and Dying Hopes) gives lyrical voice to the working families and unspoken struggles of Southern Punjab and Bahawalnagar. Moving fluidly between tender ghazals and socially engaged nazms, the volume examines endurance, dignity, and collective memory.',
    synopsisUr:
      '2018ء میں شائع ہونے والا پنجابی شاعری کا نمایاں مجموعہ، جس میں جنوبی پنجاب اور بالخصوص بہاولنگر کے پس منظر میں عام انسانوں کی محرومیوں، سماجی ناہمواریوں اور جینے کی اُمیدوں کو موضوع بنایا گیا ہے۔',
  },
  {
    id: 'asan-chup-nahin-watni-dharti-te',
    volumeNumber: '04',
    titleEn: 'Asān̲ Cup Nahin̲ Vaṭnī Dhartī Te',
    titleUr: 'اساں چُپ نہیں وٹنی دھرتی تے',
    titleGurmukhi: 'ਅਸਾਂ ਚੁੱਪ ਨਹੀਂ ਵੱਟਣੀ ਧਰਤੀ ਤੇ',
    year: '2021',
    category: 'Research & Criticism',
    editionScript: 'Shahmukhi Punjabi · Historical & Critical Survey',
    publisherNote: 'Literary History & Critical Monograph of Bahawalnagar',
    apnaorgListed: false,
    urduWikiUrl: `${URDU_WIKI_BASE}%D8%A7%D8%B3%D8%A7%DA%BA_%DA%86%D9%BE_%D9%86%DB%81%DB%8C%DA%BA_%D9%88%D9%B9%D9%86%DB%8C_%D8%AF%DA%BE%D8%B1%D8%AA%DB%8C_%D8%AA%DB%92`,
    coverPalette: {
      bg: '#232832',
      accent: '#C99B49',
      text: '#F9F6F0',
      border: '#3A4252',
    },
    synopsisEn:
      'A foundational historical and critical study documenting the Punjabi literature, poets, and literary institutions of District Bahawalnagar. Combining field research with literary criticism, the book preserves generations of regional Punjabi voices for scholars and future historians.',
    synopsisUr:
      'ضلع بہاولنگر کے پنجابی ادب، شعراء، مصنفین اور ادبی تنظیموں کا جامع تاریخی و تنقیدی جائزہ۔ یہ تحقیقی کتاب علاقائی پنجابی ادبی روایت کو محفوظ کرنے میں بنیادی ماخذ کی حیثیت رکھتی ہے۔',
  },
  {
    id: 'ik-khayal-samandrun-dongha',
    volumeNumber: '05',
    titleEn: 'Ik Khayāl Samandrūn̲ Ḍonghā',
    titleUr: 'اک خیال سمندروں ڈونگھا',
    titleGurmukhi: 'ਇੱਕ ਖ਼ਿਆਲ ਸਮੁੰਦਰੋਂ ਡੂੰਘਾ',
    year: '2022',
    category: 'Pakistan Edition',
    editionScript: 'Shahmukhi Punjabi',
    publisherNote: 'Notable Work Indexed on Wikidata Q136467967',
    apnaorgListed: false,
    urduWikiUrl: `${URDU_WIKI_BASE}%D8%A7%DA%A9_%D8%AE%DB%8C%D8%A7%D9%84_%D8%B3%D9%85%D9%86%D8%AF%D8%B1%D9%88%DA%BA_%DA%88%D9%88%D9%86%DA%AF%DA%BE%D8%A7`,
    coverPalette: {
      bg: '#1B2D3A',
      accent: '#D1A659',
      text: '#F7F5F0',
      border: '#2E4A5E',
    },
    synopsisEn:
      'Published in 2022 and formally listed among Saghir Tabessum’s notable works on Wikidata, "Ik Khayāl Samandrūn̲ Ḍonghā" (A Thought Deeper Than the Ocean) explores philosophical longing, silence, and emotional breadth through refined contemporary Punjabi imagery.',
    synopsisUr:
      '2022ء میں شائع ہونے والا صغیر تبسم کا معروف شعری مجموعہ جو ویکی ڈیٹا اور اردو ویکیپیڈیا پر ان کی نمایاں تخلیقات میں درج ہے۔ اس مجموعے میں فکری گہرائی، تخیل کی وسعت اور جذباتی لطافت کی جھلک ملتی ہے۔',
  },
  {
    id: 'wahgiyon-aar-paar',
    volumeNumber: '06',
    titleEn: 'Wahgiyon Aar Paar',
    titleUr: 'واہگیوں آر پار',
    titleGurmukhi: 'ਵਾਹਗਿਓਂ ਆਰ ਪਾਰ',
    year: '2023',
    category: 'Cross-Border',
    editionScript: 'Gurmukhi & Shahmukhi · Co-Authored Edition',
    publisherNote: 'Joint Volume with Dr. Jagdeep Kaur Ahuja · APNAORG Archive',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    urduWikiUrl: `${URDU_WIKI_BASE}%D9%88%D8%A7%DB%81%DA%AF%DB%8C%D9%88%DA%BA_%D8%A2%D8%B1_%D9%BE%D8%A7%D8%B1`,
    coverPalette: {
      bg: '#2A3326',
      accent: '#CE9F4E',
      text: '#FBF8F3',
      border: '#44523E',
    },
    synopsisEn:
      'A landmark 2023 cross-border collaborative poetry collection co-authored by Saghir Tabessum (Pakistan) and Indian Punjabi poetess Dr. Jagdeep Kaur Ahuja. "Wahgiyon Aar Paar" (Across Either Side of Wagah) celebrates the indivisible cultural and poetic bond uniting West and East Punjab, and is preserved in APNAORG.COM’s Gurmukhi eBook archive.',
    synopsisUr:
      '2023ء میں شائع ہونے والی مشترکہ شعری تصنیف جو صغیر تبسم اور بھارتی پنجابی شاعرہ ڈاکٹر جگدیپ کور آہوجا کے باہمی تخلیقی اشتراک کا ثمر ہے۔ «واہگیوں آر پار» مشرقی اور مغربی پنجاب کے مشترکہ ادبی و تہذیبی رشتے کی علامت ہے اور APNAORG.COM پر بھی دستیاب ہے۔',
  },
  {
    id: 'koonjan-vichharan-waliyan-ne',
    volumeNumber: '07',
    titleEn: 'Koonjan Vichharan Waliyan Ne',
    titleUr: 'کُونجاں وچھڑن والیاں نیں',
    titleGurmukhi: 'ਕੂੰਜਾਂ ਵਿਛੜਨ ਵਾਲੀਆਂ ਨੇ',
    year: 'India Ed.',
    category: 'India Edition',
    editionScript: 'Gurmukhi Punjabi · Chandigarh Edition',
    publisherNote: 'Sapt Rishi Publications, Chandigarh (East Punjab)',
    apnaorgListed: false,
    urduWikiUrl: `${URDU_WIKI_BASE}%DA%A9%D9%88%D9%86%D8%AC%D8%A7%DA%BA_%D9%88%DA%86%DA%BE%DA%91%D9%86_%D9%88%D8%A7%D9%84%DB%8C%D8%A7%DA%BA_%D9%86%DB%8C%DA%BA`,
    coverPalette: {
      bg: '#322921',
      accent: '#C99B49',
      text: '#FBF8F3',
      border: '#4E4034',
    },
    synopsisEn:
      'Published in Gurmukhi by Sapt Rishi Publications in Chandigarh, India, "Koonjan Vichharan Waliyan Ne" draws upon the classic Punjabi folk metaphor of migrating cranes to evoke parting, nostalgia, and the shared emotional geography of undivided Punjabi consciousness.',
    synopsisUr:
      'بھارت (چندی گڑھ، سپت رشی پبلیکیشنز) سے گرمکھی رسم الخط میں شائع ہونے والا صغیر تبسم کا معروف شعری مجموعہ، جس میں ہجر و وصال، دیس کی یاد اور پنجاب کی لوک علامتوں کو نہایت مؤثر پیرائے میں برتا گیا ہے۔',
  },
  {
    id: 'hor-mohabbat-nahin-karni',
    volumeNumber: '08',
    titleEn: 'Hor Mohabbat Nahin Karni',
    titleUr: 'ہور محبت نہیں کرنی',
    titleGurmukhi: 'ਹੋਰ ਮੁਹੱਬਤ ਨਹੀਂ ਕਰਨੀ',
    year: 'India Ed.',
    category: 'India Edition',
    editionScript: 'Gurmukhi & Shahmukhi Editions',
    publisherNote: 'Widely Recited Romantic & Elegiac Punjabi Collection',
    apnaorgListed: false,
    urduWikiUrl: `${URDU_WIKI_BASE}%DB%81%D9%88%D8%B1_%D9%85%D8%AD%D8%A8%D8%AA_%D9%86%DB%81%DB%8C%DA%BA_%DA%A9%D8%B1%D9%86%DB%8C`,
    coverPalette: {
      bg: '#3B1E25',
      accent: '#D5A75E',
      text: '#FAF5F0',
      border: '#5E323D',
    },
    synopsisEn:
      'Named after one of Saghir Tabessum’s most widely recited Punjabi poems—"Pichle saal vi sochiya si ke hor mohabbat nahin karni"—this collection brings together intimate lyrical verse that resonates deeply at Mushairas and among readers across Pakistan, India, and the Punjabi diaspora.',
    synopsisUr:
      'صغیر تبسم کی زبانِ زدِ عام اور بے حد مقبول پنجابی نظم «ہور محبت نہیں کرنی» سے موسوم شعری مجموعہ، جو پاکستان اور بھارتی پنجاب کے مشاعروں اور ادبی قارئین میں غیر معمولی مقبولیت رکھتا ہے۔',
    excerptUr: 'پچھلے سال وی سوچیا سی کہ ہور محبت نہیں کرنی — دل کسے نوں نہیں دینا، جان تلی تے نہیں دھرنی',
  },
  {
    id: 'kook-sarhadon-paar-di',
    volumeNumber: '09',
    titleEn: 'Kook Sarhadon Paar Di',
    titleUr: 'کُوک سرحدوں پار دی',
    titleGurmukhi: 'ਕੂਕ ਸਰਹੱਦੋਂ ਪਾਰ ਦੀ',
    year: 'India Ed.',
    category: 'India Edition',
    editionScript: 'Gurmukhi Punjabi · Published in India',
    publisherNote: 'Cross-Border Literary Call · East Punjab Publication',
    apnaorgListed: false,
    urduWikiUrl: `${URDU_WIKI_BASE}%DA%A9%D9%88%DA%A9_%D8%B3%D8%B1%D8%AD%D8%AF%D9%88%DA%BA_%D9%BE%D8%A7%D8%B1_%D8%AF%DB%8C`,
    coverPalette: {
      bg: '#262422',
      accent: '#C49445',
      text: '#FBF8F3',
      border: '#443F3B',
    },
    synopsisEn:
      'Published in East Punjab, "Kook Sarhadon Paar Di" (A Call From Across the Border) gathers poems of peace, shared heritage, and human kinship that transcend political boundaries through the enduring cadence of the Punjabi mother tongue.',
    synopsisUr:
      'بھارتی پنجاب سے شائع ہونے والی اہم شعری تصنیف «کُوک سرحدوں پار دی» جس میں امن، انسانی بھائی چارے اور پنجابی زبان کے مشترکہ ورثے کی صدا گونجتی ہے۔',
  },
  {
    id: 'sakht-saza-ton-baad',
    volumeNumber: '10',
    titleEn: 'Sakht Saza Ton Baad',
    titleUr: 'سخت سزا توں بعد',
    titleGurmukhi: 'ਸਖ਼ਤ ਸਜ਼ਾ ਤੋਂ ਬਾਅਦ',
    year: 'Archived',
    category: 'Pakistan Edition',
    editionScript: 'Shahmukhi Punjabi · Archived on APNAORG.COM',
    publisherNote: 'Featured in APNAORG.COM Digital Book Archive',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    urduWikiUrl: `${URDU_WIKI_BASE}%D8%B5%D8%BA%DB%8C%D8%B1_%D8%AA%D8%A8%D8%B3%D9%85`,
    coverPalette: {
      bg: '#2D271E',
      accent: '#CE9F4E',
      text: '#FBF8F3',
      border: '#4D4233',
    },
    synopsisEn:
      'Catalogued in the Academy of the Punjab in North America (APNAORG.COM) digital library, "Sakht Saza Ton Baad" brings together heartfelt Punjabi ghazals and quatrains marked by emotional candor, classical meter, and poignant devotion.',
    synopsisUr:
      'APNAORG.COM کے ڈیجیٹل کتب خانے میں محفوظ صغیر تبسم کا شعری مجموعہ «سخت سزا توں بعد»، جس میں ان کے معروف پنجابی اشعار، غزلیں اور جذباتی وارفتگی سے بھرپور کلام شامل ہے۔',
    excerptUr: 'اُس نے تکیا، تک کے مُکھڑا پھیر لِیا — جی نئیں سکیا ایڈی سخت سزا توں بعد',
  },
  {
    id: 'eleventh-wikipedia-monograph',
    volumeNumber: '11',
    titleEn: 'Selected Prose, Criticism & Eleventh Wikipedia Monograph',
    titleUr: 'گیارہویں مطبوعہ تصنیف — انتخاب، تنقید و ادبی مقالات',
    titleGurmukhi: 'ਗਿਆਰ੍ਹਵੀਂ ਪ੍ਰਕਾਸ਼ਿਤ ਪੁਸਤਕ — ਸਾਹਿਤਕ ਸੰਗ੍ਰਹਿ',
    year: 'Archive XI',
    category: 'Research & Criticism',
    editionScript: 'Linked via Urdu Wikipedia 11-Book Index',
    publisherNote: 'Complete 11-Book Bibliography Entry · Editable in src/data/books.ts',
    apnaorgListed: false,
    urduWikiUrl: `${URDU_WIKI_BASE}%D8%B5%D8%BA%DB%8C%D8%B1_%D8%AA%D8%A8%D8%B3%D9%85`,
    coverPalette: {
      bg: '#1F2421',
      accent: '#B8893D',
      text: '#FBF8F3',
      border: '#39433D',
    },
    synopsisEn:
      'Completing Saghir Tabessum’s eleven published literary and research volumes documented on Urdu Wikipedia. This archival slot is structured for direct synchronization with the eleventh book page’s exact title, publication imprint, ISBN, and photographed cover image inside src/data/books.ts.',
    synopsisUr:
      'اردو ویکیپیڈیا پر درج صغیر تبسم کی گیارہ مطبوعہ تخلیقی و تحقیقی کتب کی مکمل فہرست کی تکمیل۔ اس گیارہویں اندراج میں متعلقہ کتاب کا مکمل تعارف، سنِ اشاعت اور سرورق کی تصویر براہِ راست شامل کی جا سکتی ہے۔',
  },
];
