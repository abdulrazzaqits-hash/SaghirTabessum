/**
 * Punjabi Poetry Anthology of Saghir Tabessum (صغیر تبسم)
 * ---------------------------------------------------------------------------
 * DEVELOPER / OWNER GUIDE:
 * All verses render in `dir="rtl"` using 'Jameel Noori Nastaleeq' with
 * 'Noto Nastaliq Urdu' webfont fallback and generous calligraphic line-height.
 *
 * To add additional verified Punjabi poems from PunjabFolk or published
 * editions, append a new `PoemEntry` object to `POETRY_ANTHOLOGY` below.
 */

export type PoemCategory = 'Long Nazm' | 'Ghazal & Lyric' | 'Social & Cultural Voice';

export interface PoemEntry {
  id: string;
  titleUr: string;
  titleEn: string;
  collectionUr: string;
  collectionEn: string;
  category: PoemCategory;
  year: string;
  themeEn: string;
  sourceNote: string;
  /** Array of stanzas; each stanza is an array of Punjabi lines in Shahmukhi script */
  stanzasUr: string[][];
  /** Optional Roman transliteration / English literary note for multilingual readers */
  transliterationSnippet: string;
  editorialNoteEn: string;
  editorialNoteUr: string;
  featured?: boolean;
}

export const POETRY_ANTHOLOGY: PoemEntry[] = [
  {
    id: 'urdu-bolan-waliye-kuriye',
    titleUr: 'اُردو بولن والیے کُڑیے',
    titleEn: 'Urdu Bolan Waliye Kuriye',
    collectionUr: 'اُردو بولن والیے کُڑیے (2024ء)',
    collectionEn: 'Urdu Bolan Waliye Kuriye (2024 · Syed Waris Shah Award)',
    category: 'Long Nazm',
    year: '2024',
    themeEn: 'Punjabi Heritage, Sufi Memory & Cultural Identity',
    sourceNote: 'Published in Shahmukhi & Gurmukhi · ISBN 978-627-7546-05-8',
    featured: true,
    stanzasUr: [
      [
        'اُردو بولن والیے کُڑیے، تُوں کیہ جانیں',
        'وارث شاہ دی ہیر کہانی، بُلھے شاہ دے پَیر دے گھنگرو',
        'شاہ حسین دی سُچل کافی، آدم زاد دی پہلی معافی',
        'اُردو بولن والیے کُڑیے، تُوں کیہ جانیں',
      ],
      [
        'چلدے کُھوہ دیاں وگدیاں ٹِنڈاں، کھیتاں وچ کھلوتے بنّے',
        'اَوس فجر دی، بانگ ڈِگر دی',
        'اُردو بولن والیے کُڑیے، تُوں کیہ جانیں',
      ],
      [
        'بَگی اکھ دا کالا سُرمہ، صندل بانہہ وچ نچدا کنگن',
        'نک دی نتھلی، سُر وچ وجدی پیار دی ونجھلی',
        'اُردو بولن والیے کُڑیے، تُوں کیہ جانیں',
      ],
      [
        'فجراں دے وچ رِڑکی لسّی، لسّی دے وچ تَردا مکھن',
        'شِکر دوپہرے بھخدی روٹی، امب دی پھاڑی',
        'وچ تندور دے بُھنیا بینگن، گُڑ گُڑ کردا شام دا حُقہ',
        'ویہڑے دے وچ گِڑدا نلکا، ہجر وچھوڑے کَتدا چرخا',
        'اُردو بولن والیے کُڑیے، تُوں کیہ جانیں',
      ],
    ],
    transliterationSnippet:
      'Urdu bolan waliye kuriye, tun ki jaanein / Waris Shah di Heer kahani, Bulleh Shah de pair de ghungroo / Shah Hussain di suchal kafi, Aadam-zaad di pehli maafi...',
    editorialNoteEn:
      'Saghir Tabessum’s signature long poem celebrates the sensory richness of Punjabi village life and classical Sufi mysticism—from Waris Shah’s Heer and Bulleh Shah’s anklets to dawn dew, spinning wheels, and courtyard warmth. Winner of the Pakistan Academy of Letters Syed Waris Shah Award.',
    editorialNoteUr:
      'صغیر تبسم کی یہ شہرہ آفاق طویل نظم پنجاب کی صوفی روایت، دیہاتی مناظر اور مادری زبان کی مٹھاس کا مرقع ہے۔ پاکستان اور بھارت دونوں خطوں میں یکساں مقبول اس نظم پر انہیں سید وارث شاہ قومی ادبی ایوارڈ ملا۔',
  },
  {
    id: 'sakht-saza-ton-baad',
    titleUr: 'سخت سزا توں بعد',
    titleEn: 'Sakht Saza Ton Baad',
    collectionUr: 'سخت سزا توں بعد (APNAORG)',
    collectionEn: 'Sakht Saza Ton Baad (Archived on APNAORG.COM)',
    category: 'Ghazal & Lyric',
    year: 'Selected',
    themeEn: 'Devotion, Heartbreak & Lyrical Intensity',
    sourceNote: 'APNAORG.COM Digital Archive · Selected Punjabi Verses',
    stanzasUr: [
      [
        'اُس نے تکیا، تک کے مُکھڑا پھیر لِیا',
        'جی نئیں سکیا ایڈی سخت سزا توں بعد',
      ],
      [
        'اج توں کُل حیاتی تیرے نام کُڑے',
        'اج توں سبھ کجھ توں ایں اِک خُدا توں بعد',
      ],
    ],
    transliterationSnippet:
      'Us ne takiya, tak ke mukhra pher liya / Jee nayi sakiya aidi sakht saza ton baad / Aj ton kul hayaati tere naam kure / Aj ton sabh kujh tun ein ik Khuda ton baad.',
    editorialNoteEn:
      'Exemplifying Saghir Tabessum’s lyrical concision, these couplets distill emotional vulnerability and complete devotion into effortless spoken Punjabi meter.',
    editorialNoteUr:
      'سادہ مگر گہرے جذباتی اثر سے لبریز یہ اشعار صغیر تبسم کے غزلیہ اسلوب اور پنجابی زبان پر ان کی قدرت کا عمدہ نمونہ ہیں۔',
  },
  {
    id: 'hor-mohabbat-nahin-karni',
    titleUr: 'ہور محبت نہیں کرنی',
    titleEn: 'Hor Mohabbat Nahin Karni',
    collectionUr: 'ہور محبت نہیں کرنی',
    collectionEn: 'Hor Mohabbat Nahin Karni',
    category: 'Ghazal & Lyric',
    year: 'Selected',
    themeEn: 'Longing, Resolve & Romantic Memory',
    sourceNote: 'Widely Recited Mushaira Poem · East & West Punjab Editions',
    stanzasUr: [
      [
        'پچھلے سال وی سوچیا سی کہ ہور محبت نہیں کرنی',
        'دل کسے نوں نہیں دینا، جان تلی تے نہیں دھرنی',
      ],
    ],
    transliterationSnippet:
      'Pichle saal vi sochiya si ke hor mohabbat nahin karni / Dil kise nu nahin dena, jaan tali te nahin dharni...',
    editorialNoteEn:
      'One of Saghir Tabessum’s most requested Mushaira recitations, contrasting the yearly vow to guard one’s heart against the inevitability of love. Full stanzas from the published volume or PunjabFolk can be appended directly in src/data/poetry.ts.',
    editorialNoteUr:
      'مشاعروں اور ادبی محفلوں میں بے پناہ داد پانے والی یہ مقبول نظم دل کے عہد و پیمان اور محبت کی سرشاری کے درمیان حسین کشمکش کو بیان کرتی ہے۔',
  },
  {
    id: 'saare-manzar-dhundle',
    titleUr: 'سارے منظر دُھندلے دُھندلے',
    titleEn: 'Saare Manzar Dhundle Dhundle',
    collectionUr: 'قیدی سُفنے / منتخب سماجی نظماں',
    collectionEn: 'Qaidi Sufne & Selected Social Nazms',
    category: 'Social & Cultural Voice',
    year: '2010',
    themeEn: 'Social Conscience, Anxiety & Human Empathy',
    sourceNote: 'Selected Contemporary Punjabi Nazm · PunjabFolk Ready',
    stanzasUr: [
      [
        'سارے منظر دُھندلے دُھندلے',
        'ساریاں شکلاں ڈریاں',
        'سبھ دے رنگ نیں اُڈے اُڈے',
        'سبھ دِیاں اکھاں مریاں',
      ],
    ],
    transliterationSnippet:
      'Saare manzar dhundle dhundle / Saariyan shaklan dariyan / Sabh de rang ne udde udde / Sabh diyan akhaan mariyan...',
    editorialNoteEn:
      'A stark, rhythmic social nazm reflecting the psychological weight of economic hardship and collective uncertainty—hallmarks of Saghir Tabessum’s empathetic solidarity with ordinary people.',
    editorialNoteUr:
      'عصرِ حاضر کی گھٹن، سماجی کرب اور عام انسان کے باطنی خوف کی علامتی عکاسی کرتی ہوئی ایک مؤثر جدید پنجابی نظم۔',
  },
];
