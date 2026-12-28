/**
 * ============================================================================
 * PERSONALIZATION CONFIGURATION
 * ============================================================================
 * Edit this single file to customize every word, date, memory photo, color,
 * and song across the entire romantic surprise experience.
 *
 * - Put your photos in: public/images/
 * - Put your music file in: public/music/
 */

export interface MemoryItem {
  id: string;
  image: string;
  title: string;
  caption: string;
  date: string;
  location: string;
  tilt: number;
  alt: string;
}

export interface ReasonCard {
  id: number;
  title: string;
  message: string;
  icon: "heart" | "sparkles" | "sun" | "moon" | "music" | "coffee" | "feather" | "star";
  accent: string;
  bg: string;
}

export interface TreeMessage {
  stage: "rooting" | "branching" | "blooming" | "complete";
  text: string;
}

export const loveStoryConfig = {
  // ── People & Site Metadata ────────────────────────────────────────────────
  senderName: "Alex",
  recipientName: "My Love",
  siteTitle: "For You, With All My Heart",
  siteDescription: "A little interactive digital love story, crafted just for you.",

  // ── Theme Palette (also mirrored to CSS custom properties) ────────────────
  theme: {
    cream: "#FFF7F1",
    blush: "#FCE4EA",
    softPink: "#F8BBD0",
    rose: "#E45D84",
    deepRose: "#B9375E",
    peach: "#FFD5BE",
    lavender: "#E8DCF6",
    warmGold: "#E6B66A",
    burgundy: "#341122",
    deepPlum: "#1E0B1D",
    ink: "#4A2735",
    inkSoft: "#7A5261",
  },

  // ── Background Music ──────────────────────────────────────────────────────
  music: {
    // Store your file in public/music/ and reference it with "/music/..."
    src: "/music/love-theme.wav",
    title: "Soft Afternoon (Love Theme)",
    defaultVolume: 0.42,
  },

  // ── Chapter Metadata (used by the delicate progress indicator) ────────────
  chapters: [
    { id: 0, numeral: "I", label: "The Beginning" },
    { id: 1, numeral: "II", label: "The Love Tree" },
    { id: 2, numeral: "III", label: "Dedication" },
    { id: 3, numeral: "IV", label: "The Door" },
    { id: 4, numeral: "V", label: "Our Memories" },
    { id: 5, numeral: "VI", label: "Love Letter" },
    { id: 6, numeral: "VII", label: "Why I Love You" },
    { id: 7, numeral: "VIII", label: "Always You" },
  ],

  // ── Loading Screen ────────────────────────────────────────────────────────
  loading: {
    message: "Preparing something special for you…",
  },

  // ── Page 1: The Beginning ─────────────────────────────────────────────────
  opening: {
    heading: "Hey, I made something for you.",
    subheading: "A little surprise, just for you.",
    hint: "Tap the heart or the button to begin",
    buttonText: "Open your surprise",
  },

  // ── Page 2: The Love Tree ─────────────────────────────────────────────────
  loveTree: {
    heading: "How our love grew",
    messages: [
      { stage: "rooting", text: "It started with one quiet spark…" },
      { stage: "branching", text: "Then every laugh stretched a little closer to the sky." },
      { stage: "blooming", text: "And somehow, you turned ordinary days into something blooming." },
      { stage: "complete", text: "Every heart on this tree holds a moment with you." },
    ] as TreeMessage[],
    buttonText: "Continue",
    skipText: "Bloom now",
  },

  // ── Page 3: The Dedication ────────────────────────────────────────────────
  dedication: {
    line1: "From me to you.",
    line2: "This is how much I love you.",
    whisper: "More than the quiet mornings, the golden hours, and every song in between.",
    buttonText: "Keep going",
  },

  // ── Page 4: The Magical Door ──────────────────────────────────────────────
  magicalDoor: {
    heading: "Wouldn't you love to see what's inside?",
    subheading: "Behind this door are the moments I keep closest to my heart.",
    buttonText: "Open the door",
    openingText: "Stepping inside our story…",
  },

  // ── Page 5: Our Memories ──────────────────────────────────────────────────
  memories: {
    heading: "Our Memories",
    subheading: "Snapshots of the days that made me fall even harder for you.",
    buttonText: "Next surprise",
    items: [
      {
        id: "mem-1",
        image: "/images/memory-1.jpg",
        title: "Slow Morning Coffee",
        caption: "Two warm cups, a sunlit corner table, and hours that vanished while we talked about everything.",
        date: "March 14, 2025",
        location: "Our Favorite Café",
        tilt: -2.4,
        alt: "Two ceramic lattes with heart latte art and blush wildflowers on a sunlit wooden café table",
      },
      {
        id: "mem-2",
        image: "/images/memory-2.jpg",
        title: "Chasing the Pink Horizon",
        caption: "Walking barefoot along the water while the sky turned the exact shade of rose and lavender.",
        date: "May 22, 2025",
        location: "Golden Hour Shoreline",
        tilt: 1.9,
        alt: "Peaceful pastel sunset shoreline with two sets of footprints in the wet sand",
      },
      {
        id: "mem-3",
        image: "/images/memory-3.jpg",
        title: "Under the Blossoms",
        caption: "Petals drifting onto our picnic blanket while you laughed at the wind stealing them away.",
        date: "April 08, 2025",
        location: "The Blossom Meadow",
        tilt: -1.6,
        alt: "Picnic blanket scattered with pink cherry blossom petals, wicker basket, and sparkling lemonade",
      },
      {
        id: "mem-4",
        image: "/images/memory-4.jpg",
        title: "After the Evening Rain",
        caption: "Soft lights reflecting off wet cobblestones, huddled close and wishing the walk would never end.",
        date: "August 19, 2025",
        location: "Old Town Lane",
        tilt: 2.3,
        alt: "Glowing evening cobblestone alley during a gentle drizzle with warm amber and rose string lights",
      },
      {
        id: "mem-5",
        image: "/images/memory-5.jpg",
        title: "Lanterns & Starlight",
        caption: "Watching fireflies rise over the quiet hill, realizing my favorite view was right beside me.",
        date: "October 03, 2025",
        location: "Starlight Ridge",
        tilt: -2.1,
        alt: "Cozy knit blanket with two glowing brass lanterns under a starry plum and rose twilight sky",
      },
      {
        id: "mem-6",
        image: "/images/memory-6.jpg",
        title: "Just Because",
        caption: "Because no ordinary Tuesday should go by without reminding you how deeply you are loved.",
        date: "December 11, 2025",
        location: "Right Here With You",
        tilt: 1.4,
        alt: "Blush pink garden roses and baby's breath bouquet wrapped in ivory paper on sunlit linen",
      },
    ] as MemoryItem[],
  },

  // ── Page 6: Love Letter ───────────────────────────────────────────────────
  loveLetter: {
    heading: "A Letter For You",
    subheading: "Tap the wax seal to open it.",
    salutation: "My dearest,",
    paragraphs: [
      "I wanted to build you a little corner of the world that feels the way you make my days feel — warm, unhurried, and quietly magical.",
      "It is still my favorite thing how effortlessly you bring softness into ordinary moments. A morning coffee tastes sweeter when I share it with you. A rainy evening turns into a scene I never want to forget. Somehow, you make even silence feel full.",
      "Thank you for your kindness, your laughter that catches me off guard, and the gentle grace you carry into every room. Loving you hasn't just changed my life — it has made it glow.",
      "Whenever you ever wonder how much you mean to me, come back to this little letter and know that my answer will always be the same.",
    ],
    closing: "Forever yours,",
    signature: "Alex",
    dateLine: "Always & every day",
    showFullTextLabel: "Reveal full letter",
    buttonText: "I have one more thing to say.",
  },

  // ── Page 7: Reasons I Love You ────────────────────────────────────────────
  reasons: {
    heading: "Reasons I Love You",
    subheading: "Tap each note to turn it over and read what's written inside.",
    revealAllText: "Reveal all reasons",
    showStackText: "Back to card stack",
    buttonText: "One last surprise",
    items: [
      {
        id: 1,
        title: "Reason No. 1",
        message: "The way your eyes light up when you talk about the things you genuinely care about.",
        icon: "sparkles",
        accent: "#D4577A",
        bg: "#FFF0F4",
      },
      {
        id: 2,
        title: "Reason No. 2",
        message: "How safe, calm, and completely myself I feel whenever you are near.",
        icon: "heart",
        accent: "#C86D51",
        bg: "#FFF3EC",
      },
      {
        id: 3,
        title: "Reason No. 3",
        message: "Your laugh — the real, unguarded one that instantly turns my whole day around.",
        icon: "sun",
        accent: "#C9933B",
        bg: "#FFF8EA",
      },
      {
        id: 4,
        title: "Reason No. 4",
        message: "The tiny thoughtful things you do without ever expecting anyone to notice.",
        icon: "feather",
        accent: "#8A6BAE",
        bg: "#F6F0FC",
      },
      {
        id: 5,
        title: "Reason No. 5",
        message: "How you turn long quiet nights and late conversations into my favorite memories.",
        icon: "moon",
        accent: "#7E6BA6",
        bg: "#F3EFFA",
      },
      {
        id: 6,
        title: "Reason No. 6",
        message: "Your warmth and kindness toward people, even when nobody is watching.",
        icon: "star",
        accent: "#D45E7D",
        bg: "#FFF1F5",
      },
      {
        id: 7,
        title: "Reason No. 7",
        message: "Every slow morning with you feels softer than anywhere else I could ever be.",
        icon: "coffee",
        accent: "#B06D58",
        bg: "#FDF2EC",
      },
      {
        id: 8,
        title: "Reason No. 8",
        message: "Because out of every possible story in the world, my favorite one has you in it.",
        icon: "music",
        accent: "#C24E72",
        bg: "#FCECF2",
      },
    ] as ReasonCard[],
  },

  // ── Page 8: The Final Surprise ────────────────────────────────────────────
  finalSurprise: {
    heading: "And if I had to choose again...",
    reveal: "I'd still choose you, every single time.",
    epilogue: "Thank you for being my favorite chapter, my calmest place, and my brightest wish.",
    signOff: "With all my love,",
    replayButtonText: "Experience it again",
    sparkleButtonText: "Send more hearts",
  },
};

export type LoveStoryConfig = typeof loveStoryConfig;
