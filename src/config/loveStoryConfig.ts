/**
 * ============================================================================
 * PERSONALIZATION CONFIGURATION
 * ============================================================================
 * Edit this single file to customize every word, color, letter, and song
 * across the entire romantic surprise experience.
 *
 * - Put your music file in: public/music/
 */

export interface TreeMessage {
  stage: "rooting" | "branching" | "blooming" | "complete";
  text: string;
}

export const loveStoryConfig = {
  // ── People & Site Metadata ────────────────────────────────────────────────
  senderName: "Varun",
  recipientName: "Sneha",
  siteTitle: "For My Love, Sneha",
  siteDescription: "A little interactive digital love story from Varun to Sneha.",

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
    { id: 4, numeral: "V", label: "Love Letter" },
    { id: 5, numeral: "VI", label: "Always You" },
  ],

  // ── Loading Screen ────────────────────────────────────────────────────────
  loading: {
    message: "Preparing something special for you…",
  },

  // ── Slide 1: The Beginning ────────────────────────────────────────────────
  opening: {
    eyebrow: "for my love, Sneha",
    heading: "Hey, I made something for you.",
    subheading: "A little surprise, just for you.",
    hint: "Tap the heart or the button to begin",
    buttonText: "Open your surprise",
  },

  // ── Slide 2: The Love Tree ────────────────────────────────────────────────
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

  // ── Slide 3: The Dedication ───────────────────────────────────────────────
  dedication: {
    line1: "From Varun to Sneha",
    line2: "This is how much I love you.",
    whisper: "More than the quiet mornings, the golden hours, and every song in between.",
    buttonText: "Keep going",
  },

  // ── Slide 4: The Magical Door ─────────────────────────────────────────────
  magicalDoor: {
    heading: "Wouldn't you love to see what's inside?",
    subheading: "Behind this door is a letter written straight from my heart.",
    buttonText: "Open the door",
    openingText: "Opening my heart to you…",
  },

  // ── Slide 5: Love Letter ──────────────────────────────────────────────────
  loveLetter: {
    heading: "A Letter For You",
    subheading: "Tap the wax seal to open it.",
    envelopeLabel: "For my love Sneha · Sealed with love",
    salutation: "For my love Sneha,",
    paragraphs: [
      "I wanted to build you a little corner of the world that feels the way you make my days feel — warm, unhurried, and quietly magical.",
      "It is still my favorite thing how effortlessly you bring softness into ordinary moments. A morning coffee tastes sweeter when I share it with you. A rainy evening turns into a scene I never want to forget. Somehow, you make even silence feel full.",
      "Thank you for your kindness, your laughter that catches me off guard, and the gentle grace you carry into every room. Loving you hasn't just changed my life — it has made it glow.",
      "Whenever you ever wonder how much you mean to me, come back to this little letter and know that my answer will always be the same.",
    ],
    closing: "Forever yours,",
    signature: "Varun",
    dateLine: "Always & every day",
    showFullTextLabel: "Reveal full letter",
    buttonText: "I have one more thing to say.",
  },

  // ── Slide 6: The Final Surprise ───────────────────────────────────────────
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
