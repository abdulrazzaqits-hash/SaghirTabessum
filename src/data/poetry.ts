/**
 * Punjabi Poetry Anthology of Saghir Tabessum (صغیر تبسم)
 * All verses render right-to-left in Jameel Noori Nastaleeq with Noto Nastaliq Urdu fallback.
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
  stanzasUr: string[][];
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
    collectionEn: 'Urdu Bolan Waliye Kuriye · 2024 National Award',
    category: 'Long Nazm',
    year: '2024',
    themeEn: 'Punjabi Heritage, Sufi Memory & Cultural Identity',
    sourceNote: 'Published in Pakistan & India · ISBN 978-627-7546-05-8',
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
      'Saghir Tabessum’s landmark long poem celebrates the sensory soul of Punjab and its classical Sufi lineage—from Waris Shah’s Heer and Bulleh Shah’s anklets to dawn dew, spinning wheels, and courtyard hospitality. Honoured with the Syed Waris Shah National Award by the Pakistan Academy of Letters.',
    editorialNoteUr:
      'صغیر تبسم کی یہ شہرہ آفاق طویل نظم پنجاب کی صوفی روایت، دیہاتی مناظر اور مادری زبان کی مٹھاس کا مرقع ہے۔ پاکستان اور بھارت دونوں خطوں میں یکساں مقبول اس نظم پر انہیں سید وارث شاہ قومی ادبی ایوارڈ ملا۔',
  },
  {
    id: 'sakht-saza-ton-baad',
    titleUr: 'سخت سزا توں بعد',
    titleEn: 'Sakht Saza Ton Baad',
    collectionUr: 'سخت سزا توں بعد (بھارت، 2026ء)',
    collectionEn: 'Sakht Saza Ton Baad · Published in India, 2026',
    category: 'Ghazal & Lyric',
    year: '2026',
    themeEn: 'Devotion, Heartbreak & Lyrical Intensity',
    sourceNote: '2026 India Edition · Selected Punjabi Verses',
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
      'Title verses from Saghir Tabessum’s newest 2026 collection published in India—distilling emotional vulnerability and complete devotion into effortless spoken Punjabi cadence.',
    editorialNoteUr:
      '2026ء میں بھارت سے شائع ہونے والے مجموعے «سخت سزا توں بعد» کے یہ مقبول اشعار سادگی، گہرے جذباتی اثر اور پنجابی زبان پر شاعر کی قدرت کا عمدہ نمونہ ہیں۔',
  },
  {
    id: 'hor-mohabbat-nahin-karni',
    titleUr: 'ہور محبت نہیں کرنی',
    titleEn: 'Hor Mohabbat Nahin Karni',
    collectionUr: 'ہور محبت نہیں کرنی',
    collectionEn: 'Hor Mohabbat Nahin Karni',
    category: 'Ghazal & Lyric',
    year: 'Mushaira Classic',
    themeEn: 'Longing, Resolve & Romantic Memory',
    sourceNote: 'Acclaimed Mushaira Recitation · East & West Punjab Editions',
    stanzasUr: [
      [
        'پچھلے سال وی سوچیا سی کہ ہور محبت نہیں کرنی',
        'دل کسے نوں نہیں دینا، جان تلی تے نہیں دھرنی',
      ],
    ],
    transliterationSnippet:
      'Pichle saal vi sochiya si ke hor mohabbat nahin karni / Dil kise nu nahin dena, jaan tali te nahin dharni...',
    editorialNoteEn:
      'One of Saghir Tabessum’s most requested Mushaira recitations across Lahore, Bahawalnagar, Chandigarh, and overseas gatherings—capturing the timeless duel between quiet resolve and the gravity of love.',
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
    sourceNote: 'Contemporary Punjabi Nazm · Collected Editions',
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
      'A stark, rhythmic social nazm capturing the silent weight of hardship and collective yearning—hallmarks of Saghir Tabessum’s empathetic solidarity with ordinary people.',
    editorialNoteUr:
      'عصرِ حاضر کی گھٹن، سماجی کرب اور عام انسان کے باطنی احساس کی علامتی عکاسی کرتی ہوئی ایک مؤثر جدید پنجابی نظم۔',
  },
];
