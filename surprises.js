/* =========================================================
   💝 ZEBA'S SURPRISE BOX: add a new surprise here 💝
   ---------------------------------------------------------
   - One entry per date ("YYYY-MM-DD"). It stays locked until that day.
   - Order doesn't matter; the home page sorts by date.
   - Copy any entry below, change the date + text, save, push. Done!

   Types you can use:
     "letter"   → a love note (optional photo)
     "openwhen" → envelopes: "Open when you miss me", ...
     "scratch"  → scratch card that reveals a secret message
     "quiz"     → a playful quiz about the two of you
     "gift"     → a wrapped box she taps to unwrap
     "link"     → opens another page (used for the first love page)
   ========================================================= */

const SURPRISES = [
  {
    date: "2026-12-02",
    type: "link",
    emoji: "💌",
    title: "Our Love Story",
    url: "love.html",
  },

  {
    date: "2026-12-05",
    type: "openwhen",
    emoji: "✉️",
    title: "Open When...",
    intro: "Little letters for every mood. Open one whenever you need me. 💕",
    letters: [
      { label: "Open when you miss me", emoji: "🥺",
        text: "Close your eyes and hold your hand to your heart. Feel that? That's me, always with you. I'm probably missing you too, right now. Call me, I'll pick up. 📞💖" },
      { label: "Open when you're sad", emoji: "🌧️",
        text: "It's okay to feel sad, jaan. You don't have to be strong all the time. I'm here, and I'm not going anywhere. This feeling will pass, and I'll be holding your hand while it does. 🤍" },
      { label: "Open when you can't sleep", emoji: "🌙",
        text: "Take a slow breath in... and out. Think of our wedding day, all the lights, the people, and the way we looked at each other. Now sleep, my love. I'll see you in your dreams. 😴✨" },
      { label: "Open when you're angry at me", emoji: "😤",
        text: "Okay, I probably deserved it. 🙈 I'm sorry. Please give me a chance to make it right. Also, you look cute even when you're angry. (Please don't throw the phone.) 💐" },
      { label: "Open when you need a laugh", emoji: "😂",
        text: "Remember: you married a man who once laughed at his own joke before finishing it. You're stuck with me forever now. 😜 Smile, I love that smile!" },
      { label: "Open when you want to feel loved", emoji: "💗",
        text: "You are loved. Completely, deeply, endlessly. Not for anything you do, just for being you. Every day with you is my favourite day. 💞" },
    ],
  },

  {
    date: "2026-12-10",
    type: "scratch",
    emoji: "💍",
    title: "Happy 1 Month!",
    intro: "Scratch the card with your finger to reveal a secret... 🤫",
    hidden: "Happy 1 Month,\nWifey! 💍",
    message:
      "One month ago today, you became my wife. 💖\n" +
      "30 days of waking up next to you, and I already can't imagine life any other way. " +
      "Here's to every month, every year, and forever with you, Zeba. 🥂",
  },

  {
    date: "2026-12-12",
    type: "quiz",
    emoji: "🧠",
    title: "How Well Do You Know Us?",
    intro: "A tiny quiz about us. No pressure... okay, a little pressure. 😜",
    questions: [
      { q: "Who fell in love first?", options: ["Sahil", "Zeba", "Both at the same time"], answer: 0,
        note: "Obviously me. From the very first moment. 😌" },
      { q: "Who says sorry first after a fight?", options: ["Sahil", "Zeba"], answer: 0,
        note: "Always me... because I can't stay away from you. 🙈" },
      { q: "Who is the better cook?", options: ["Sahil", "Zeba", "Swiggy / Zomato"], answer: 1,
        note: "You, of course! (Please keep feeding me. 😋)" },
      { q: "Who loves the other more?", options: ["Zeba loves Sahil more", "Sahil loves Zeba more"], answer: 1,
        note: "Sorry, this one isn't up for debate. 💖" },
    ],
    resultMessage: "Whatever your score, you're 100/100 in my heart. 💯💕",
  },

  {
    date: "2026-12-19",
    type: "gift",
    emoji: "🎁",
    title: "A Gift For You",
    intro: "Someone left a present for you... tap it to unwrap! 🎀",
    reveal: {
      title: "A Dinner Date 🍽️",
      text: "Just you and me, tonight. Get ready, and wear that smile I love. I'll take care of everything else. 😘",
      coupon: "Valid for: 1 romantic evening · Includes: dessert 🍰",
    },
  },

  {
    date: "2026-12-26",
    type: "letter",
    emoji: "📝",
    title: "Why I'm Grateful For You",
    text:
      "My Zeba,\n\n" +
      "This week I just wanted to say thank you: for the little things you do that nobody notices, " +
      "for making our home warm, for your patience with me, and for loving me so beautifully.\n\n" +
      "I notice everything. And I'm grateful for all of it, and all of you. 💖",
    // photo: "photos/5.jpg",   ← optional: uncomment to show a photo
  },
];
