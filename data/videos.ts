export const CHANNEL_URL = "https://www.youtube.com/@chalatmalli";
export const CHANNEL_HANDLE = "@chalatmalli";

export interface VideoItem {
  id: string;
  /** Real YouTube video ID (e.g. "dQw4w9WgXcQ"). Leave empty string for editable placeholder slots. */
  youtubeId: string;
  /** Display title shown on the card and modal. */
  title: string;
  /** Short subtitle or thematic tag (e.g. "ගමේ කතා"). */
  category: string;
  /** Duration string such as "08:24" when known; leave empty if not yet added. */
  duration?: string;
  /** Optional custom thumbnail path in /public/images/ — falls back to YouTube maxres thumbnail when youtubeId is set. */
  thumbnail?: string;
  /** Marks clearly editable placeholder entries until real YouTube video IDs are supplied. */
  isPlaceholder?: boolean;
}

/**
 * Editable video gallery data.
 * To publish real episodes, replace `youtubeId` with the actual YouTube video ID,
 * update `title`, `category`, and `duration`, and set `isPlaceholder: false`.
 *
 * No fabricated video IDs, titles, view counts, or thumbnails are used here.
 */
export const VIDEOS: VideoItem[] = [
  {
    id: "slot-01",
    youtubeId: "",
    title: "අලුත් වීඩියෝ එක මෙතැනට",
    category: "Featured Episode · Editable Slot",
    duration: "",
    thumbnail: "/images/gallery/moment-03.jpg",
    isPlaceholder: true,
  },
  {
    id: "slot-02",
    youtubeId: "",
    title: "ගමේ කතා — වීඩියෝ අංක 02",
    category: "Village Skit · Editable Slot",
    duration: "",
    thumbnail: "/images/gallery/moment-04.jpg",
    isPlaceholder: true,
  },
  {
    id: "slot-03",
    youtubeId: "",
    title: "හිනා කතා — වීඩියෝ අංක 03",
    category: "Comedy Story · Editable Slot",
    duration: "",
    thumbnail: "/images/universe-courtyard.jpg",
    isPlaceholder: true,
  },
  {
    id: "slot-04",
    youtubeId: "",
    title: "එදිනෙදා ජීවිතේ — වීඩියෝ අංක 04",
    category: "Everyday Life · Editable Slot",
    duration: "",
    thumbnail: "/images/universe-everyday.jpg",
    isPlaceholder: true,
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
