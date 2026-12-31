/* =========================================================
   💝 ZEBA'S SURPRISE BOX: add a new surprise here 💝
   ---------------------------------------------------------
   - One entry per date ("YYYY-MM-DD"). It unlocks at midnight that day.
   - Order doesn't matter; the home page sorts by date.
   - "teaser" is the hint shown the day BEFORE it unlocks (builds excitement!).
   - "cta" is the line above the Call / WhatsApp buttons at the end.
   - Copy any entry below, change the date + text, save, push. Done!

   Types you can use:
     "letter"   → a love note (optional photo)
     "shayari"  → Urdu couplet: Urdu script + Roman + meaning + your note
     "openwhen" → envelopes: "Open when you miss me", ...
     "scratch"  → scratch card that reveals a secret message
     "quiz"     → a playful quiz (answer = option position, starting at 0)
     "gift"     → a wrapped box she taps to unwrap
     "cards"    → flirty dare / truth cards, flipped one by one
     "jar"      → a jar of little love notes, pulled out one at a time
     "wheel"    → spin-the-wheel ({x} in "result" = where it landed)
     "hold"     → she holds a heart until it fills, then a message appears
     "coupons"  → love coupons she can redeem on WhatsApp
     "newyear"  → animated New Year card with fireworks
     "link"     → opens another page (used for the first love page)
   ========================================================= */

// 📞 OPTIONAL phone number, with country code, digits only (e.g. "919876543210").
// Adds a "Call me" button and opens your WhatsApp chat directly.
// ⚠️ This repo is PUBLIC, so anyone could read a number written here.
// Left "" (recommended), the WhatsApp button still works: she picks your chat.
const CONTACT = {
  phone: "",
};

// 🔔 Telegram alert to Sahil when she opens a surprise (first open only).
// Uses a private Telegram bot made with @BotFather. Leave token "" to turn alerts off.
// Open the site once on YOUR phone with ?me=1 so your own visits don't alert you.
// Note: this repo is public, so use a bot made ONLY for this (revoke it any time in @BotFather).
const TELEGRAM = {
  token: "9239041642:AAGN9n98wRTBVi6Ony8eEeYD8TLJr1DWqrU", // @Zeba_box_alerts_bot
  chatId: "5112951609",
};

// 🏡 Nights Sahil is WITH her. Surprises on these dates (inclusive) show a sweet
// line instead of the Call / WhatsApp buttons. Add more ranges any time.
const TOGETHER = [
  { from: "2026-12-25", to: "2027-01-02" },
];

const SURPRISES = [
  /* ================= Already opened ================= */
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

  /* ================= Daily surprises: 17 Dec → 15 Jan ================= */
  {
    date: "2026-12-17",
    type: "shayari",
    emoji: "🌹",
    title: "Pankhudi Ik Gulab Ki",
    teaser: "Urdu poetry about something very soft 🌹",
    intro: "Today, a little Urdu poetry for my Begum. Read it slowly. 📜",
    lines: [
      { ur: "نازکی اس کے لب کی کیا کہیے", ro: "Nazuki us ke lab ki kya kahiye" },
      { ur: "پنکھڑی اک گلاب کی سی ہے", ro: "Pankhudi ik gulab ki si hai" },
    ],
    poet: "Mir Taqi Mir",
    meaning: "How can I describe the softness of her lips? They are like the petal of a rose.",
    note: "Mir wrote this more than 200 years ago, but I'm sure he was secretly describing you. 🌹\n\nI keep thinking about your lips today... and I think you know exactly what I mean. 😏",
    cta: "Call me, and I'll tell you what else I'm thinking about 😘",
  },

  {
    date: "2026-12-18",
    type: "cards",
    emoji: "🃏",
    title: "Flirty Dare Cards",
    teaser: "Something that will make you blush 🙈",
    intro: "8 cards. Flip them one by one... but only if you're ready to blush. 🙈",
    cards: [
      "Send me a voice note saying my name the way you say it when we're alone. 🎙️",
      "Tell me the exact moment today you thought about me. ⏰",
      "Which of my shirts do you secretly love stealing? Wear it tonight. 👕",
      "Describe your favourite kiss of ours in exactly three words. 💋",
      "Send me a selfie with the smile you save only for me. 📸",
      "Tell me one thing you want me to do the moment I see you tonight. 😏",
      "On a call, whisper what you'd do if I were next to you right now. 🤫",
      "Last card: call me. Right now. No excuses. 📞❤️",
    ],
    cta: "Dares done? Now call me and collect your reward 😘",
  },

  {
    date: "2026-12-19",
    type: "gift",
    emoji: "🎁",
    title: "A Gift For You",
    teaser: "Wrapped with a bow, just for you 🎀",
    intro: "Someone left a present for you... tap it to unwrap! 🎀",
    reveal: {
      title: "A Dinner Date 🍽️",
      text: "Just you and me, tonight. Get ready, and wear that smile I love. I'll take care of everything else. 😘",
      coupon: "Valid for: 1 romantic evening · Includes: dessert 🍰",
    },
  },

  {
    date: "2026-12-20",
    type: "jar",
    emoji: "🫙",
    title: "Jar of Love Notes",
    teaser: "A jar full of something sweet 🫙",
    intro: "20 little notes inside. Tap the jar to pull one out. Try to read them all. 💌",
    notes: [
      "Your laugh is my favourite sound in the whole world.",
      "I love how you look at me when you think I'm not looking. 👀",
      "You make even chai taste better. ☕",
      "Your hand fits in mine like it was made for it. 🤝",
      "I miss you even when you're in the next room.",
      "You are the best decision I ever made.",
      "The way you care for my family makes me love you even more.",
      "Sleeping next to you is my favourite place on earth. 🛏️",
      "Your hugs are my safe place. 🫂",
      "I still get butterflies when you text me. 🦋",
      "You're beautiful without even trying. Honestly, it's unfair.",
      "I love your morning face. Yes, that one. ☀️",
      "You make our home look, feel and sound like love. 🏡",
      "I want to grow old and annoying with you. 👴👵",
      "Every 'good morning' from you is a gift.",
      "You're my favourite notification. 📱",
      "I even love your little angry face. Sorry, it's cute. 😤",
      "When you're in my arms, the whole world goes quiet.",
      "I fall for you again every time you smile at me.",
      "I'd marry you again. Every single day. 💍",
    ],
    cta: "Read them all? Now tell me which one was your favourite 💕",
  },

  {
    date: "2026-12-21",
    type: "shayari",
    emoji: "🌷",
    title: "Chale Bhi Aao",
    teaser: "A poem that's calling for you 🌷",
    intro: "Faiz wrote these lines as an invitation. Today they're mine, to you. 📜",
    lines: [
      { ur: "گلوں میں رنگ بھرے بادِ نوبہار چلے", ro: "Gulon mein rang bhare baad-e-naubahaar chale" },
      { ur: "چلے بھی آؤ کہ گلشن کا کاروبار چلے", ro: "Chale bhi aao ki gulshan ka kaarobaar chale" },
    ],
    poet: "Faiz Ahmad Faiz",
    meaning: "Let colour fill the flowers, let the breeze of a new spring blow. Just come to me, so the garden can come alive again.",
    note: "That's exactly how I feel when you're not around, Begum. Everything just waits for you.\n\nCome closer tonight, and let the whole garden bloom. 🌷",
    cta: "Chale bhi aao... or at least call me? 📞",
  },

  {
    date: "2026-12-22",
    type: "hold",
    emoji: "💓",
    title: "Hold My Heart",
    teaser: "Your touch is needed 👆",
    intro: "Put your finger on the heart and hold it... don't let go until it's full. 💓",
    message:
      "Feel that? That's how fast my heart beats every time you walk into the room.\n\n" +
      "You've been holding my heart since the day we met, Zeba. Never let it go. 💞",
    cta: "My heart is still racing. Call me and calm it down 😘",
  },

  {
    date: "2026-12-23",
    type: "wheel",
    emoji: "🎡",
    title: "Where Should I Kiss You Tonight?",
    teaser: "A game with a very sweet prize 🎡",
    intro: "Spin the wheel. Wherever it lands... I owe you tonight. 😘",
    options: ["Forehead 😇", "Cheeks 😊", "Hands 🤲", "Neck 😏", "Shoulder 💫", "Lips 💋", "Everywhere 🔥", "You choose 😈"],
    result: "The wheel has spoken: {x}. I'll collect tonight. 😏",
    cta: "Call me and tell me what the wheel said 🙈",
  },

  {
    date: "2026-12-24",
    type: "shayari",
    emoji: "😅",
    title: "Nikamma Kar Diya",
    teaser: "Ghalib has something to say about me 😅",
    intro: "Ghalib explains why I get nothing done anymore. 📜",
    lines: [
      { ur: "عشق نے غالبؔ نکما کر دیا", ro: "Ishq ne Ghalib nikamma kar diya" },
      { ur: "ورنہ ہم بھی آدمی تھے کام کے", ro: "Warna hum bhi aadmi the kaam ke" },
    ],
    poet: "Mirza Ghalib",
    meaning: "Love has made me useless, Ghalib. Otherwise I too was a man of some use.",
    note: "Ghalib understood me perfectly. I sit at work, and instead of doing anything useful, I think about you: your smile, your voice, the way you hold me...\n\nCompletely nikamma because of you, and I'm not complaining. 😌",
    cta: "Call me and make me even more useless 😜",
  },

  {
    date: "2026-12-25",
    type: "coupons",
    emoji: "🎟️",
    title: "Your Love Coupon Book",
    teaser: "Something you can redeem anytime 🎟️",
    intro: "Your personal coupon book. Redeem any of them, anytime. Just tap Redeem. 🎟️",
    coupons: [
      { emoji: "💆‍♀️", title: "A long head & shoulder massage", desc: "No time limit. You say when to stop." },
      { emoji: "🍳", title: "Breakfast in bed", desc: "Served with a kiss." },
      { emoji: "🎬", title: "Movie night, your choice", desc: "Even the romantic ones. No complaints." },
      { emoji: "🛍️", title: "A shopping trip", desc: "I'll hold the bags and say 'it looks great'." },
      { emoji: "🤗", title: "A 10-minute hug", desc: "Redeemable even at 3 a.m." },
      { emoji: "🌙", title: "A late-night drive", desc: "Your playlist, your rules." },
      { emoji: "😘", title: "100 kisses", desc: "Delivered within 24 hours." },
      { emoji: "👑", title: "You win the next argument", desc: "No questions asked." },
    ],
  },

  {
    date: "2026-12-26",
    type: "letter",
    emoji: "📝",
    title: "Why I'm Grateful For You",
    teaser: "A letter from my heart 💌",
    text:
      "My Zeba,\n\n" +
      "This week I just wanted to say thank you: for the little things you do that nobody notices, " +
      "for making our home warm, for your patience with me, and for loving me so beautifully.\n\n" +
      "I notice everything. And I'm grateful for all of it, and all of you. 💖",
    // photo: "photos/5.jpg",   ← optional: uncomment to show a photo
  },

  {
    date: "2026-12-27",
    type: "quiz",
    emoji: "🤔",
    title: "What Would Sahil Do?",
    teaser: "How well do you know my heart? 🧠",
    intro: "Let's see how well you know your husband. 😏",
    questions: [
      { q: "If you sent me a selfie in the afternoon, I would...", options: ["Reply 'nice'", "Stare at it for 10 minutes", "Show it to nobody, it's mine"], answer: 1,
        note: "And then stare at it for 10 more. 😍" },
      { q: "When you wear kajal, I...", options: ["Don't notice", "Forget what I was saying", "Act totally normal"], answer: 1,
        note: "Every single time. It's a real problem. 😵‍💫" },
      { q: "The perfect way to wake me up?", options: ["An alarm clock", "Shaking me", "A kiss"], answer: 2,
        note: "Try it tomorrow. Results guaranteed. 😘" },
      { q: "If you called me right now, I'd...", options: ["Pick up on the first ring", "Call back later", "Text 'busy'"], answer: 0,
        note: "Always. Go on, test me. 📞" },
      { q: "My favourite thing about you?", options: ["Your eyes", "Your smile", "All of the above, plus everything else"], answer: 2,
        note: "Obviously. 💖" },
    ],
    resultMessage: "You know me too well, Begum. Now call me and test question 4. 😉",
  },

  {
    date: "2026-12-28",
    type: "shayari",
    emoji: "👀",
    title: "Aankh Bhar Ke Dekhte Hain",
    teaser: "A famous ghazal about a beautiful woman 👀",
    intro: "Ahmad Faraz wrote a whole ghazal about a woman so beautiful that people couldn't stop staring. I know the feeling. 📜",
    lines: [
      { ur: "سنا ہے لوگ اسے آنکھ بھر کے دیکھتے ہیں", ro: "Suna hai log use aankh bhar ke dekhte hain" },
      { ur: "سو اس کے شہر میں کچھ دن ٹھہر کے دیکھتے ہیں", ro: "So us ke shahar mein kuchh din thahar ke dekhte hain" },
    ],
    poet: "Ahmad Faraz",
    meaning: "I've heard people can't stop gazing at her. So let me stay in her city for a few days and see for myself.",
    note: "Faraz only stayed a few days. I'm staying a lifetime. 😌\n\nI understand why people stare. I do it every single day, and I still haven't had enough of looking at you.",
    cta: "Send me a selfie so I can stare some more 📸",
  },

  {
    date: "2026-12-29",
    type: "openwhen",
    emoji: "🌙",
    title: "Night Letters",
    teaser: "Letters only for the night 🌙",
    intro: "For the nights. Open these only after the lights go off. 🌙",
    letters: [
      { label: "Open when you can't stop thinking about me", emoji: "💭",
        text: "Good. Keep thinking. Then tell me exactly what you were thinking, in detail, on a call. 😏📞" },
      { label: "Open when you're in bed and I'm not there", emoji: "🛏️",
        text: "My side of the bed misses me too. Hold my pillow tonight and imagine my arms around you... I'll be there soon to replace it. 🤍" },
      { label: "Open when you miss my kisses", emoji: "💋",
        text: "Close your eyes. Forehead... cheek... neck... Did you feel it? Save the rest for when I'm next to you. 😘" },
      { label: "Open when you want to hear my voice", emoji: "🎧",
        text: "Don't wait. Call me. I want to hear your sleepy voice too. 🥱💕" },
      { label: "Open when you're feeling beautiful", emoji: "💄",
        text: "Send me a picture. Right now. I'm waiting. 📸😍" },
      { label: "Open when you can't sleep", emoji: "✨",
        text: "Count my kisses instead of sheep. 1... 2... 3... I owe you every single one tomorrow. 😴" },
    ],
  },

  {
    date: "2026-12-30",
    type: "scratch",
    emoji: "🤫",
    title: "Tonight's Secret Plan",
    teaser: "A secret plan for tonight 🤫",
    intro: "Scratch to find out what I'm planning for tonight... 🤫",
    hidden: "Wear something\nI love tonight 😏",
    message:
      "That's it. That's the plan. 😌\n" +
      "I'll bring something sweet, you bring that smile, and the rest... let's just say I've been thinking about it all day. 💋",
    cta: "Tell me what you're going to wear... or keep me guessing 🙈",
  },

  {
    date: "2026-12-31",
    type: "letter",
    emoji: "🎆",
    title: "Our Last Night of 2026",
    teaser: "The last surprise of 2026 🎆",
    text:
      "My Begum,\n\n" +
      "Tonight is the last night of 2026, the year you became my wife. Of all the years I've lived, this one is my favourite, " +
      "because it's the year I got to call you mine.\n\n" +
      "For 2027, I promise:\n" +
      "• to hold your hand in every crowd,\n" +
      "• to make you laugh when you're annoyed with me,\n" +
      "• to never, ever stop flirting with you,\n" +
      "• to choose you again and again, every single day.\n\n" +
      "At midnight, I want the first thing I see in 2027 to be your face. And the first thing I do... you can guess. 😘\n\n" +
      "Happy New Year, meri jaan. 🎆",
    together: true,          // Sahil is with her tonight: no call/WhatsApp buttons
    cta: "Put the phone down for a minute... I'm right next to you 😘",
  },

  {
    date: "2027-01-01",
    type: "newyear",
    emoji: "🎆",
    title: "Happy New Year, Zeba!",
    teaser: "Open me at exactly midnight 🎆✨",
    intro: "Tap anywhere for more fireworks. 🎇",
    together: true,          // Sahil is with her tonight: no call/WhatsApp buttons
    year: "2027",
    name: "Zeba",
    nameUrdu: "زیبا",
    nameMeaning: "your name means “beautiful”",
    urdu: "نیا سال مبارک ہو، میری جان",
    roman: "Naya saal mubarak ho, meri jaan",
    cover: "For my Zeba",
    message:
      "Meri pyari Zeba... meri Zubiya, 💕\n\n" +
      "The clock has just struck twelve, and the very first thought of my 2027 is you.\n\n" +
      "Did you know your name means “beautiful”? Zeba. It's the truest word I know, " +
      "because that's exactly what you are, inside and out.\n\n" +
      "Last year I got the best gift of my life: you, as my wife. This year, all I want is more of us: " +
      "more late-night talks, more silly fights that end in hugs, more chai together, and more of your laugh filling our home.\n\n" +
      "Thank you for making 2026 the most beautiful year of my life. " +
      "I can't wait to love you through every single day of 2027. 💖",
    wishes: [
      "🌸 Endless reasons to smile",
      "🏡 A home full of love and laughter",
      "🗺️ New places to explore, together",
      "🌿 Good health and peace of mind",
      "🌙 Sweet dreams every night (with me right next to you)",
      "💖 A husband who loves you more each day (guaranteed)",
    ],
    finale: "Now look up from your phone, Zubiya... 👀\nI'm right here.\nCome give me my first kiss of 2027. 💋",
  },

  {
    date: "2027-01-16",
    type: "wheel",
    emoji: "🥂",
    title: "Our First Date of 2027",
    teaser: "Pick our first date of the year 🥂",
    intro: "2027 needs a proper first date! 🥂 Spin to choose it.",
    options: ["Candle-light dinner 🕯️", "Long drive 🚗", "Movie night 🎬", "Street food date 🌮", "Sunset walk 🌅", "Ice-cream run 🍦", "Cook together 🍳", "Stay in & cuddle 🛋️"],
    result: "Our first date of 2027: {x}. It's a promise! 💍",
    cta: "Call me and let's pick the day 🗓️",
  },

  {
    date: "2027-01-02",
    type: "shayari",
    emoji: "✨",
    title: "Hazaron Khwahishen",
    teaser: "A thousand wishes, all about you ✨",
    intro: "Ghalib's most famous couplet, for the start of our new year. 📜",
    lines: [
      { ur: "ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے", ro: "Hazaron khwahishen aisi ki har khwahish pe dam nikle" },
      { ur: "بہت نکلے مرے ارمان لیکن پھر بھی کم نکلے", ro: "Bahut nikle mere armaan lekin phir bhi kam nikle" },
    ],
    poet: "Mirza Ghalib",
    meaning: "A thousand desires, each one worth dying for. Many of my wishes came true, yet still they felt too few.",
    note: "I have a thousand wishes too, and every one of them has your name in it. 😌\n\nSome I can write here... the others I'll whisper to you tonight. 🤫",
    cta: "Want to hear the other wishes? Come closer tonight 😏",
  },

  {
    date: "2027-01-03",
    type: "cards",
    emoji: "🙊",
    title: "Truth Cards",
    teaser: "Questions you'll have to answer... honestly 🙊",
    intro: "Truth only. No lying, no skipping. Answer each one... on a call with me. 📞",
    cards: [
      "When did you first realise you liked me? 💭",
      "What's the most romantic thing I've ever done for you?",
      "Which picture of me is your favourite, and why? 📸",
      "What do you love most about the way I hold you? 🫂",
      "What's one thing you've never told me but want to? 🤫",
      "Describe our perfect lazy Sunday together. ☀️",
      "Where's your favourite place for me to kiss you? 😏",
      "Final truth: how much do you miss me right now? Call me and say it. ❤️",
    ],
    cta: "Time to answer all 8... on a call 📞",
  },

  {
    date: "2027-01-04",
    type: "hold",
    emoji: "🫂",
    title: "A Virtual Hug",
    teaser: "Something warm for a cold day 🫂",
    intro: "Need a hug? Press and hold the heart until it's full. 🤗",
    message:
      "There. That was a long, tight hug from me. 🫂\n\n" +
      "The kind where I rest my chin on your head and don't let go. Come and collect the real one. I'll be waiting with open arms.",
    cta: "Still need more hugs? Call me 🤗",
  },

  {
    date: "2027-01-05",
    type: "shayari",
    emoji: "🍃",
    title: "Patta Patta Boota Boota",
    teaser: "Even the leaves know this secret 🍃",
    intro: "Mir Taqi Mir, on a love that everyone can see. 📜",
    lines: [
      { ur: "پتا پتا بوٹا بوٹا حال ہمارا جانے ہے", ro: "Patta patta boota boota haal hamara jaane hai" },
      { ur: "جانے نہ جانے گل ہی نہ جانے باغ تو سارا جانے ہے", ro: "Jaane na jaane gul hi na jaane, baagh to saara jaane hai" },
    ],
    poet: "Mir Taqi Mir",
    meaning: "Every leaf and every plant knows the state of my heart. Only the flower doesn't know, though the whole garden does.",
    note: "The whole world can see how crazy I am about you: my friends, my family, even strangers.\n\nSo let me make sure the flower knows too: I love you, Zeba. Madly. 🌹",
  },

  {
    date: "2027-01-06",
    type: "jar",
    emoji: "🍯",
    title: "Things I'm Crazy About",
    teaser: "The jar is full again 🫙",
    intro: "The jar is back, with 15 new notes. A little more... specific this time. 😏",
    notes: [
      "The way you bite your lip when you're thinking. 😮‍💨",
      "Your perfume on my clothes after you hug me.",
      "How you get shy when I compliment you. ☺️",
      "Your voice when you've just woken up.",
      "The way you fix my collar before I leave.",
      "Your hand on my arm when we walk together.",
      "The little sound you make when you laugh too hard. 😂",
      "How you steal my blanket and then say I'm the problem.",
      "The way you say my name when you want something. 😏",
      "Your eyes in candlelight. 🕯️",
      "When you lean on my shoulder in the car.",
      "How you dress up and pretend it's not for me. 💃",
      "The goodnight kiss that turns into five. 💋",
      "How safe I feel with you.",
      "That you chose me. I still can't believe it. 💍",
    ],
    cta: "Which one made you blush? Tell me 😘",
  },

  {
    date: "2027-01-07",
    type: "shayari",
    emoji: "🌸",
    title: "Chupke Se Bahaar",
    teaser: "Faiz wrote this for nights like tonight 🌙",
    intro: "One of the most beautiful lines Faiz ever wrote. 📜",
    lines: [
      { ur: "رات یوں دل میں تری کھوئی ہوئی یاد آئی", ro: "Raat yun dil mein teri khoi hui yaad aayi" },
      { ur: "جیسے ویرانے میں چپکے سے بہار آ جائے", ro: "Jaise veerane mein chupke se bahaar aa jaaye" },
    ],
    poet: "Faiz Ahmad Faiz",
    meaning: "Last night your memory drifted into my heart, the way spring quietly arrives in a deserted place.",
    note: "This is what you do to me, Begum. One thought of you in the middle of a long day, and suddenly everything blooms. 🌸\n\nThink of me tonight. I'll be thinking of you.",
    cta: "Thinking of me? Prove it, call me 🌙",
  },

  {
    date: "2027-01-08",
    type: "quiz",
    emoji: "🏆",
    title: "Who's More Likely To...?",
    teaser: "A quiz about us... who wins? 🏆",
    intro: "Five questions. Be honest... I'll know if you're not. 😜",
    questions: [
      { q: "Who's more likely to fall asleep during a movie?", options: ["Sahil", "Zeba"], answer: 0,
        note: "Guilty. But only because your shoulder is so comfy. 😴" },
      { q: "Who's more likely to say 'I love you' first in the morning?", options: ["Sahil", "Zeba"], answer: 0,
        note: "Tomorrow morning, watch me. ☀️" },
      { q: "Who's more likely to steal the blanket?", options: ["Sahil", "Zeba"], answer: 1,
        note: "Don't even try to deny it. 😂" },
      { q: "Who's more likely to get jealous?", options: ["Sahil", "Zeba"], answer: 0,
        note: "When someone looks at you too long? Every time. 😤" },
      { q: "Who's more likely to call first after reading this?", options: ["Sahil", "Zeba"], answer: 1,
        note: "Prove me right. 📞😘" },
    ],
    resultMessage: "The score doesn't matter. What matters: you call me in the next 5 minutes. 😉",
  },

  {
    date: "2027-01-09",
    type: "gift",
    emoji: "🛁",
    title: "A Saturday Treat",
    teaser: "A Saturday treat just for you 🎁",
    intro: "Another present is waiting for you... tap to unwrap! 🎀",
    reveal: {
      title: "Spa Night by Sahil 🛁",
      text: "Tonight I'm your personal spa. Candles, soft music, a long massage and your favourite face mask (I'll even wear one too 🙈). Just relax, Begum. I'll take care of everything.",
      coupon: "Valid: tonight · Includes: massage, candles & cuddles",
    },
  },

  {
    date: "2027-01-10",
    type: "scratch",
    emoji: "💍",
    title: "Happy 2 Months!",
    teaser: "A very special date 💍",
    intro: "Today is special. Scratch to see why... 💍",
    hidden: "Happy 2 Months,\nBegum! 💍",
    message:
      "Two months as your husband. 💖\n" +
      "60 days of good mornings, late-night talks, and falling more in love with you. " +
      "Thank you for making me the happiest man alive. Tonight, let's celebrate, just the two of us. 🥂",
    cta: "Happy anniversary, jaan. Call me 💍",
  },

  {
    date: "2027-01-11",
    type: "shayari",
    emoji: "💘",
    title: "Beemaar Ka Haal",
    teaser: "Ghalib's cure for a lovesick heart 💘",
    intro: "Ghalib, on the effect one look can have. 📜",
    lines: [
      { ur: "ان کے دیکھے سے جو آ جاتی ہے منہ پر رونق", ro: "Un ke dekhe se jo aa jaati hai munh par raunaq" },
      { ur: "وہ سمجھتے ہیں کہ بیمار کا حال اچھا ہے", ro: "Woh samajhte hain ki beemaar ka haal achchha hai" },
    ],
    poet: "Mirza Ghalib",
    meaning: "Just one look from her brings a glow to my face, so she believes this lovesick man is doing fine.",
    note: "Every time you look at me, my face lights up, and you think I'm okay.\n\nThe truth? I'm hopelessly lovesick for you, and I never want to be cured. 😌💘",
    cta: "Only one cure: your voice. Call me 📞",
  },

  {
    date: "2027-01-12",
    type: "coupons",
    emoji: "😏",
    title: "Shy Coupons",
    teaser: "Coupons rated 'shy' 🙈",
    intro: "Handle with care. Redeem only when you're feeling a little... brave. 😏",
    coupons: [
      { emoji: "🕯️", title: "A candle-light night in", desc: "Lights off, candles on, phones away." },
      { emoji: "💋", title: "One kiss, wherever you want", desc: "Your choice. I don't argue." },
      { emoji: "👑", title: "You're the boss for 1 hour", desc: "Whatever you say, I do. (Almost.) 😇" },
      { emoji: "🛁", title: "A relaxing bath, prepared by me", desc: "Rose petals included. 🌹" },
      { emoji: "💃", title: "A slow dance in the kitchen", desc: "Any song, any time." },
      { emoji: "🌙", title: "A no-sleep talk night", desc: "Talk, cuddle, repeat until sunrise." },
    ],
  },

  {
    date: "2027-01-13",
    type: "shayari",
    emoji: "🔥",
    title: "Aag Ka Dariya",
    teaser: "A river of fire... 🔥",
    intro: "Jigar Moradabadi's famous warning about love. 📜",
    lines: [
      { ur: "یہ عشق نہیں آساں بس اتنا سمجھ لیجے", ro: "Ye ishq nahin aasaan, bas itna samajh lijiye" },
      { ur: "اک آگ کا دریا ہے اور ڈوب کے جانا ہے", ro: "Ik aag ka dariya hai aur doob ke jaana hai" },
    ],
    poet: "Jigar Moradabadi",
    meaning: "Understand this much: love is not easy. It is a river of fire, and you have to drown in it to cross.",
    note: "If loving you is a river of fire, then I'm happily drowning in it every single day. 🔥\n\nAnd I'd jump in again without thinking twice.",
    cta: "Come drown with me 😘📞",
  },

  {
    date: "2027-01-14",
    type: "letter",
    emoji: "📜",
    title: "Things I Want To Do With You",
    teaser: "A list of plans, all with you 📝",
    text:
      "My jaan,\n\nHere are 12 things I want to do with you this year:\n\n" +
      "1. Watch the sunrise together from somewhere new. 🌅\n" +
      "2. Take a trip, just the two of us. ✈️\n" +
      "3. Cook a disaster dinner and laugh all the way through it.\n" +
      "4. Dance in the rain, and catch a cold together. 🌧️\n" +
      "5. Fill a whole album with our photos. 📸\n" +
      "6. Learn one Urdu ghazal by heart, just for you.\n" +
      "7. Have a real picnic, with a basket and everything. 🧺\n" +
      "8. Stay up all night talking, like we did at the start.\n" +
      "9. Write each other letters, on paper. ✉️\n" +
      "10. Plan our dream home, corner by corner. 🏡\n" +
      "11. Hold your hand in every new place we see.\n" +
      "12. Fall in love with you a little more every single day.\n\n" +
      "Which one first? You choose. 💖",
    cta: "Call me and pick number one ☝️",
  },

  {
    date: "2027-01-15",
    type: "wheel",
    emoji: "🗓️",
    title: "Weekend Plan Wheel",
    teaser: "Our weekend is in your hands 🎡",
    intro: "Spin to decide our weekend plan! Wherever it lands, I'm in. 🎡",
    options: ["Breakfast date ☕", "Shopping together 🛍️", "Movie marathon 🍿", "Visit family 👨‍👩‍👧", "Lazy day in bed 🛌", "Long walk & chai 🚶", "A new restaurant 🍽️", "Surprise me! 🎁"],
    result: "This weekend: {x}. Deal! 🤝",
    cta: "Call me and let's lock it in 🔒",
  },
];
