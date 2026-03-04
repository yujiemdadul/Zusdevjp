import { Type } from "@google/genai";

export interface Character {
  char: string;
  romaji: string;
  bangla: string;
  similar: string;
  trick: string;
}

export interface Word {
  jp: string;
  romaji: string;
  banglaSound: string;
  meaning: string;
  example: string;
}

export interface GrammarLesson {
  title: string;
  explanation: string;
  examples: { jp: string; romaji: string; bangla: string }[];
}

export const HIRAGANA_DATA: Character[] = [
  { char: 'あ', romaji: 'a', bangla: 'আ', similar: 'ও', trick: 'ভাবো এটা বাংলা "ও" কিন্তু একটু কাত হয়ে আছে।' },
  { char: 'い', romaji: 'i', bangla: 'ই', similar: 'দুইটি কাঠি', trick: 'দুইটি ছোট কাঠি পাশাপাশি দাঁড়িয়ে আছে।' },
  { char: 'う', romaji: 'u', bangla: 'উ', similar: '৩ এর মতো', trick: 'মাথা নিচু করে থাকা একটি ৩ এর মতো দেখতে।' },
  { char: 'え', romaji: 'e', bangla: 'এ', similar: 'ঋ এর মতো', trick: 'বাংলা "ঋ" এর মতো কিন্তু অনেক সহজ।' },
  { char: 'お', romaji: 'o', bangla: 'ও', similar: 'আ এর সাথে একটি ফুটকি', trick: 'আ এর মতো কিন্তু উপরে একটি ছোট দাগ আছে।' },
  { char: 'か', romaji: 'ka', bangla: 'কা', similar: 'ক', trick: 'একটু বাঁকা "ক" এর মতো।' },
  { char: 'き', romaji: 'ki', bangla: 'কি', similar: 'চাবি', trick: 'দেখতে অনেকটা চাবির (Key) মতো।' },
  { char: 'く', romaji: 'ku', bangla: 'কু', similar: 'পাখির ঠোঁট', trick: 'পাখির খোলা ঠোঁটের মতো।' },
  { char: 'け', romaji: 'ke', bangla: 'কে', similar: 'তলোয়ার', trick: 'একটি তলোয়ার আর একটি ঢাল।' },
  { char: 'こ', romaji: 'ko', bangla: 'কো', similar: 'দুইটি দাগ', trick: 'দুইটি সমান্তরাল দাগ।' },
  { char: 'さ', romaji: 'sa', bangla: 'সা', similar: 'কি এর উল্টো', trick: 'কি এর মতো কিন্তু নিচে একটি দাগ কম।' },
  { char: 'し', romaji: 'shi', bangla: 'শি', similar: 'বড়শি', trick: 'মাছ ধরার বড়শির মতো।' },
  { char: 'す', romaji: 'su', bangla: 'সু', similar: 'ফাঁস', trick: 'একটি লাঠির মাঝখানে গোল ফাঁস।' },
  { char: 'せ', romaji: 'se', bangla: 'সে', similar: 'সোফা', trick: 'বসার সোফার মতো দেখতে।' },
  { char: 'そ', romaji: 'so', bangla: 'সো', similar: 'Z এর মতো', trick: 'একটি Z আর নিচে একটি C।' },
  { char: 'た', romaji: 'ta', bangla: 'তা', similar: 'ত', trick: 'দেখতে অনেকটা "ত" এর মতো।' },
  { char: 'ち', romaji: 'chi', bangla: 'চি', similar: '৫ এর মতো', trick: '৫ এর মতো কিন্তু উল্টো।' },
  { char: 'つ', romaji: 'tsu', bangla: 'ৎসু', similar: 'ঢেউ', trick: 'সমুদ্রের ঢেউয়ের মতো।' },
  { char: 'て', romaji: 'te', bangla: 'তে', similar: 'ট', trick: 'বাংলা "ট" এর মতো দেখতে।' },
  { char: 'と', romaji: 'to', bangla: 'তো', similar: 'পায়ের আঙুল', trick: 'পায়ের আঙুলে একটি কাঁটা ফুটেছে।' },
  { char: 'な', romaji: 'na', bangla: 'না', similar: 'ক্রুশ', trick: 'একটি ক্রুশ আর পাশে একটি ছোট দাগ।' },
  { char: 'に', romaji: 'ni', bangla: 'নি', similar: 'নিডেল', trick: 'একটি সুঁই আর পাশে দুইটি দাগ।' },
  { char: 'ぬ', romaji: 'nu', bangla: 'নু', similar: 'নুডলস', trick: 'পেঁচানো নুডলসের মতো।' },
  { char: 'ね', romaji: 'ne', bangla: 'নে', similar: 'বিড়াল', trick: 'বিড়ালের লেজের মতো পেঁচানো।' },
  { char: 'の', romaji: 'no', bangla: 'নো', similar: 'না বোধক চিহ্ন', trick: 'একটি গোল দাগ যা দিয়ে মানা করা হচ্ছে।' },
  { char: 'は', romaji: 'ha', bangla: 'হা', similar: 'হাসি', trick: 'একটি লাঠি আর পাশে একটি হাসি মুখ।' },
  { char: 'ひ', romaji: 'hi', bangla: 'হি', similar: 'হাসি', trick: 'একটি বড় হাসি মুখ।' },
  { char: 'ふ', romaji: 'fu', bangla: 'ফু', similar: 'নাক', trick: 'একটি মানুষের নাকের মতো।' },
  { char: 'へ', romaji: 'he', bangla: 'হে', similar: 'পাহাড়', trick: 'একটি ছোট পাহাড়ের চূড়া।' },
  { char: 'ほ', romaji: 'ho', bangla: 'হো', similar: 'টুপি', trick: 'মাথায় টুপি পরা একটি মানুষের মতো।' },
  { char: 'ま', romaji: 'ma', bangla: 'মা', similar: 'মাস্তুল', trick: 'নৌকার মাস্তুলের মতো।' },
  { char: 'み', romaji: 'mi', bangla: 'মি', similar: '২১ এর মতো', trick: 'দেখতে অনেকটা ২১ এর মতো।' },
  { char: 'む', romaji: 'mu', bangla: 'মু', similar: 'গরু', trick: 'গরুর মুখের মতো (Moo)।' },
  { char: 'め', romaji: 'me', bangla: 'মে', similar: 'চোখ', trick: 'একটি চোখের মতো (Me - Eye)।' },
  { char: 'も', romaji: 'mo', bangla: 'মো', similar: 'বড়শি', trick: 'মাছ ধরার বড়শিতে দুইটি দাগ।' },
  { char: 'や', romaji: 'ya', bangla: 'ইয়া', similar: 'ইয়াক', trick: 'ইয়াক প্রাণীর শিংয়ের মতো।' },
  { char: 'ゆ', romaji: 'yu', bangla: 'ইউ', similar: 'মাছ', trick: 'একটি মাছ সাঁতার কাটছে।' },
  { char: 'よ', romaji: 'yo', bangla: 'ইয়ো', similar: 'ইয়ো-ইয়ো', trick: 'খেলার ইয়ো-ইয়ো এর মতো।' },
  { char: 'ら', romaji: 'ra', bangla: 'রা', similar: 'খরগোশ', trick: 'একটি খরগোশের কানের মতো।' },
  { char: 'り', romaji: 'ri', bangla: 'রি', similar: 'রিবন', trick: 'দুইটি রিবন ঝুলে আছে।' },
  { char: 'る', romaji: 'ru', bangla: 'রু', similar: '৩ এর মতো', trick: '৩ এর মতো কিন্তু নিচে গোল।' },
  { char: 'れ', romaji: 're', bangla: 'রে', similar: 'বিশ্রাম', trick: 'একজন মানুষ হেলান দিয়ে বিশ্রাম নিচ্ছে।' },
  { char: 'ろ', romaji: 'ro', bangla: 'রো', similar: '৩ এর মতো', trick: '৩ এর মতো কিন্তু নিচে গোল নেই।' },
  { char: 'わ', romaji: 'wa', bangla: 'ওয়া', similar: 'ওয়াস্প', trick: 'একটি বোলতা বা মৌমাছির মতো।' },
  { char: 'を', romaji: 'wo', bangla: 'ও', similar: 'মানুষ', trick: 'একজন মানুষ দৌড়াচ্ছে।' },
  { char: 'ん', romaji: 'n', bangla: 'ন', similar: 'n এর মতো', trick: 'ইংরেজি ছোট হাতের n এর মতো।' },
];

export const KATAKANA_DATA: Character[] = [
  { char: 'ア', romaji: 'a', bangla: 'আ', similar: 'আ', trick: 'আ এর উপরের অংশের মতো।' },
  { char: 'イ', romaji: 'i', bangla: 'ই', similar: 'ই', trick: 'একজন মানুষ দাঁড়িয়ে আছে।' },
  { char: 'ウ', romaji: 'u', bangla: 'উ', similar: 'উ', trick: 'হিরাগানা উ এর মতো কিন্তু সোজা দাগ।' },
  { char: 'エ', romaji: 'e', bangla: 'এ', similar: 'আই-বিম', trick: 'একটি বড় হাতের I এর মতো।' },
  { char: 'オ', romaji: 'o', bangla: 'ও', similar: 'মানুষ', trick: 'একজন মানুষ হাত পা ছড়িয়ে দাঁড়িয়ে আছে।' },
  // ... adding more as needed or keeping it concise for the demo
];

export const DAILY_WORDS: Word[] = [
  { jp: 'こんにちは', romaji: 'Konnichiwa', banglaSound: 'কোন্নিচিওয়া', meaning: 'হ্যালো / শুভ দিন', example: 'সকালে কারো সাথে দেখা হলে বলো "কোন্নিচিওয়া"।' },
  { jp: 'ありがとう', romaji: 'Arigatou', banglaSound: 'আরিগাতো', meaning: 'ধন্যবাদ', example: 'কেউ সাহায্য করলে বলো "আরিগাতো"।' },
  { jp: 'さようなら', romaji: 'Sayounara', banglaSound: 'সায়োনারা', meaning: 'বিদায়', example: 'বিদায় নেওয়ার সময় বলো "সায়োনারা"।' },
  { jp: 'おやすみ', romaji: 'Oyasumi', banglaSound: 'ওয়াসুমি', meaning: 'শুভ রাত্রি', example: 'ঘুমানোর আগে বলো "ওয়াসুমি"।' },
  { jp: 'すみません', romaji: 'Sumimasen', banglaSound: 'সুমিমাসেন', meaning: 'মাফ করবেন', example: 'কারো দৃষ্টি আকর্ষণ করতে বলো "সুমিমাসেন"।' },
];

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    title: 'পরিচয় দেওয়া (Introduction)',
    explanation: 'জাপানিজ ভাষায় নিজের নাম বলতে "Watashi wa [Name] desu" ব্যবহার করা হয়।',
    examples: [
      { jp: 'わたし は チャンヅ です', romaji: 'Watashi wa Chandu desu', bangla: 'আমি হই চান্দু।' },
      { jp: 'あなた は だれ です か', romaji: 'Anata wa dare desu ka', bangla: 'তুমি কে?' },
    ]
  },
  {
    title: 'হ্যাঁ এবং না (Yes & No)',
    explanation: 'হ্যাঁ মানে "Hai" আর না মানে "Iie"।',
    examples: [
      { jp: 'はい, そう です', romaji: 'Hai, sou desu', bangla: 'হ্যাঁ, তাই।' },
      { jp: 'いいえ, ちがい ます', romaji: 'Iie, chigai masu', bangla: 'না, তা নয়।' },
    ]
  }
];

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
}

export const QUIZ_DATA: QuizQuestion[] = [
  { q: 'あ এর উচ্চারণ কী?', options: ['ই (i)', 'আ (a)', 'উ (u)', 'এ (e)'], correct: 1 },
  { q: 'বড়শির মতো দেখতে কোন বর্ণটি?', options: ['き (ki)', 'し (shi)', 'つ (tsu)', 'く (ku)'], correct: 1 },
  { q: '"ধন্যবাদ" জাপানিজে কী বলে?', options: ['সায়োনারা', 'আরিগাতো', 'কোন্নিচিওয়া', 'সুমিমাসেন'], correct: 1 },
  { q: '৩ এর মতো কিন্তু নিচে গোল - এটি কোন বর্ণ?', options: ['ろ (ro)', 'る (ru)', 'そ (so)', 'め (me)'], correct: 1 },
  { q: 'জাপানিজ ভাষায় "আমি" কে কী বলে?', options: ['Anata', 'Watashi', 'Dare', 'Desu'], correct: 1 },
  { q: 'い এর উচ্চারণ কী?', options: ['আ (a)', 'ই (i)', 'উ (u)', 'এ (e)'], correct: 1 },
  { q: 'う এর উচ্চারণ কী?', options: ['আ (a)', 'ই (i)', 'উ (u)', 'এ (e)'], correct: 2 },
  { q: 'え এর উচ্চারণ কী?', options: ['আ (a)', 'ই (i)', 'উ (u)', 'এ (e)'], correct: 3 },
  { q: 'お এর উচ্চারণ কী?', options: ['আ (a)', 'ই (i)', 'উ (u)', 'ও (o)'], correct: 3 },
  { q: 'পাখির ঠোঁটের মতো দেখতে কোন বর্ণ?', options: ['か (ka)', 'き (ki)', 'く (ku)', 'け (ke)'], correct: 2 },
  { q: 'চাবির মতো দেখতে কোন বর্ণ?', options: ['か (ka)', 'き (ki)', 'く (ku)', 'け (ke)'], correct: 1 },
  { q: 'তলোয়ারের মতো দেখতে কোন বর্ণ?', options: ['か (ka)', 'き (ki)', 'く (ku)', 'け (ke)'], correct: 3 },
  { q: 'সোফার মতো দেখতে কোন বর্ণ?', options: ['さ (sa)', 'し (shi)', 'す (su)', 'せ (se)'], correct: 3 },
  { q: 'মাছ ধরার বড়শির মতো দেখতে কোনটি?', options: ['し (shi)', 'つ (tsu)', 'ひ (hi)', 'も (mo)'], correct: 0 },
  { q: 'সমুদ্রের ঢেউয়ের মতো দেখতে কোনটি?', options: ['し (shi)', 'つ (tsu)', 'ひ (hi)', 'も (mo)'], correct: 1 },
  { q: 'পাহাড়ের চূড়ার মতো দেখতে কোনটি?', options: ['へ (he)', 'く (ku)', 'て (te)', 'と (to)'], correct: 0 },
  { q: 'বিড়ালের লেজের মতো পেঁচানো কোনটি?', options: ['ぬ (nu)', 'ね (ne)', 'の (no)', 'め (me)'], correct: 1 },
  { q: 'নুডলসের মতো পেঁচানো কোনটি?', options: ['ぬ (nu)', 'ね (ne)', 'の (no)', 'め (me)'], correct: 0 },
  { q: 'চোখের মতো দেখতে কোনটি?', options: ['め (me)', 'ぬ (nu)', 'ね (ne)', 'の (no)'], correct: 0 },
  { q: 'না বোধক চিহ্নের মতো কোনটি?', options: ['の (no)', 'め (me)', 'ぬ (nu)', 'ね (ne)'], correct: 0 },
  { q: 'গরুর মুখের মতো দেখতে কোনটি?', options: ['む (mu)', 'す (su)', 'ま (ma)', 'も (mo)'], correct: 0 },
  { q: 'মাস্তুলের মতো দেখতে কোনটি?', options: ['ま (ma)', 'も (mo)', 'む (mu)', 'す (su)'], correct: 0 },
  { q: 'খেলার ইয়ো-ইয়ো এর মতো কোনটি?', options: ['よ (yo)', 'や (ya)', 'ゆ (yu)', 'わ (wa)'], correct: 0 },
  { q: 'মাছ সাঁতার কাটছে এমন কোনটি?', options: ['ゆ (yu)', 'や (ya)', 'よ (yo)', 'わ (wa)'], correct: 0 },
  { q: 'খরগোশের কানের মতো কোনটি?', options: ['ら (ra)', 'り (ri)', 'る (ru)', 'れ (re)'], correct: 0 },
  { q: 'রিবনের মতো ঝুলে আছে কোনটি?', options: ['り (ri)', 'ら (ra)', 'る (ru)', 'れ (re)'], correct: 0 },
  { q: 'n এর মতো দেখতে কোনটি?', options: ['ん (n)', 'わ (wa)', 'れ (re)', 'ね (ne)'], correct: 0 },
  { q: 'শুভ সকাল জাপানিজে কী?', options: ['Ohayou', 'Konnichiwa', 'Konbanwa', 'Oyasumi'], correct: 0 },
  { q: 'শুভ সন্ধ্যা জাপানিজে কী?', options: ['Ohayou', 'Konnichiwa', 'Konbanwa', 'Oyasumi'], correct: 2 },
  { q: 'শুভ রাত্রি জাপানিজে কী?', options: ['Ohayou', 'Konnichiwa', 'Konbanwa', 'Oyasumi'], correct: 3 },
  { q: 'বিদায় জাপানিজে কী?', options: ['Sayounara', 'Arigatou', 'Sumimasen', 'Gomen'], correct: 0 },
  { q: 'মাফ করবেন জাপানিজে কী?', options: ['Arigatou', 'Sumimasen', 'Gomen', 'Iie'], correct: 1 },
  { q: 'হ্যাঁ জাপানিজে কী?', options: ['Hai', 'Iie', 'Sou', 'Chigau'], correct: 0 },
  { q: 'না জাপানিজে কী?', options: ['Hai', 'Iie', 'Sou', 'Chigau'], correct: 1 },
  { q: '১ (এক) জাপানিজে কী?', options: ['Ichi', 'Ni', 'San', 'Yon'], correct: 0 },
  { q: '২ (দুই) জাপানিজে কী?', options: ['Ichi', 'Ni', 'San', 'Yon'], correct: 1 },
  { q: '৩ (তিন) জাপানিজে কী?', options: ['Ichi', 'Ni', 'San', 'Yon'], correct: 2 },
  { q: '৪ (চার) জাপানিজে কী?', options: ['Ichi', 'Ni', 'San', 'Yon'], correct: 3 },
  { q: '৫ (পাঁচ) জাপানিজে কী?', options: ['Go', 'Roku', 'Nana', 'Hachi'], correct: 0 },
  { q: '৬ (ছয়) জাপানিজে কী?', options: ['Go', 'Roku', 'Nana', 'Hachi'], correct: 1 },
  { q: '৭ (সাত) জাপানিজে কী?', options: ['Go', 'Roku', 'Nana', 'Hachi'], correct: 2 },
  { q: '৮ (আট) জাপানিজে কী?', options: ['Go', 'Roku', 'Nana', 'Hachi'], correct: 3 },
  { q: '৯ (নয়) জাপানিজে কী?', options: ['Kyuu', 'Juu', 'Zero', 'Nana'], correct: 0 },
  { q: '১০ (দশ) জাপানিজে কী?', options: ['Kyuu', 'Juu', 'Zero', 'Nana'], correct: 1 },
  { q: 'তুমি জাপানিজে কী?', options: ['Watashi', 'Anata', 'Kare', 'Kanojo'], correct: 1 },
  { q: 'সে (ছেলে) জাপানিজে কী?', options: ['Watashi', 'Anata', 'Kare', 'Kanojo'], correct: 2 },
  { q: 'সে (মেয়ে) জাপানিজে কী?', options: ['Watashi', 'Anata', 'Kare', 'Kanojo'], correct: 3 },
  { q: 'বন্ধু জাপানিজে কী?', options: ['Tomodachi', 'Sensei', 'Gakusei', 'Kazoku'], correct: 0 },
  { q: 'শিক্ষক জাপানিজে কী?', options: ['Tomodachi', 'Sensei', 'Gakusei', 'Kazoku'], correct: 1 },
  { q: 'ছাত্র জাপানিজে কী?', options: ['Tomodachi', 'Sensei', 'Gakusei', 'Kazoku'], correct: 2 },
];
