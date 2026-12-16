/**
 * Complete 11-Book Bibliography of Saghir Tabessum (صغیر تبسم)
 * ---------------------------------------------------------------------------
 * Each entry holds English, Shahmukhi (Urdu/Punjabi), and Gurmukhi titles,
 * publication details, curated hardcover aesthetics, and full synopses.
 */

export type BookCategory =
  | 'Pakistan Edition'
  | 'India Edition'
  | 'Cross-Border'
  | 'Research & Criticism';

export interface BookEntry {
  id: string;
  volumeNumber: string;
  titleEn: string;
  titleUr: string;
  titleGurmukhi?: string;
  year: string;
  isbn?: string;
  category: BookCategory;
  publicationOrigin: string;
  editionScript: string;
  publisherNote: string;
  awardHighlight?: string;
  featuredBadge?: string;
  apnaorgListed?: boolean;
  apnaorgUrl?: string;
  coverSrc?: string;
  coverPalette: {
    bg: string;
    spine: string;
    accent: string;
    text: string;
  };
  synopsisEn: string;
  synopsisUr: string;
  excerptUr?: string;
}

export const BOOKS_CATALOGUE: BookEntry[] = [
  {
    id: 'rail-gaddi',
    volumeNumber: '01',
    titleEn: 'Rail Gaddi',
    titleUr: 'ریل گڈی',
    titleGurmukhi: 'ਰੇਲ ਗੱਡੀ',
    year: 'Nov 2026',
    isbn: '978-627-7546-17-5',
    category: 'Pakistan Edition',
    publicationOrigin: 'Lahore, Pakistan · November 2026',
    editionScript: 'Autobiography · Shahmukhi & Gurmukhi Editions',
    publisherNote: 'Print Media Publications, Lahore · Autobiography & Bahawalnagar Chronicle',
    featuredBadge: 'Latest Autobiography · November 2026',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/wp/books/gurmukhi-poe-rail-gaddi-saghir-tabbasum/',
    coverSrc: '/assets/aistudio/Rail_Gaddi_by_Saghir_Tabessum_Nov_2026_7ced48c9.png',
    coverPalette: {
      bg: '#1E1813',
      spine: '#110D0A',
      accent: '#E2B459',
      text: '#FAF5EC',
    },
    synopsisEn:
      'Published in November 2026 by Print Media Publications (Lahore, Pakistan), "Rail Gaddi" is Saghir Tabessum’s deeply personal autobiography. Tracing the journey of his life in Bahawalnagar, the book weaves personal memoir with an evocative chronicle of Bahawalnagar’s geography and forty years of social, cultural, and urban history—preserving the living memory of the city and its railway era for generations to come.',
    synopsisUr:
      'نومبر 2026ء میں پرنٹ میڈیا پبلیکیشنز (لاہور، پاکستان) سے شائع ہونے والی صغیر تبسم کی خودنوشت سوانح عمری «ریل گڈی»۔ اس کتاب میں شاعر نے بہاولنگر میں گزرنے والی اپنی زندگی کی داستان کے ساتھ ساتھ گزشتہ چالیس برسوں پر محیط بہاولنگر کی جغرافیائی صورتحال اور تہذیبی و سماجی تاریخ کو نہایت دلنشیں انداز میں محفوظ کیا ہے۔',
  },
  {
    id: 'sakht-saza-ton-baad',
    volumeNumber: '02',
    titleEn: 'Sakht Saza Ton Baad',
    titleUr: 'سخت سزا توں بعد',
    titleGurmukhi: 'ਸਖ਼ਤ ਸਜ਼ਾ ਤੋਂ ਬਾਅਦ',
    year: '2026',
    category: 'India Edition',
    publicationOrigin: 'Published in India · 2026',
    editionScript: 'Gurmukhi Punjabi · Edited by Dr. Sandeep Singh (ਡਾ. ਸੰਦੀਪ ਸਿੰਘ)',
    publisherNote: '2026 Publication from India · Edited by Dr. Sandeep Singh · APNAORG Edition',
    featuredBadge: '2026 India Release',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/wp/books/gurmukhi-poe-sakht-saza-ton-baad-saghir-tabbasum/',
    coverSrc: '/assets/aistudio/Sakht_Saza_Tun_Baad_2643278a.jpg',
    coverPalette: {
      bg: '#0E3538',
      spine: '#071E20',
      accent: '#DFB668',
      text: '#FAF5EC',
    },
    synopsisEn:
      'Published in 2026 from India and edited in Gurmukhi by Dr. Sandeep Singh, "Sakht Saza Ton Baad" is Saghir Tabessum’s acclaimed 2026 Punjabi poetry collection. Marked by aching emotional clarity, classical lyrical balance, and luminous candor, the book captures devotion, parting, and inner resilience—and is digitally archived in Gurmukhi on APNAORG.COM.',
    synopsisUr:
      '2026ء میں بھارت سے شائع ہونے والا صغیر تبسم کا مقبول پنجابی شعری مجموعہ «سخت سزا توں بعد» (گرمکھی مرتب: ڈاکٹر سندیپ سنگھ)۔ گہرے جذباتی تاثر، کلاسیکی رچاؤ اور دل کو چھو لینے والے اشعار پر مشتمل یہ کتاب مشرقی اور مغربی پنجاب کے قارئین میں بے حد مقبول ہو رہی ہے اور APNAORG.COM پر بھی دستیاب ہے۔',
    excerptUr: 'اُس نے تکیا، تک کے مُکھڑا پھیر لِیا — جی نئیں سکیا ایڈی سخت سزا توں بعد',
  },
  {
    id: 'urdu-bolan-waliye-kuriye',
    volumeNumber: '03',
    titleEn: 'Urdu Bolan Waliye Kuriye',
    titleUr: 'اُردو بولن والیے کُڑیے',
    titleGurmukhi: 'ਉਰਦੂ ਬੋਲਣ ਵਾਲੀਏ ਕੁੜੀਏ',
    year: '2024',
    isbn: '978-627-7546-05-8',
    category: 'Cross-Border',
    publicationOrigin: 'Pakistan & India · 2024',
    editionScript: 'Shahmukhi (Pakistan) & Gurmukhi (Adab Prakashan, India)',
    publisherNote: 'National Award Winner · Published in Pakistan & India',
    awardHighlight: 'Syed Waris Shah National Award · Pakistan Academy of Letters',
    featuredBadge: 'Syed Waris Shah Award Winner',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    coverPalette: {
      bg: '#142620',
      spine: '#0B1713',
      accent: '#D9B166',
      text: '#FAF6EE',
    },
    synopsisEn:
      'Saghir Tabessum’s iconic 2024 masterpiece built around his celebrated long Punjabi poem "Urdu Bolan Waliye Kuriye." Addressing an urban listener with tenderness and unmistakable cultural pride, the work invokes Waris Shah’s Heer, Bulleh Shah’s anklets, Shah Hussain’s kafi, and the living fragrance of Punjab’s fields and courtyards. Released in both Pakistan and India (Adab Prakashan) and honoured with the Syed Waris Shah National Literary Award.',
    synopsisUr:
      '2024ء میں شائع ہونے والی صغیر تبسم کی شہرہ آفاق کتاب جو ان کی مشہور طویل پنجابی نظم «اُردو بولن والیے کُڑیے» پر مشتمل ہے۔ پاکستان اور بھارت دونوں خطوں میں شائع ہونے والی اس کتاب پر اکادمی ادبیاتِ پاکستان کی طرف سے «سید وارث شاہ قومی ادبی ایوارڈ» عطا کیا گیا۔',
    excerptUr: 'اُردو بولن والیے کُڑیے، تُوں کیہ جانیں — وارث شاہ دی ہیر کہانی، بُلھے شاہ دے پَیر دے گھنگرو',
  },
  {
    id: 'wahgiyon-aar-paar',
    volumeNumber: '04',
    titleEn: 'Wahgiyon Aar Paar',
    titleUr: 'واہگیوں آر پار',
    titleGurmukhi: 'ਵਾਹਗਿਓਂ ਆਰ ਪਾਰ',
    year: '2023',
    category: 'Cross-Border',
    publicationOrigin: 'Mohali / Chandigarh, India · 2023',
    editionScript: 'Gurmukhi & Shahmukhi · Co-Authored Volume',
    publisherNote: 'Unistar Books, Mohali · Co-Authored with Dr. Jagdeep Kaur Ahuja',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    coverPalette: {
      bg: '#1F2A22',
      spine: '#121914',
      accent: '#D4A857',
      text: '#FAF6EE',
    },
    synopsisEn:
      'A landmark 2023 cross-border anthology co-authored by Saghir Tabessum and Indian Punjabi poetess Dr. Jagdeep Kaur Ahuja, published by Unistar Books (Mohali/Chandigarh). "Wahgiyon Aar Paar" stands as a lyrical bridge of shared memory, peace, and mother-tongue unity across Wagah.',
    synopsisUr:
      '2023ء میں یونی اسٹار بکس (موہالی/چندی گڑھ، بھارت) سے شائع ہونے والی مشترکہ شعری تصنیف جو صغیر تبسم اور بھارتی شاعرہ ڈاکٹر جگدیپ کور آہوجا کے تخلیقی اشتراک کا خوبصورت مظہر ہے۔',
  },
  {
    id: 'ik-khayal-samandrun-dongha',
    volumeNumber: '05',
    titleEn: 'Ik Khayāl Samandrūn̲ Ḍonghā',
    titleUr: 'اک خیال سمندروں ڈونگھا',
    titleGurmukhi: 'ਇੱਕ ਖ਼ਿਆਲ ਸਮੁੰਦਰੋਂ ਡੂੰਘਾ',
    year: '2022',
    category: 'Pakistan Edition',
    publicationOrigin: 'Pakistan · 2022',
    editionScript: 'Shahmukhi Punjabi',
    publisherNote: 'Contemporary Punjabi Poetry Collection',
    apnaorgListed: false,
    coverPalette: {
      bg: '#142230',
      spine: '#0B141D',
      accent: '#D8B165',
      text: '#F7F4ED',
    },
    synopsisEn:
      'Published in 2022, "Ik Khayāl Samandrūn̲ Ḍonghā" (A Thought Deeper Than the Ocean) plumbs philosophical stillness, spiritual longing, and intimate human reflection through richly textured modern Punjabi verse.',
    synopsisUr:
      '2022ء میں شائع ہونے والا صغیر تبسم کا معروف شعری مجموعہ، جس میں فکری گہرائی، تخیل کی وسعت اور عصری حسیت کی حسین جھلک ملتی ہے۔',
  },
  {
    id: 'asan-chup-nahin-watni-dharti-te',
    volumeNumber: '06',
    titleEn: 'Asān̲ Cup Nahin̲ Vaṭnī Dhartī Te',
    titleUr: 'اساں چُپ نہیں وٹنی دھرتی تے',
    titleGurmukhi: 'ਅਸਾਂ ਚੁੱਪ ਨਹੀਂ ਵੱਟਣੀ ਧਰਤੀ ਤੇ',
    year: '2021',
    category: 'Research & Criticism',
    publicationOrigin: 'Pakistan · 2021',
    editionScript: 'Shahmukhi Punjabi · Historical & Critical Study',
    publisherNote: 'Literary History & Critical Survey of District Bahawalnagar',
    apnaorgListed: false,
    coverPalette: {
      bg: '#232329',
      spine: '#151519',
      accent: '#CFA355',
      text: '#FAF6EE',
    },
    synopsisEn:
      'An authoritative historical and critical monograph charting the Punjabi poets, writers, and literary circles of District Bahawalnagar—preserving decades of regional literary heritage for scholars and readers alike.',
    synopsisUr:
      'ضلع بہاولنگر کے پنجابی ادب، شعراء اور ادبی تنظیموں کا جامع تاریخی و تنقیدی جائزہ، جو علاقائی پنجابی ادبی ورثے کو محفوظ کرنے کا بنیادی ماخذ ہے۔',
  },
  {
    id: 'jiyundiyan-mardiyan-asan',
    volumeNumber: '07',
    titleEn: 'Jiyūndiyān̲ Mardiyān̲ Āsān̲',
    titleUr: 'جیوندیاں مردیاں آساں',
    titleGurmukhi: 'ਜਿਊਂਦੀਆਂ ਮਰਦੀਆਂ ਆਸਾਂ',
    year: '2018',
    category: 'Pakistan Edition',
    publicationOrigin: 'Pakistan · 2018',
    editionScript: 'Shahmukhi Punjabi',
    publisherNote: 'Punjabi Poetry Collection · Southern Punjab Voices',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    coverPalette: {
      bg: '#341F1C',
      spine: '#201210',
      accent: '#D8AD60',
      text: '#FAF5EE',
    },
    synopsisEn:
      'Published in 2018, "Jiyūndiyān̲ Mardiyān̲ Āsān̲" (Living and Dying Hopes) gives lyrical voice to the resilience, quiet dignity, and everyday struggles of working families across Southern Punjab and Bahawalnagar.',
    synopsisUr:
      '2018ء میں شائع ہونے والا پنجابی شاعری کا نمایاں مجموعہ، جس میں جنوبی پنجاب اور بہاولنگر کے عام انسانوں کی محرومیوں، سماجی ناہمواریوں اور جینے کی اُمیدوں کو موضوع بنایا گیا ہے۔',
  },
  {
    id: 'qaidi-sufne',
    volumeNumber: '08',
    titleEn: 'Qaidi Sufne',
    titleUr: 'قیدی سُفنے',
    titleGurmukhi: 'ਕੈਦੀ ਸੁਫ਼ਨੇ',
    year: '2010',
    category: 'Pakistan Edition',
    publicationOrigin: 'Pakistan · 2010',
    editionScript: 'Shahmukhi Punjabi · International Library Holdings',
    publisherNote: 'Debut Collection · Held at Library of Congress & UC Berkeley',
    apnaorgListed: true,
    apnaorgUrl: 'https://apnaorg.com/',
    coverPalette: {
      bg: '#261E18',
      spine: '#16110E',
      accent: '#D4A95B',
      text: '#F9F3E9',
    },
    synopsisEn:
      'Saghir Tabessum’s landmark 2010 debut collection, celebrated as a defining volume of modern symbolic Punjabi nazm. Preserved in the Library of Congress and University of California, Berkeley, and discussed internationally on SBS Punjabi.',
    synopsisUr:
      '2010ء میں شائع ہونے والا صغیر تبسم کا پہلا شعری مجموعہ جو جدید پنجابی نظم میں ایک اہم سنگِ میل مانا جاتا ہے۔ یہ کتاب لائبریری آف کانگریس، یونیورسٹی آف کیلیفورنیا برکلے اور APNAORG.COM میں محفوظ ہے۔',
  },
  {
    id: 'koonjan-vichharan-waliyan-ne',
    volumeNumber: '09',
    titleEn: 'Koonjan Vichharan Waliyan Ne',
    titleUr: 'کُونجاں وچھڑن والیاں نیں',
    titleGurmukhi: 'ਕੂੰਜਾਂ ਵਿਛੜਨ ਵਾਲੀਆਂ ਨੇ',
    year: 'India Ed.',
    category: 'India Edition',
    publicationOrigin: 'Chandigarh, India',
    editionScript: 'Gurmukhi Punjabi · Saptrishi Publications',
    publisherNote: 'Published by Saptrishi Publications, Chandigarh (India)',
    apnaorgListed: false,
    coverPalette: {
      bg: '#2D241C',
      spine: '#1B1510',
      accent: '#D5A95A',
      text: '#FAF6EE',
    },
    synopsisEn:
      'Published in Gurmukhi by Saptrishi Publications in Chandigarh, India, "Koonjan Vichharan Waliyan Ne" draws upon the beloved Punjabi folk emblem of migrating cranes to illuminate separation, homeland, and cultural memory.',
    synopsisUr:
      'سپت رشی پبلیکیشنز چندی گڑھ (بھارت) سے گرمکھی رسم الخط میں شائع ہونے والا معروف شعری مجموعہ، جس میں ہجر، دیس کی یاد اور پنجاب کی لوک علامتوں کو نہایت خوبصورتی سے برتا گیا ہے۔',
  },
  {
    id: 'hor-mohabbat-nahin-karni',
    volumeNumber: '10',
    titleEn: 'Hor Mohabbat Nahin Karni',
    titleUr: 'ہور محبت نہیں کرنی',
    titleGurmukhi: 'ਹੋਰ ਮੁਹੱਬਤ ਨਹੀਂ ਕਰਨੀ',
    year: 'India Ed.',
    category: 'India Edition',
    publicationOrigin: 'India · Gurmukhi Edition',
    editionScript: 'Gurmukhi & Shahmukhi Editions',
    publisherNote: 'Celebrated Romantic & Mushaira Poetry Collection',
    apnaorgListed: false,
    coverPalette: {
      bg: '#361A22',
      spine: '#210F14',
      accent: '#DFB56A',
      text: '#FAF5EE',
    },
    synopsisEn:
      'Named after his immensely popular Mushaira poem "Pichle saal vi sochiya si ke hor mohabbat nahin karni," this collection brings together deeply resonant romantic and elegiac Punjabi verse admired across Pakistan, India, and overseas gatherings.',
    synopsisUr:
      'صغیر تبسم کی زبانِ زدِ عام اور بے حد مقبول پنجابی نظم «ہور محبت نہیں کرنی» سے موسوم شعری مجموعہ، جو پاکستان اور بھارتی پنجاب کے مشاعروں اور ادبی قارئین میں غیر معمولی مقبولیت رکھتا ہے۔',
    excerptUr: 'پچھلے سال وی سوچیا سی کہ ہور محبت نہیں کرنی — دل کسے نوں نہیں دینا، جان تلی تے نہیں دھرنی',
  },
  {
    id: 'kook-sarhadon-paar-di',
    volumeNumber: '11',
    titleEn: 'Kook Sarhadon Paar Di',
    titleUr: 'کُوک سرحدوں پار دی',
    titleGurmukhi: 'ਕੂਕ ਸਰਹੱਦੋਂ ਪਾਰ ਦੀ',
    year: 'India Ed.',
    category: 'India Edition',
    publicationOrigin: 'Chandigarh, India',
    editionScript: 'Gurmukhi Punjabi · Saptrishi Publications',
    publisherNote: 'Published by Saptrishi Publications, Chandigarh (India)',
    apnaorgListed: false,
    coverPalette: {
      bg: '#1F1D1B',
      spine: '#12100F',
      accent: '#CFA353',
      text: '#FAF6EE',
    },
    synopsisEn:
      'Published in Chandigarh by Saptrishi Publications, "Kook Sarhadon Paar Di" (A Call From Across the Border) gathers poems of peace, shared heritage, and enduring kinship between East and West Punjab.',
    synopsisUr:
      'سپت رشی پبلیکیشنز چندی گڑھ (بھارت) سے شائع ہونے والی اہم شعری تصنیف «کُوک سرحدوں پار دی»، جس میں امن، انسانی بھائی چارے اور پنجابی زبان کے مشترکہ ورثے کی صدا گونجتی ہے۔',
  },
];
