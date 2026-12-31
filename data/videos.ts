export const CHANNEL_URL = "https://www.youtube.com/@chalatmalli";
export const CHANNEL_HANDLE = "@chalatmalli";
export const CHANNEL_ID = "UCAUZZDrPDh2X2xgy0pjQhzA";

export const SOCIAL_LINKS = {
  tiktok: {
    label: "TikTok",
    handle: "@chalat_malli_2.0",
    url: "https://www.tiktok.com/@chalat_malli_2.0?_r=1&_t=ZS-9Cg52ucPjBV",
  },
  facebook: {
    label: "Facebook",
    handle: "Chalat Malli",
    url: "https://www.facebook.com/share/1AFyykeiNG/?mibextid=wwXIfr",
  },
  instagram: {
    label: "Instagram",
    handle: "@chalat_malli",
    url: "https://www.instagram.com/chalat_malli?hvrq=MWp3MmJiZDgzZ2w2Nw==",
  },
} as const;

// Placeholder contact details — replace with final bulk WhatsApp number and email
export const CONTACT_INFO = {
  whatsappDisplay: "+94 77 000 0000",
  whatsappUrl: "https://wa.me/94770000000",
  email: "contact@chalatmalli.lk",
} as const;

export interface VideoItem {
  id: string;
  /** Real YouTube video ID (e.g. "XdZAopGDSgU"). */
  youtubeId: string;
  /** Display title shown on the card and modal. */
  title: string;
  /** Short subtitle or metadata tag (e.g. views · published date). */
  category: string;
  /** Duration string such as "4:52". */
  duration?: string;
  /** Optional custom thumbnail path — falls back to YouTube hqdefault thumbnail when youtubeId is set. */
  thumbnail?: string;
  /** Marks clearly editable placeholder entries until real YouTube video IDs are supplied. */
  isPlaceholder?: boolean;
}

/**
 * Real videos fetched directly from youtube.com/@chalatmalli/videos.
 */
export const VIDEOS: VideoItem[] = [
  {
    id: "yt-01",
    youtubeId: "XdZAopGDSgU",
    title: "නෝනගෙ බර බරේ - චාලට් මල්ලි - chalat malli",
    category: "39K views · 6d ago",
    duration: "4:52",
  },
  {
    id: "yt-02",
    youtubeId: "iBONCG7wg9A",
    title: "පෝය Trip 🤣 - චාලට් මල්ලි - chalat malli - poya trip",
    category: "30K views · 4w ago",
    duration: "4:39",
  },
  {
    id: "yt-03",
    youtubeId: "n-GIKOTv4kM",
    title: "චූං මල්ලි 🍞 - චාලට් මල්ලි - chalat malli",
    category: "47K views · 1mo ago",
    duration: "3:03",
  },
  {
    id: "yt-04",
    youtubeId: "-00TcGJjNFM",
    title: "නැන්දම්මේ.... / Chalat Malli / චාලට් මල්ලි ( ඇය සැබවින්ම විසේකාරියක් )",
    category: "129K views · 2mo ago",
    duration: "15:06",
  },
  {
    id: "yt-05",
    youtubeId: "RWeYPWU-ZWA",
    title: "ගමේ ආදරේ සමග සූර සරදියෙල් - චාලට් මල්ලි - chalat malli",
    category: "51K views · 3mo ago",
    duration: "4:36",
  },
  {
    id: "yt-06",
    youtubeId: "FgX9Ia7ZAkw",
    title: "Boot එක 💔 - චාලට් මල්ලි - chalat malli",
    category: "59K views · 3mo ago",
    duration: "3:02",
  },
  {
    id: "yt-07",
    youtubeId: "BU5SYVcAMZo",
    title: "ෆාතිමා 2 🧕❤️ - චාලට් මල්ලි - Chalat Malli",
    category: "43K views · 4mo ago",
    duration: "3:50",
  },
  {
    id: "yt-08",
    youtubeId: "X3sGw-MLCcA",
    title: "තරිඳු 👹 - චාලට් මල්ලි - tharindu - chalat malli",
    category: "52K views · 4mo ago",
    duration: "3:04",
  },
  {
    id: "yt-09",
    youtubeId: "Vpdp3GvgYbo",
    title: "ෆාතිමා 🧕 - චාලට් මල්ලි - Fathima - chalat malli",
    category: "44K views · 5mo ago",
    duration: "3:07",
  },
  {
    id: "yt-10",
    youtubeId: "pZaLD4uOq1c",
    title: "කසිප්පු රාණී 2 - චාලට් මල්ලි - chalat malli ( අහිංසක තමයි අංගුලිමාල වෙන්නේ )",
    category: "90K views · 5mo ago",
    duration: "4:44",
  },
  {
    id: "yt-11",
    youtubeId: "OzbDa_i5P7Y",
    title: "කසිප්පු රාණී 😎 - චාලට් මල්ලි - chalat malli ( අහිංසකගේ ආදර කතාව )",
    category: "64K views · 6mo ago",
    duration: "3:13",
  },
  {
    id: "yt-12",
    youtubeId: "OrQm-_wEkD4",
    title: "කුලී ගෙවල් - චාලට් මල්ලි - chalat malli ( නැන්දම්මා එක්ක බැ බොක්ක 😂 )",
    category: "106K views · 6mo ago",
    duration: "4:48",
  },
  {
    id: "yt-13",
    youtubeId: "8p_H8M5MZIE",
    title: "තණ්හාව - චාලට් මල්ලි - chalat malli - මේ සෑම දේට වඩා මනුෂ්‍යත්වය තමයි වටින්නේ",
    category: "528K views · 6mo ago",
    duration: "15:16",
  },
  {
    id: "yt-14",
    youtubeId: "x_LA_uRHlGE",
    title: "ඊර්ෂ්‍යාව 😂 - චාලට් මල්ලි - chalat malli",
    category: "67K views · 7mo ago",
    duration: "3:02",
  },
  {
    id: "yt-15",
    youtubeId: "otfT-ovuBhA",
    title: "සීනිකුරුල්ලා 🥖 - චාලට් මල්ලි - chalat malli - sinikurulla",
    category: "154K views · 7mo ago",
    duration: "3:47",
  },
  {
    id: "yt-16",
    youtubeId: "GDhoF_C5EA4",
    title: "විසේකාරී 💁‍♀ / Wisekari - චාලට් මල්ලි - Chalat Malli ( පුදුම විසයක් තියෙන්නේ )",
    category: "50K views · 7mo ago",
    duration: "2:25",
  },
  {
    id: "yt-17",
    youtubeId: "RgaED6jej9I",
    title: "මහා බක්මහ උළෙල 🤣 - චාලට් මල්ලි - chalat malli - මේක බලන්නම ඕන",
    category: "52K views · 8mo ago",
    duration: "2:29",
  },
  {
    id: "yt-18",
    youtubeId: "0eC5QEhhgx0",
    title: "පාළු ගෙදර 🏚️ - චාලට් මල්ලි - chalat malli - the ghost house",
    category: "79K views · 8mo ago",
    duration: "6:03",
  },
  {
    id: "yt-19",
    youtubeId: "OejWav0pcV8",
    title: "Trip එක 2 😁 - චාලට් මල්ලි - chalat malli - Leisure land ❤️👍",
    category: "76K views · 8mo ago",
    duration: "3:34",
  },
  {
    id: "yt-20",
    youtubeId: "2c3DiyavMKE",
    title: "මාකුඹුර ආවා 😉 - චාලට් මල්ලි - chalat malli",
    category: "56K views · 9mo ago",
    duration: "1:56",
  },
  {
    id: "yt-21",
    youtubeId: "AvBkKNqgU3g",
    title: "වෙඩිම ( the wedding ) 😁 - චාලට් මල්ලි - chalat malli",
    category: "116K views · 9mo ago",
    duration: "2:30",
  },
  {
    id: "yt-22",
    youtubeId: "LNXCjdNi0n4",
    title: "මඩොල් දූව ❤️🙏 - චාලට් මල්ලි - chalat malli",
    category: "84K views · 9mo ago",
    duration: "2:54",
  },
  {
    id: "yt-23",
    youtubeId: "kbi3teKNXeo",
    title: "ගලගෙදර වම්බටු ගලේ වික්‍රමය 😎 - චාලට් මල්ලි - chalat malli",
    category: "61K views · 9mo ago",
    duration: "3:01",
  },
  {
    id: "yt-24",
    youtubeId: "SsvVQYUVhNc",
    title: "කූඹීයෝ 2 🐜 - චාලට් මල්ලි - Koobiyo 2 - chalat malli",
    category: "102K views · 10mo ago",
    duration: "5:39",
  },
  {
    id: "yt-25",
    youtubeId: "wqzrQPHUMeY",
    title: "ලව් ( LOVE ) ❤️ - චාලට් මල්ලි - chalat malli",
    category: "194K views · 10mo ago",
    duration: "11:54",
  },
  {
    id: "yt-26",
    youtubeId: "6aZnctWL2Es",
    title: "හදිස්සියෙම මොරටුවට ආවා බොක්ක 🥹 - චාලට් මල්ලි - chalat malli - Moratuwa",
    category: "26K views · 1y ago",
    duration: "1:12",
  },
  {
    id: "yt-27",
    youtubeId: "Zs0y9YmmjSs",
    title: "සීසර් අක්කා 🚘 - චාලට් මල්ලි - chalat malli ( වාහනයක් උස්සන්න ඕන නම් කියන්න බොක්ක 😉👊)",
    category: "85K views · 1y ago",
    duration: "4:15",
  },
  {
    id: "yt-28",
    youtubeId: "85LcjPeQPWw",
    title: "සඳකැන් අයියා 😘 - චාලට් මල්ලි - chalat malli",
    category: "99K views · 1y ago",
    duration: "6:06",
  },
  {
    id: "yt-29",
    youtubeId: "pTlhdZEJWow",
    title: "චාලට් මල්ලි ( එක පෙලට part 2 ) 😉 - chalat malli - චාලට් මල්ලි",
    category: "242K views · 1y ago",
    duration: "11:10",
  },
  {
    id: "yt-30",
    youtubeId: "B1lmvoSsMdw",
    title: "වැල්ලෙ දේවාලෙ ❤️🙏 - චාලට් මල්ලි - chalat malli - මේ පාර වැල්ලෙ දේවාලෙ ගිය සෙට් එක කෝ",
    category: "91K views · 1y ago",
    duration: "4:27",
  },
];

export interface UniverseCategory {
  id: string;
  index: string;
  sinhalaTitle: string;
  englishTitle: string;
  description: string;
  image: string;
  accent: "terracotta" | "sun" | "forest" | "earth";
  moodNote: string;
}

/**
 * Thematic storytelling categories — editorial themes, not claims about official playlists.
 */
export const UNIVERSE_CATEGORIES: UniverseCategory[] = [
  {
    id: "game-katha",
    index: "01",
    sinhalaTitle: "ගමේ කතා",
    englishTitle: "Village Tales",
    description:
      "කුඹුර, පාර, ගේ ඉස්සරහ පිල — අපි හැමෝටම හුරුපුරුදු ශ්‍රී ලාංකික ගමේ සුවඳත් එක්ක ගෙතෙන කතා.",
    image: "/images/universe-tales.jpg",
    accent: "forest",
    moodNote: "Morning roads & familiar faces",
  },
  {
    id: "vinoda-katha",
    index: "02",
    sinhalaTitle: "විනෝද කතා",
    englishTitle: "Laugh-Out-Loud Skits",
    description:
      "කඩේ පිලේ කතාබහේ ඉඳන් හිතාගන්නවත් බැරි අවසානයක් තියෙන හිනා පිරුණු කෙටි නාට්‍යමය අවස්ථා.",
    image: "/images/universe-kade.jpg",
    accent: "terracotta",
    moodNote: "Tea-kiosk banter & plot twists",
  },
  {
    id: "charitha",
    index: "03",
    sinhalaTitle: "චරිත සහ සිදුවීම්",
    englishTitle: "Characters & Moments",
    description:
      "ගමේ හැම ගෙදරකම වගේ දකින්න ලැබෙන රසවත් චරිත සහ ඒ චරිත වටා ගෙතෙන අමතක නොවන සිදුවීම්.",
    image: "/images/universe-courtyard.jpg",
    accent: "sun",
    moodNote: "Warm lanterns & loud conversations",
  },
  {
    id: "edineda",
    index: "04",
    sinhalaTitle: "එදිනෙදා ජීවිතේ හාස්‍යය",
    englishTitle: "Everyday Humour",
    description:
      "අපි දවසින් දවස මුහුණ දෙන පොඩි පොඩි දේවල් වලට චාලට් මල්ලිගේ ආදරණීය හාස්‍යය එකතු කළාම.",
    image: "/images/universe-everyday.jpg",
    accent: "earth",
    moodNote: "Relatable moments, village style",
  },
];

export const PERSONALITY_TRAITS = [
  { sinhala: "හිනාව", english: "Playful" },
  { sinhala: "ගමේ සුවඳ", english: "Authentic" },
  { sinhala: "කතාබහ", english: "Conversational" },
  { sinhala: "සමීපත්වය", english: "Relatable" },
];
