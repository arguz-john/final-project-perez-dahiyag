/* =========================================================
   REAR STUDIO: script.js
   One file for every page. It checks which page it is on
   and only runs the code for that page.
   ========================================================= */

(function () {

  /* -------------------------------------------------------
     1. SHARED SIZE LIST (Maraming sizes + 3D sticker badges)
     ------------------------------------------------------- */
  const PRESETS = [
    { id: "poster",        name: "Poster",              short: "POS",   cat: "Print",         width: 1200, height: 1600, grad: "linear-gradient(135deg, #10b981, #0284c7)" },
    { id: "slide",         name: "Presentation Slide",  short: "16:9",  cat: "Presentations", width: 1280, height: 720,  grad: "linear-gradient(135deg, #f59e0b, #ea580c)" },
    { id: "square",        name: "Square Post",         short: "1:1",   cat: "Social media",  width: 1080, height: 1080, grad: "linear-gradient(135deg, #ec4899, #8b5cf6)" },
    { id: "story",         name: "Story / Reel",        short: "9:16",  cat: "Social media",  width: 1080, height: 1920, grad: "linear-gradient(135deg, #a855f7, #ec4899)" },
    { id: "certificate",   name: "Certificate",         short: "CERT",  cat: "Print",         width: 1123, height: 794,  grad: "linear-gradient(135deg, #2563eb, #06b6d4)" },
    { id: "ig-portrait",   name: "Instagram Post (4:5)",short: "4:5",   cat: "Social media",  width: 1080, height: 1350, grad: "linear-gradient(135deg, #f97316, #ec4899)" },
    { id: "fb-post",       name: "Facebook Post",       short: "FB",    cat: "Social media",  width: 1200, height: 630,  grad: "linear-gradient(135deg, #1d4ed8, #38bdf8)" },
    { id: "fb-cover",      name: "Facebook Cover",      short: "COV",   cat: "Social media",  width: 1640, height: 924,  grad: "linear-gradient(135deg, #0ea5e9, #6366f1)" },
    { id: "yt-thumb",      name: "YouTube Thumbnail",   short: "YT",    cat: "Videos",        width: 1280, height: 720,  grad: "linear-gradient(135deg, #ef4444, #f97316)" },
    { id: "video-1080p",   name: "Landscape Video",     short: "1080p", cat: "Videos",        width: 1920, height: 1080, grad: "linear-gradient(135deg, #e879f9, #9333ea)" },
    { id: "doc-a4",        name: "Document (A4)",       short: "A4",    cat: "Docs",          width: 794,  height: 1123, grad: "linear-gradient(135deg, #4f46e5, #06b6d4)" },
    { id: "doc-letter",    name: "Document (Letter)",   short: "LTR",   cat: "Docs",          width: 816,  height: 1056, grad: "linear-gradient(135deg, #2563eb, #38bdf8)" },
    { id: "flyer-a4",      name: "Flyer (A4)",          short: "FLY",   cat: "Print",         width: 794,  height: 1123, grad: "linear-gradient(135deg, #8b5cf6, #d946ef)" },
    { id: "poster-a3",     name: "Poster (A3)",         short: "A3",    cat: "Print",         width: 1123, height: 1587, grad: "linear-gradient(135deg, #0d9488, #2563eb)" },
    { id: "business-card", name: "Business Card",       short: "CARD",  cat: "Print",         width: 1050, height: 600,  grad: "linear-gradient(135deg, #6366f1, #a855f7)" },
    { id: "logo",          name: "Logo Square",         short: "CO",    cat: "Websites",      width: 1000, height: 1000, grad: "linear-gradient(135deg, #0284c7, #2563eb)" },
    { id: "web-desktop",   name: "Website Desktop",     short: "WEB",   cat: "Websites",      width: 1440, height: 900,  grad: "linear-gradient(135deg, #3b82f6, #1d4ed8)" },
    { id: "web-banner",    name: "Hero Banner",         short: "BAN",   cat: "Websites",      width: 1920, height: 600,  grad: "linear-gradient(135deg, #7c3aed, #2563eb)" }
  ];

  const SIZE_CATEGORIES = [
    "For you",
    "Social media",
    "Presentations",
    "Print",
    "Docs",
    "Videos",
    "Websites"
  ];

  const DEFAULT_PRESET_ID = "square";

  function findPreset(id) {
    return PRESETS.find(function (p) { return p.id === id; });
  }

  /* ---------- Ready-made templates ---------- */
  const TEMPLATES = [
    { id: "science-fair", name: "Science Fair", size: "poster", hot: 1,
      bg: ["#0b2a5b", "#2f7bff"], pat: { color: "rgba(255,255,255,.18)" },
      els: [
        { k: "c", x: .78, y: .2, r: .22, f: "#ffc83d", o: .9 },
        { k: "s", x: .78, y: .2, r: .12, f: "#fff" },
        { k: "c", x: .2, y: .78, r: .14, f: "#fff", o: .15 },
        { k: "r", x: .1, y: .45, w: .8, h: .01, f: "#fff" },
        { k: "t", x: .1, y: .58, s: .11, f: "#fff", v: "SCIENCE" },
        { k: "t", x: .1, y: .68, s: .11, f: "#ffc83d", v: "FAIR" },
        { k: "t", x: .1, y: .82, s: .04, f: "#dbe8ff", v: "Friday at the school gym", b: 0 }
      ] },
    { id: "book-report", name: "Book Report", size: "slide", hot: 1,
      bg: "#f3f7ff",
      els: [
        { k: "r", x: 0, y: 0, w: .38, h: 1, f: "#1d5fd6" },
        { k: "c", x: .19, y: .5, r: .3, f: "#fff", o: .2 },
        { k: "s", x: .19, y: .5, r: .16, f: "#ffc83d" },
        { k: "t", x: .44, y: .42, s: .07, f: "#0b2a5b", v: "Book Report" },
        { k: "r", x: .44, y: .5, w: .2, h: .012, f: "#1d5fd6" },
        { k: "t", x: .44, y: .62, s: .03, f: "#4f5f7d", v: "Your name, class and date", b: 0 }
      ] },
    { id: "daily-quote", name: "Daily Quote", size: "square", hot: 1,
      bg: "#ffc83d",
      els: [
        { k: "c", x: .85, y: .15, r: .28, f: "#1d5fd6" },
        { k: "c", x: .1, y: .95, r: .2, f: "#fff", o: .5 },
        { k: "t", x: .1, y: .5, s: .1, f: "#0b2a5b", v: "Dream big," },
        { k: "t", x: .1, y: .64, s: .1, f: "#0b2a5b", v: "start small." },
        { k: "t", x: .1, y: .88, s: .04, f: "#0b2a5b", v: "@yourclub", b: 0 }
      ] },
    { id: "event-story", name: "School Fiesta", size: "story", hot: 1,
      bg: ["#00b894", "#0b7a75"],
      els: [
        { k: "c", x: .5, y: .3, r: .34, f: "#fff", o: .15 },
        { k: "c", x: .5, y: .3, r: .2, f: "#ffc83d" },
        { k: "t", x: .5, y: .62, s: .12, f: "#fff", v: "SCHOOL", a: "m" },
        { k: "t", x: .5, y: .72, s: .12, f: "#fff", v: "FIESTA", a: "m" },
        { k: "r", x: .2, y: .8, w: .6, h: .005, f: "#fff" },
        { k: "t", x: .5, y: .87, s: .05, f: "#fff", v: "Dec 12 at 3 PM", a: "m", b: 0 }
      ] },
    { id: "reading-week", name: "Reading Week", size: "poster",
      bg: ["#ffd9e8", "#fff1c9"],
      els: [
        { k: "r", x: 0, y: .6, w: 1, h: .4, f: "#1d5fd6" },
        { k: "c", x: .5, y: .3, r: .22, f: "#ff7aa8" },
        { k: "s", x: .5, y: .3, r: .1, f: "#fff" },
        { k: "t", x: .5, y: .72, s: .13, f: "#fff", v: "READING", a: "m" },
        { k: "t", x: .5, y: .83, s: .13, f: "#ffc83d", v: "WEEK", a: "m" },
        { k: "t", x: .5, y: .93, s: .05, f: "#fff", v: "Read. Share. Grow.", a: "m", b: 0 }
      ] },
    { id: "project-pitch", name: "Project Pitch", size: "slide",
      bg: ["#0b2a5b", "#1d5fd6"], pat: { color: "rgba(255,255,255,.1)", type: "grid" },
      els: [
        { k: "c", x: .88, y: .78, r: .28, f: "#2f7bff", o: .6 },
        { k: "c", x: .95, y: .2, r: .12, f: "#ffc83d", o: .9 },
        { k: "r", x: .08, y: .2, w: .012, h: .45, f: "#ffc83d" },
        { k: "t", x: .12, y: .42, s: .075, f: "#fff", v: "Project Pitch" },
        { k: "t", x: .12, y: .56, s: .032, f: "#dbe8ff", v: "Your big idea in one sentence", b: 0 }
      ] },
    { id: "club-recruitment", name: "Club Recruitment", size: "square",
      bg: ["#7b5cff", "#2f7bff"], pat: { color: "rgba(255,255,255,.2)" },
      els: [
        { k: "s", x: .5, y: .28, r: .2, f: "#ffc83d" },
        { k: "t", x: .5, y: .64, s: .1, f: "#fff", v: "JOIN US!", a: "m" },
        { k: "t", x: .5, y: .76, s: .045, f: "#fff", v: "Robotics Club, Room 12", a: "m", b: 0 },
        { k: "r", x: .3, y: .84, w: .4, h: .08, rx: .02, f: "#fff" },
        { k: "t", x: .5, y: .895, s: .04, f: "#1d5fd6", v: "Sign up today", a: "m" }
      ] },
    { id: "certificate", name: "Certificate", size: "certificate",
      bg: "#fffdf5",
      els: [
        { k: "r", x: .03, y: .05, w: .94, h: .9, f: "#1d5fd6" },
        { k: "r", x: .037, y: .065, w: .926, h: .87, f: "#fffdf5" },
        { k: "t", x: .5, y: .32, s: .07, f: "#0b2a5b", v: "CERTIFICATE", a: "m" },
        { k: "t", x: .5, y: .44, s: .03, f: "#4f5f7d", v: "of Achievement", a: "m", b: 0 },
        { k: "t", x: .5, y: .62, s: .06, f: "#1d5fd6", v: "Your Name", a: "m" },
        { k: "r", x: .35, y: .66, w: .3, h: .004, f: "#0b2a5b" },
        { k: "s", x: .5, y: .82, r: .07, f: "#ffc83d" }
      ] }
  ];

  /* ---------- 92 more templates (so the studio panel has 100) ---------- */
  const TPL_THEMES = {
    navy:   { bg: ["#0b2a5b", "#2f7bff"], pat: "rgba(255,255,255,.16)", ink: "#ffffff", sub: "#dbe8ff", acc: "#ffc83d", onAcc: "#0b2a5b", dark: "#0b2a5b" },
    sun:    { bg: "#ffc83d", ink: "#0b2a5b", sub: "#3a4a6b", acc: "#1d5fd6", onAcc: "#ffffff", dark: "#0b2a5b" },
    mint:   { bg: ["#00b894", "#0b7a75"], ink: "#ffffff", sub: "#e6fff8", acc: "#ffc83d", onAcc: "#0b3d36", dark: "#065f46" },
    grape:  { bg: ["#7b5cff", "#2f7bff"], pat: "rgba(255,255,255,.2)", ink: "#ffffff", sub: "#ece6ff", acc: "#ffc83d", onAcc: "#3b2a8c", dark: "#3b2a8c" },
    rose:   { bg: ["#ffd9e8", "#fff1c9"], ink: "#7a1f4a", sub: "#8a4b6a", acc: "#ff7aa8", onAcc: "#5a0f33", dark: "#7a1f4a" },
    paper:  { bg: "#f3f7ff", ink: "#0b2a5b", sub: "#4f5f7d", acc: "#1d5fd6", onAcc: "#ffffff", dark: "#0b2a5b" },
    coral:  { bg: ["#ff6b6b", "#ff9f43"], ink: "#ffffff", sub: "#fff3e6", acc: "#0b2a5b", onAcc: "#ffffff", dark: "#9a2c2c" },
    night:  { bg: ["#111827", "#312e81"], pat: "rgba(255,255,255,.08)", patType: "grid", ink: "#ffffff", sub: "#c7d2fe", acc: "#fbbf24", onAcc: "#1e1b4b", dark: "#1e1b4b" },
    forest: { bg: ["#14532d", "#16a34a"], ink: "#ffffff", sub: "#dcfce7", acc: "#fde047", onAcc: "#14532d", dark: "#14532d" },
    cream:  { bg: "#fffdf5", ink: "#3b2a1a", sub: "#7a6650", acc: "#d97706", onAcc: "#ffffff", dark: "#3b2a1a" },
    ocean:  { bg: ["#0ea5e9", "#1d4ed8"], pat: "rgba(255,255,255,.14)", ink: "#ffffff", sub: "#e0f2fe", acc: "#ffffff", onAcc: "#0b2a5b", dark: "#0c3b8f" },
    blush:  { bg: "#fdf2f8", ink: "#831843", sub: "#9d4a6e", acc: "#ec4899", onAcc: "#ffffff", dark: "#831843" }
  };

  // [name, size, theme, layout, "LINE 1|LINE 2", subtitle]
  const EXTRA_TEMPLATE_ROWS = [
    // Posters
    ["Spelling Bee", "poster", "grape", "bold", "SPELLING|BEE", "Grade 4 and 5 finals"],
    ["Math Olympiad", "poster", "navy", "badge", "MATH|OLYMPIAD", "Register by Friday"],
    ["Earth Day", "poster", "forest", "bold", "EARTH|DAY", "Plant. Recycle. Repeat."],
    ["Art Exhibit", "poster", "cream", "frame", "ART|EXHIBIT", "Student works on display"],
    ["Sports Fest", "poster", "coral", "stripes", "SPORTS|FEST", "Bring your team spirit"],
    ["Foundation Day", "poster", "ocean", "badge", "FOUNDATION|DAY", "Celebrating our school"],
    ["Bake Sale", "poster", "rose", "card", "BAKE|SALE", "Proceeds support the library"],
    ["Career Talk", "poster", "paper", "split", "CAREER|TALK", "Meet local professionals"],
    ["Movie Night", "poster", "night", "bold", "MOVIE|NIGHT", "Popcorn is on us"],
    ["Clean-Up Drive", "poster", "mint", "band", "CLEAN-UP|DRIVE", "Saturday, 7 AM"],
    ["Quiz Bee", "poster", "sun", "stripes", "QUIZ|BEE", "Test your brain"],
    ["Book Fair", "poster", "blush", "confetti", "BOOK|FAIR", "Find your next story"],
    ["Lost and Found", "poster", "paper", "frame", "LOST &|FOUND", "Ask at the front office"],
    ["Blood Drive", "poster", "coral", "badge", "BLOOD|DRIVE", "Give a little, save a lot"],
    ["Talent Show", "poster", "grape", "confetti", "TALENT|SHOW", "Auditions open now"],
    ["Nutrition Month", "poster", "forest", "split", "NUTRITION|MONTH", "Eat well, learn well"],
    ["Buwan ng Wika", "poster", "ocean", "band", "BUWAN NG|WIKA", "Wikang Filipino"],
    ["Graduation Day", "poster", "night", "frame", "GRADUATION|DAY", "Class of 2027"],
    ["Fun Run", "poster", "sun", "bold", "FUN|RUN", "5K around the campus"],
    ["Science Expo", "poster", "navy", "split", "SCIENCE|EXPO", "Experiments and demos"],
    // Slides
    ["Group Report", "slide", "navy", "split", "GROUP|REPORT", "Members and topic"],
    ["Lab Report", "slide", "paper", "band", "LAB|REPORT", "Hypothesis, method, results"],
    ["History Timeline", "slide", "cream", "stripes", "HISTORY|TIMELINE", "Key events and dates"],
    ["Thesis Defense", "slide", "night", "bold", "THESIS|DEFENSE", "Your research title here"],
    ["About Me", "slide", "mint", "badge", "ABOUT|ME", "Name, hobbies and goals"],
    ["Book Review", "slide", "rose", "split", "BOOK|REVIEW", "Title, author, rating"],
    ["Math Lesson", "slide", "ocean", "frame", "MATH|LESSON", "Today's topic"],
    ["Field Trip Recap", "slide", "sun", "card", "FIELD TRIP|RECAP", "What we saw and learned"],
    ["Research Findings", "slide", "grape", "bold", "RESEARCH|FINDINGS", "Key takeaways"],
    ["Weekly Update", "slide", "coral", "band", "WEEKLY|UPDATE", "Wins, tasks and next steps"],
    ["Meet the Team", "slide", "blush", "split", "MEET THE|TEAM", "Roles and contact"],
    ["Health Class", "slide", "forest", "stripes", "HEALTH|CLASS", "Stay active, stay safe"],
    ["Business Plan", "slide", "paper", "bold", "BUSINESS|PLAN", "Problem, solution, market"],
    ["Geography Quiz", "slide", "navy", "confetti", "GEOGRAPHY|QUIZ", "Name that country"],
    ["Poetry Reading", "slide", "cream", "card", "POETRY|READING", "Verses and voices"],
    ["Climate Report", "slide", "ocean", "badge", "CLIMATE|REPORT", "Causes and solutions"],
    ["Student Council", "slide", "grape", "frame", "STUDENT|COUNCIL", "Plans for the year"],
    ["Thank You", "slide", "sun", "bold", "THANK|YOU!", "Questions are welcome"],
    ["Agenda", "slide", "night", "stripes", "TODAY'S|AGENDA", "Topics we will cover"],
    ["Case Study", "slide", "mint", "split", "CASE|STUDY", "Background and analysis"],
    // Square posts
    ["Motivation Monday", "square", "sun", "bold", "MOTIVATION|MONDAY", "Start the week strong"],
    ["Happy Birthday", "square", "rose", "confetti", "HAPPY|BIRTHDAY", "Make a wish!"],
    ["Study Tips", "square", "paper", "card", "STUDY|TIPS", "Small habits, big grades"],
    ["Club Announcement", "square", "grape", "badge", "CLUB|NEWS", "Meeting this Friday"],
    ["Fun Fact", "square", "ocean", "frame", "FUN|FACT", "Did you know?"],
    ["Weekend Vibes", "square", "coral", "confetti", "WEEKEND|VIBES", "Rest. Recharge. Repeat."],
    ["Thank You Teacher", "square", "blush", "card", "THANK YOU|TEACHER", "For every lesson"],
    ["Now Hiring", "square", "navy", "split", "NOW|HIRING", "Join our team"],
    ["Quote Night", "square", "night", "frame", "STAY|CURIOUS", "Ask. Learn. Share."],
    ["Sale Today", "square", "coral", "bold", "BIG|SALE", "Today only"],
    ["Meet Our Member", "square", "mint", "badge", "MEET OUR|MEMBER", "Member of the month"],
    ["Grand Opening", "square", "cream", "frame", "GRAND|OPENING", "Come celebrate with us"],
    ["Poll Time", "square", "grape", "stripes", "POLL|TIME", "Vote in the comments"],
    ["Reminder", "square", "sun", "band", "REMINDER", "Submit before Friday"],
    ["Congrats Grad", "square", "forest", "confetti", "CONGRATS|GRAD!", "You did it"],
    ["Tutoring Open", "square", "paper", "bold", "FREE|TUTORING", "After class, Room 5"],
    ["Giveaway", "square", "rose", "badge", "GIVEAWAY", "Follow and share to win"],
    ["New Arrival", "square", "ocean", "split", "NEW|ARRIVAL", "Now available"],
    ["Good Vibes", "square", "blush", "bold", "GOOD|VIBES", "Only good vibes today"],
    ["Team Spirit", "square", "navy", "stripes", "TEAM|SPIRIT", "Go go go!"],
    // Stories
    ["Event Reminder", "story", "grape", "badge", "EVENT|TODAY", "See you at 3 PM"],
    ["Study Break", "story", "mint", "bold", "STUDY|BREAK", "Stretch. Snack. Smile."],
    ["Poll of the Day", "story", "sun", "card", "POLL OF|THE DAY", "Tap to vote"],
    ["Countdown", "story", "night", "bold", "3 DAYS|TO GO", "Mark your calendar"],
    ["Tip of the Day", "story", "rose", "frame", "TIP OF|THE DAY", "Plan your week on Sunday"],
    ["Swipe Up", "story", "ocean", "stripes", "SWIPE|UP", "More inside"],
    ["Behind the Scenes", "story", "coral", "confetti", "BEHIND THE|SCENES", "A peek at our work"],
    ["Question Box", "story", "paper", "band", "ASK ME|ANYTHING", "Drop your questions"],
    ["Shoutout", "story", "blush", "badge", "SHOUT|OUT!", "You are awesome"],
    ["Meet and Greet", "story", "forest", "split", "MEET AND|GREET", "New members welcome"],
    ["Weekend Plans", "story", "cream", "frame", "WEEKEND|PLANS", "What are you up to?"],
    ["Big News", "story", "navy", "bold", "BIG|NEWS", "Stay tuned"],
    // Certificates
    ["Honor Roll", "certificate", "cream", "frame", "HONOR|ROLL", "Presented to Your Name"],
    ["Best in Math", "certificate", "paper", "band", "BEST IN|MATH", "Presented to Your Name"],
    ["Perfect Attendance", "certificate", "sun", "frame", "PERFECT|ATTENDANCE", "Awarded to Your Name"],
    ["Participation", "certificate", "rose", "card", "PARTICIPATION|AWARD", "Thank you, Your Name"],
    ["Leadership Award", "certificate", "navy", "frame", "LEADERSHIP|AWARD", "Presented to Your Name"],
    ["Reading Champion", "certificate", "mint", "band", "READING|CHAMPION", "Awarded to Your Name"],
    ["Art Excellence", "certificate", "blush", "frame", "ART|EXCELLENCE", "Presented to Your Name"],
    ["Sports Medal", "certificate", "night", "card", "SPORTS|MEDAL", "Awarded to Your Name"],
    // Other sizes
    ["Open Enrollment", "ig-portrait", "ocean", "split", "OPEN|ENROLLMENT", "Apply this month"],
    ["Student Spotlight", "ig-portrait", "rose", "badge", "STUDENT|SPOTLIGHT", "Meet this week's star"],
    ["Weekly Schedule", "ig-portrait", "paper", "card", "WEEKLY|SCHEDULE", "Classes and events"],
    ["Event Invite", "fb-post", "grape", "bold", "YOU'RE|INVITED", "Saturday at 4 PM"],
    ["Fundraiser", "fb-post", "mint", "band", "FUND|RAISER", "Every peso counts"],
    ["School News", "fb-post", "sun", "stripes", "SCHOOL|NEWS", "Latest updates"],
    ["Tutorial Time", "yt-thumb", "coral", "bold", "HOW TO|STUDY", "5 easy steps"],
    ["Vlog Day", "yt-thumb", "night", "confetti", "DAY IN|MY LIFE", "School edition"],
    ["Open House", "flyer-a4", "cream", "frame", "OPEN|HOUSE", "Visit our campus"],
    ["Volunteer Today", "flyer-a4", "forest", "bold", "VOLUNTEER|TODAY", "Help your community"],
    ["Student Card", "business-card", "navy", "split", "STUDENT|CARD", "Your name, grade and section"],
    ["Club Officer", "business-card", "paper", "band", "CLUB|OFFICER", "Your name and contact"],
    // Resumes
    ["Clean Resume", "doc-a4", "paper", "split", "YOUR|NAME", "Grade 12 student, Bukidnon"],
    ["Modern Resume", "doc-letter", "cream", "frame", "YOUR|NAME", "Graphic designer"],
    ["Blue Profile CV", "doc-a4", "navy", "band", "CURRICULUM|VITAE", "Skills, projects, contact"],
    ["Creative CV", "doc-a4", "blush", "card", "HELLO,|I AM", "Illustrator and writer"],
    ["Student Resume", "doc-letter", "mint", "stripes", "STUDENT|RESUME", "Awards and activities"],
    ["Simple CV", "doc-a4", "sun", "bold", "MY|CV", "Education and experience"],
    // Banners
    ["Sale Banner", "web-banner", "coral", "bold", "MEGA|SALE", "Up to 50% off this week"],
    ["Event Banner", "web-banner", "night", "stripes", "LIVE|EVENT", "Join us this Saturday"],
    ["Welcome Banner", "web-banner", "ocean", "band", "WELCOME|BACK", "A new school year starts"],
    ["Channel Cover", "fb-cover", "grape", "bold", "MY|CHANNEL", "New videos every week"],
    ["Page Cover", "fb-cover", "sun", "split", "OPEN|DAILY", "Visit our shop today"],
    ["Holiday Banner", "fb-cover", "forest", "frame", "HAPPY|HOLIDAYS", "Season's greetings"],
    // Flyers
    ["Club Recruitment", "flyer-a4", "navy", "badge", "JOIN|THE CLUB", "Sign up at the library"],
    ["Garage Sale", "flyer-a4", "sun", "stripes", "GARAGE|SALE", "Sunday, 8 AM to 2 PM"],
    ["Fun Fair Flyer", "flyer-a4", "rose", "confetti", "FUN|FAIR", "Games, food and prizes"],
    ["Tutoring Flyer", "flyer-a4", "mint", "card", "FREE|TUTORING", "Math and science help"],
    // Cards
    ["Student Card", "business-card", "navy", "band", "ALEX|REYES", "Student council"],
    ["Designer Card", "business-card", "cream", "frame", "MAYA|CRUZ", "Graphic designer"],
    ["Shop Card", "business-card", "coral", "split", "CORNER|SHOP", "Open daily, 9 to 6"],
    ["Tutor Card", "business-card", "ocean", "bold", "JOSE|SANTOS", "Math tutor"],
  ];

  function genTemplate(row) {
    const name = row[0], size = row[1], T = TPL_THEMES[row[2]], layout = row[3];
    const lines = row[4].split("|"), sub = row[5];
    const p = findPreset(size), W = p.width, H = p.height;
    const land = W / H > 1.2, tall = H / W > 1.5, ratio = H / W;
    const starOn = T.acc === "#ffffff" ? T.dark : "#ffffff";
    const TS = land ? 0.08 : tall ? 0.14 : 0.11;
    const els = [];

    function R(x, y, w, h, f, o, rx) { els.push({ k: "r", x: x, y: y, w: w, h: h, f: f, o: o, rx: rx }); }
    function C(x, y, r, f, o) { els.push({ k: "c", x: x, y: y, r: r, f: f, o: o }); }
    function S(x, y, r, f, o) { els.push({ k: "s", x: x, y: y, r: r, f: f, o: o }); }
    function Tx(x, y, s, f, v, a, b) { els.push({ k: "t", x: x, y: y, s: s, f: f, v: v, a: a, b: b }); }

    // Title lines + subtitle stacked around the vertical centre cy. Sizes shrink so text fits availW.
    function block(x, cy, availW, align, titleColor, subColor, withSub) {
      let s = TS;
      lines.forEach(function (l) { s = Math.min(s, availW / (0.68 * l.length)); });
      const ss = Math.min(s * 0.4, availW / (0.56 * sub.length));
      const lh = s * W / H * 1.08, slh = ss * W / H;
      const total = lh * lines.length + (withSub === false ? 0 : slh * 2);
      let y = cy - total / 2 + lh * 0.8;
      const top = y - lh * 0.8;
      lines.forEach(function (l) { Tx(x, y, s, titleColor, l, align); y += lh; });
      const lastBase = y - lh, subY = lastBase + slh * 2;
      if (withSub !== false) Tx(x, subY, ss, subColor, sub, align, 0);
      return { top: top, bottom: subY, s: s, ss: ss };
    }

    if (layout === "bold") {
      C(0.9, 0.12, 0.26, T.acc, 0.9); S(0.9, 0.12, 0.12, starOn); C(0.08, 0.97, 0.2, T.ink, 0.1);
      const b = block(0.1, land ? 0.5 : tall ? 0.6 : 0.56, land ? 0.6 : 0.8, "start", T.ink, T.sub);
      R(0.1, b.top - 0.05, 0.16, 0.01, T.acc);
    } else if (layout === "split") {
      if (land) {
        R(0, 0, 0.36, 1, T.acc); C(0.18, 0.5, 0.26, "#ffffff", 0.2); S(0.18, 0.5, 0.14, starOn);
        block(0.42, 0.5, 0.5, "start", T.ink, T.sub);
      } else {
        R(0, 0, 1, 0.36, T.acc); C(0.5, 0.18, 0.15, "#ffffff", 0.2); S(0.5, 0.18, 0.08, starOn);
        block(0.5, tall ? 0.66 : 0.68, 0.84, "m", T.ink, T.sub);
      }
    } else if (layout === "card") {
      C(0.1, 0.12, 0.2, T.acc, 0.9); C(0.92, 0.9, 0.26, T.ink, 0.14);
      const top = land ? 0.14 : tall ? 0.28 : 0.24, h = land ? 0.72 : tall ? 0.44 : 0.52;
      R(0.08, top, 0.84, h, "#ffffff", 1, 0.03); S(0.5, top, 0.07, T.acc);
      block(0.5, top + h / 2 + 0.02, 0.72, "m", T.dark, "#4f5f7d");
    } else if (layout === "frame") {
      const mx = 0.04, my = 0.04 * W / H, bw = 0.012, bh = bw * W / H;
      R(mx, my, 1 - 2 * mx, 1 - 2 * my, T.acc, 1, 0.01);
      R(mx + bw, my + bh, 1 - 2 * mx - 2 * bw, 1 - 2 * my - 2 * bh, "#ffffff", 1, 0.008);
      S(0.5, land ? 0.22 : 0.2, 0.06, T.acc);
      block(0.5, land ? 0.58 : 0.56, 0.7, "m", T.dark, "#4f5f7d");
    } else if (layout === "band") {
      const bandH = land ? 0.46 : tall ? 0.3 : 0.34;
      R(0, 0, 1, bandH, T.acc);
      block(0.08, bandH / 2, 0.7, "start", T.onAcc, T.onAcc, false);
      C(0.88, bandH, 0.11, T.ink, 0.95); S(0.88, bandH, 0.06, T.acc);
      const ss = Math.min(0.04, 0.8 / (0.56 * sub.length));
      Tx(0.08, bandH + 0.14, ss, T.sub, sub, "start", 0);
      R(0, 0.94, 1, 0.06, T.acc);
    } else if (layout === "badge") {
      if (land) {
        C(0.2, 0.5, 0.38, "#ffffff", 0.12); C(0.2, 0.5, 0.3, T.acc); S(0.2, 0.5, 0.17, starOn);
        block(0.44, 0.5, 0.5, "start", T.ink, T.sub);
      } else {
        const r1 = ratio >= 1.3 ? 0.3 : 0.26, cy = ratio >= 1.3 ? 0.3 : 0.27;
        C(0.5, cy, r1, "#ffffff", 0.14); C(0.5, cy, r1 * 0.75, T.acc); S(0.5, cy, r1 * 0.4, starOn);
        block(0.5, 0.72, 0.84, "m", T.ink, T.sub);
      }
    } else if (layout === "stripes") {
      R(0, 0.8, 1, 0.07, T.acc); R(0, 0.88, 1, 0.05, T.ink, 0.5); R(0, 0.95, 1, 0.05, T.acc, 0.7);
      S(0.88, 0.14, 0.07, T.acc); C(0.78, 0.16, 0.035, T.ink, 0.25);
      R(0.08, 0.14, 0.12, 0.012, T.acc);
      block(0.08, land ? 0.45 : 0.42, 0.8, "start", T.ink, T.sub);
    } else if (layout === "confetti") {
      let seed = 0;
      for (let i = 0; i < name.length; i++) seed = (seed * 31 + name.charCodeAt(i)) % 2147483647;
      const rnd = function () { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
      const colors = [T.acc, T.ink, T.acc, T.ink];
      let placed = 0, tries = 0;
      while (placed < 16 && tries < 200) {
        tries++;
        const x = rnd(), y = rnd();
        if (x > 0.08 && x < 0.92 && y > 0.27 && y < 0.73) continue;
        const col = colors[placed % 4];
        if (placed % 3 === 0) S(x, y, 0.03 + rnd() * 0.03, col, 0.9);
        else C(x, y, 0.012 + rnd() * 0.03, col, placed % 2 ? 0.55 : 0.9);
        placed++;
      }
      block(0.5, 0.5, 0.8, "m", T.ink, T.sub);
    }

    const out = { id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), name: name, size: size, bg: T.bg, els: els };
    if (T.pat) out.pat = { color: T.pat, type: T.patType };
    return out;
  }

  const ALL_TEMPLATES = TEMPLATES.concat(EXTRA_TEMPLATE_ROWS.map(genTemplate));

  /* ---------- Recently used templates (remembered in this browser) ---------- */
  const RECENT_KEY = "rear-recent-templates";

  function getRecentIds() {
    try {
      const list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      return list.filter(function (id) { return ALL_TEMPLATES.some(function (t) { return t.id === id; }); });
    } catch (e) { return []; }
  }

  function saveRecentIds(list) {
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 12))); } catch (e) {}
  }

  function pushRecentTemplate(id) {
    saveRecentIds([id].concat(getRecentIds().filter(function (x) { return x !== id; })));
  }

  function templateSVG(t, prefix) {
    const p = findPreset(t.size) || { width: t.w, height: t.h }, W = p.width, H = p.height, m = Math.min(W, H);
    const gid = (prefix || "") + "bg-" + t.id;
    let defs = "", body = "", fill = t.bg;

    if (Array.isArray(t.bg)) {
      defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + t.bg[0] + '"/><stop offset="1" stop-color="' + t.bg[1] + '"/></linearGradient>';
      fill = "url(#" + gid + ")";
    }
    body += '<rect width="' + W + '" height="' + H + '" fill="' + fill + '"/>';

    if (t.pat) {
      const g = m / 16, c = t.pat.color;
      const mark = t.pat.type === "grid"
        ? '<path d="M' + g + ' 0H0V' + g + '" fill="none" stroke="' + c + '" stroke-width="' + g / 30 + '"/>'
        : '<circle cx="' + g / 2 + '" cy="' + g / 2 + '" r="' + g / 12 + '" fill="' + c + '"/>';
      defs += '<pattern id="' + gid + 'p" width="' + g + '" height="' + g + '" patternUnits="userSpaceOnUse">' + mark + '</pattern>';
      body += '<rect width="' + W + '" height="' + H + '" fill="url(#' + gid + 'p)"/>';
    }

    t.els.forEach(function (e) {
      const x = e.x * W, y = e.y * H;
      const paint = ' fill="' + e.f + '" fill-opacity="' + (e.o || 1) + '"';
      if (e.k === "r") {
        body += '<rect x="' + x + '" y="' + y + '" width="' + e.w * W + '" height="' + e.h * H +
          '" rx="' + (e.rx || 0) * m + '"' + paint + '/>';
      } else if (e.k === "c") {
        body += '<circle cx="' + x + '" cy="' + y + '" r="' + e.r * m + '"' + paint + '/>';
      } else if (e.k === "s") {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const a = Math.PI / 5 * i - Math.PI / 2, d = i % 2 ? e.r * m * 0.45 : e.r * m;
          pts.push((x + d * Math.cos(a)).toFixed(1) + "," + (y + d * Math.sin(a)).toFixed(1));
        }
        body += '<polygon points="' + pts.join(" ") + '"' + paint + '/>';
      } else if (e.k === "t") {
        body += '<text x="' + x + '" y="' + y + '" font-size="' + e.s * W + '" font-weight="' + (e.b === 0 ? 500 : 800) +
          '" text-anchor="' + (e.a === "m" ? "middle" : "start") +
          '" font-family="system-ui, Arial, sans-serif"' + paint + '>' + e.v + '</text>';
      }
    });

    return '<svg class="tpl-art" viewBox="0 0 ' + W + " " + H + '" style="aspect-ratio:' + W + "/" + H +
      '" role="img" aria-label="' + t.name + ' template" xmlns="http://www.w3.org/2000/svg"><defs>' + defs + "</defs>" + body + "</svg>";
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function makeStickerIcon(preset) {
    const badge = el("span", "sticker-3d", preset.short);
    badge.style.setProperty("--sticker-grad", preset.grad || "linear-gradient(135deg, #1d5fd6, #2f7bff)");
    return badge;
  }

  function addScroller(row) {
    const wrap = row.parentNode;
    const prev = el("button", "row-arrow row-prev", "\u2039");
    const next = el("button", "row-arrow row-next", "\u203A");
    prev.type = "button";
    next.type = "button";
    prev.setAttribute("aria-label", "Scroll left");
    next.setAttribute("aria-label", "Scroll right");

    prev.addEventListener("click", function () {
      row.scrollBy({ left: -row.clientWidth * 0.8, behavior: "smooth" });
    });
    next.addEventListener("click", function () {
      row.scrollBy({ left: row.clientWidth * 0.8, behavior: "smooth" });
    });

    function update() {
      const max = row.scrollWidth - row.clientWidth;
      prev.hidden = row.scrollLeft <= 4;
      next.hidden = row.scrollLeft >= max - 4;
    }
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    window.addEventListener("rear-rows-changed", update);

    wrap.appendChild(prev);
    wrap.appendChild(next);
    update();
  }

  function fillTemplateRow(rowId, list, noScroller) {
    const row = document.getElementById(rowId);
    list.forEach(function (t) {
      const p = findPreset(t.size);
      const card = el("a", "tpl");
      card.href = "studio.html?size=" + t.size + "&template=" + t.id;
      card.dataset.search = (t.name + " " + p.name + " " + p.width + " " + p.height + " template").toLowerCase();
      card.innerHTML = templateSVG(t);
      card.appendChild(el("span", "template-name", t.name));
      card.appendChild(el("span", "template-size", p.name + " \u00B7 " + p.width + " \u00D7 " + p.height));
      row.appendChild(card);
    });
    if (!noScroller) addScroller(row);
  }


  /* =======================================================
     2. HOMEPAGE + "MORE" MODAL
     ======================================================= */
  function initSizeModal() {
    const modal = document.getElementById("size-more-modal");
    const closeBtn = document.getElementById("size-more-close");
    const searchInput = document.getElementById("size-modal-search");
    const catBox = document.getElementById("size-modal-cats");
    const gridBox = document.getElementById("size-modal-grid");
    const heading = document.getElementById("size-modal-heading");

    if (!modal || !catBox || !gridBox) return;

    let currentCat = "For you";

    function renderCats() {
      catBox.innerHTML = "";
      SIZE_CATEGORIES.forEach(function (c) {
        const btn = el("button", "size-cat-btn" + (c === currentCat ? " active" : ""), c);
        btn.type = "button";
        btn.addEventListener("click", function () {
          currentCat = c;
          heading.textContent = c;
          renderCats();
          renderGrid();
        });
        catBox.appendChild(btn);
      });
    }

    function renderGrid() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      gridBox.innerHTML = "";

      const list = PRESETS.filter(function (p) {
        const matchText = !q ||
          p.name.toLowerCase().includes(q) ||
          p.cat.toLowerCase().includes(q) ||
          (p.width + "x" + p.height).includes(q) ||
          (p.width + " \u00D7 " + p.height).includes(q);
        if (q) return matchText;
        return currentCat === "For you" ? true : p.cat === currentCat;
      });

      list.forEach(function (p) {
        const card = el("a", "size-modal-card");
        card.href = "studio.html?size=" + encodeURIComponent(p.id) + "&plain=1";
        card.appendChild(makeStickerIcon(p));
        card.appendChild(el("span", "size-modal-title", p.name));
        card.appendChild(el("span", "size-modal-dim", p.width + " \u00D7 " + p.height + " px"));
        gridBox.appendChild(card);
      });

      const customCard = el("a", "size-modal-card is-custom");
      customCard.href = "studio.html?size=custom&plain=1";
      const customBadge = el("span", "sticker-3d", "+");
      customBadge.style.setProperty("--sticker-grad", "linear-gradient(135deg, #0b2a5b, #2f7bff)");
      customCard.appendChild(customBadge);
      customCard.appendChild(el("span", "size-modal-title", "Custom size"));
      customCard.appendChild(el("span", "size-modal-dim", "Type your own"));
      gridBox.appendChild(customCard);
    }

    function openModal() {
      modal.hidden = false;
      currentCat = "For you";
      heading.textContent = "For you";
      if (searchInput) searchInput.value = "";
      renderCats();
      renderGrid();
      if (searchInput) searchInput.focus();
    }

    function closeModal() {
      modal.hidden = true;
    }

    document.addEventListener("click", function (e) {
      if (e.target.closest("#open-size-more")) {
        e.preventDefault();
        openModal();
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    if (searchInput) searchInput.addEventListener("input", renderGrid);
  }


  /* ---------- Homepage template hub: categories + search + one-click open ---------- */
  const HUB_CATS = [
    ["Presentations", ["slide"]],
    ["Posters", ["poster", "poster-a3"]],
    ["Social media posts", ["square", "story", "ig-portrait", "fb-post", "yt-thumb"]],
    ["Flyers", ["flyer-a4"]],
    ["Certificates", ["certificate"]],
    ["Resumes", ["doc-a4", "doc-letter"]],
    ["Cards", ["business-card"]],
    ["Banners", ["web-banner", "fb-cover"]]
  ];

  function hubCategory(t) {
    for (let i = 0; i < HUB_CATS.length; i++) {
      if (HUB_CATS[i][1].indexOf(t.size) !== -1) return HUB_CATS[i][0];
    }
    return "Other";
  }

  function initTemplateHub() {
    const grid = document.getElementById("tpl-hub-grid");
    const chipBox = document.getElementById("tpl-hub-chips");
    const count = document.getElementById("tpl-hub-count");
    if (!grid || !chipBox) return;

    const tally = {};
    ALL_TEMPLATES.forEach(function (t) {
      const p = findPreset(t.size);
      if (!p) return;
      const cat = hubCategory(t);
      tally[cat] = (tally[cat] || 0) + 1;
      const card = el("a", "tpl hub-tpl");
      card.href = "studio.html?size=" + t.size + "&template=" + t.id;
      card.dataset.cat = cat;
      card.dataset.search = (t.name + " " + cat + " " + p.name + " " + p.width + " " + p.height + " template").toLowerCase();
      card.innerHTML = templateSVG(t, "hub-");
      card.appendChild(el("span", "template-name", t.name));
      card.appendChild(el("span", "template-size", p.name + " \u00B7 " + p.width + " \u00D7 " + p.height));
      grid.appendChild(card);
    });

    let active = "All";
    function show(cat) {
      active = cat;
      let n = 0;
      grid.querySelectorAll(".hub-tpl").forEach(function (c) {
        const off = cat !== "All" && c.dataset.cat !== cat;
        if (off) c.setAttribute("data-cat-off", ""); else { c.removeAttribute("data-cat-off"); n++; }
      });
      chipBox.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.cat === cat)); });
      if (count) count.textContent = n + (n === 1 ? " template" : " templates");
    }

    const names = ["All"].concat(HUB_CATS.map(function (c) { return c[0]; }).filter(function (n) { return tally[n]; }));
    names.forEach(function (name) {
      const b = el("button", "filter-chip", name === "All" ? "All" : name + " (" + tally[name] + ")");
      b.type = "button";
      b.dataset.cat = name;
      b.addEventListener("click", function () { show(name); });
      chipBox.appendChild(b);
    });
    show("All");
  }

  function initHome() {
    const tints = ["#e3ecff", "#efe6ff", "#ffe8ef", "#dcf5ec", "#fff0d4", "#e6f4fb"];
    const tileBox = document.getElementById("quick-start");

    const allItems = PRESETS.concat([
      { id: "custom", name: "Custom size", short: "+", custom: true, grad: "linear-gradient(135deg, #0b2a5b, #2f7bff)" }
    ]);

    allItems.forEach(function (p, i) {
      const tile = el("a", "size-tile");
      tile.href = p.custom ? "studio.html?size=custom&plain=1" : "studio.html?size=" + p.id + "&plain=1";
      tile.dataset.search = (p.custom ? "custom size your own" : p.name + " " + p.cat + " " + p.width + " " + p.height).toLowerCase();
      tile.style.setProperty("--tint", tints[i % tints.length]);

      const left = el("span", "size-left");
      left.appendChild(makeStickerIcon(p));

      const text = el("span", "size-text");
      text.appendChild(el("span", "size-name", p.name));
      text.appendChild(el("span", "size-dim", p.custom ? "Type your own" : p.width + " \u00D7 " + p.height));
      left.appendChild(text);

      const w = p.custom ? 1 : p.width, h = p.custom ? 1 : p.height;
      const box = el("span", "size-shape-box");
      const shape = el("span", "size-shape" + (p.custom ? " custom" : ""));
      shape.style.aspectRatio = w + " / " + h;
      if (w >= h) { shape.style.width = "52px"; } else { shape.style.height = "52px"; }
      box.appendChild(shape);

      tile.appendChild(left);
      tile.appendChild(box);
      tileBox.appendChild(tile);
    });

    const moreTile = el("button", "size-tile size-more-tile");
    moreTile.type = "button";
    moreTile.id = "open-size-more";
    moreTile.dataset.search = "more sizes formats create a design";
    moreTile.style.setProperty("--tint", "#e8f1ff");
    const moreBadge = el("span", "sticker-3d is-more", "\u2022\u2022\u2022");
    const moreText = el("span", "size-text");
    moreText.appendChild(el("span", "size-name", "More"));
    moreText.appendChild(el("span", "size-dim", "All formats"));
    moreTile.appendChild(moreBadge);
    moreTile.appendChild(moreText);
    tileBox.appendChild(moreTile);

    addScroller(tileBox);
    initSizeModal();

    fillTemplateRow("tpl-popular", TEMPLATES.filter(function (t) { return t.hot; }));
    if (document.getElementById("tpl-more")) fillTemplateRow("tpl-more", TEMPLATES.filter(function (t) { return !t.hot; }));
    initTemplateHub();

    initHomeSearch();
  }

  function initTemplatesPage() {
    fillTemplateRow("tpl-all", TEMPLATES, true);
    initHomeSearch();
  }

  function initHomeSearch() {
    const input = document.getElementById("search-input");
    const noResults = document.getElementById("no-results");
    const items = document.querySelectorAll("[data-search]");
    const sections = document.querySelectorAll(".searchable");

    input.addEventListener("input", function () {
      const query = input.value.trim().toLowerCase();
      let matches = 0;

      items.forEach(function (item) {
        const isMatch = query === "" || item.dataset.search.includes(query);
        item.hidden = !isMatch;
        if (isMatch) matches++;
      });

      sections.forEach(function (section) {
        const hasVisible = section.querySelector("[data-search]:not([hidden])");
        section.hidden = query !== "" && !hasVisible;
      });

      noResults.hidden = query === "" || matches > 0;
      window.dispatchEvent(new Event("rear-rows-changed"));
    });
  }


  /* =======================================================
     3. STUDIO PAGE (US1 to US12)
     ======================================================= */
  function initStudio() {
    const canvas = document.getElementById("canvas");
    const canvasBg = document.getElementById("canvas-bg");
    const presetBox = document.getElementById("preset-buttons");
    const sizeLabel = document.getElementById("size-label");

    const customForm = document.getElementById("custom-size-form");
    const widthInput = document.getElementById("custom-width");
    const heightInput = document.getElementById("custom-height");
    const customError = document.getElementById("custom-error");

    const orientationBox = document.getElementById("orientation-buttons");
    const orientationNote = document.getElementById("orientation-note");

    const MIN_SIZE = 100;
    const MAX_SIZE = 5000;

    const modeBox = document.getElementById("bg-mode");
    const colorInput = document.getElementById("bg-color");
    const color2Input = document.getElementById("bg-color2");
    const color2Label = document.getElementById("bg-color2-label");
    const directionInput = document.getElementById("bg-direction");
    const directionLabel = document.getElementById("bg-direction-label");

    const patternBox = document.getElementById("pattern-buttons");
    const patternColorInput = document.getElementById("pattern-color");
    const opacityInput = document.getElementById("pattern-opacity");
    const opacityValue = document.getElementById("pattern-opacity-value");

    const background = { mode: "solid", color: "#ffffff", color2: "#2f7bff", direction: "diagonal" };
    const pattern = { type: "none", color: "#0b2a5b", opacity: 0.3 };

    const DIRECTIONS = {
      diagonal:   [0, 0, 1, 1],
      vertical:   [0, 0, 0, 1],
      horizontal: [0, 0, 1, 0]
    };

    const SVG_NS = "http://www.w3.org/2000/svg";
    let canvasDefs = null;
    let patternRect = null;

    const startBox = canvas.viewBox.baseVal;
    let currentSize = { width: startBox.width, height: startBox.height, name: "" };

    function buildPresetButtons() {
      PRESETS.forEach(function (preset) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.presetId = preset.id;
        button.setAttribute("aria-pressed", "false");
        button.textContent = preset.name + "  " + preset.width + " \u00D7 " + preset.height;

        button.addEventListener("click", function () {
          applySize(preset.width, preset.height, preset.name, preset.id);
        });

        presetBox.appendChild(button);
      });
    }

    function applySize(width, height, name, presetId) {
      const oldWidth = currentSize.width;
      const oldHeight = currentSize.height;

      canvas.setAttribute("viewBox", "0 0 " + width + " " + height);
      canvasBg.setAttribute("width", width);
      canvasBg.setAttribute("height", height);

      keepElementsInside(oldWidth, oldHeight, width, height);

      sizeLabel.textContent = name + ": " + width + " \u00D7 " + height;

      presetBox.querySelectorAll("button").forEach(function (button) {
        const isActive = presetId !== undefined && button.dataset.presetId === presetId;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      currentSize = { width: width, height: height, name: name };

      widthInput.value = width;
      heightInput.value = height;
      clearCustomError();
      updateOrientationButtons();

      renderPattern();
      refreshSelection();
    }

    function showCustomError(message) {
      customError.textContent = message;
      customError.hidden = false;
      widthInput.setAttribute("aria-invalid", "true");
      heightInput.setAttribute("aria-invalid", "true");
    }

    function clearCustomError() {
      customError.textContent = "";
      customError.hidden = true;
      widthInput.removeAttribute("aria-invalid");
      heightInput.removeAttribute("aria-invalid");
    }

    function checkCustomSize() {
      if (widthInput.validity.badInput || heightInput.validity.badInput) {
        return "Use numbers only for width and height.";
      }
      const w = widthInput.value.trim();
      const h = heightInput.value.trim();
      if (w === "" || h === "") {
        return "Enter both a width and a height.";
      }
      const width = Number(w);
      const height = Number(h);
      if (!Number.isInteger(width) || !Number.isInteger(height)) {
        return "Use whole numbers only (no decimals).";
      }
      if (width < MIN_SIZE || height < MIN_SIZE) {
        return "The smallest size is " + MIN_SIZE + " \u00D7 " + MIN_SIZE + " px.";
      }
      if (width > MAX_SIZE || height > MAX_SIZE) {
        return "The largest size is " + MAX_SIZE + " \u00D7 " + MAX_SIZE + " px.";
      }
      return "";
    }

    customForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const message = checkCustomSize();
      if (message) {
        showCustomError(message);
        return;
      }
      applySize(Number(widthInput.value), Number(heightInput.value), "Custom");
    });

    function getOrientation() {
      if (currentSize.height > currentSize.width) return "portrait";
      if (currentSize.width > currentSize.height) return "landscape";
      return "square";
    }

    function updateOrientationButtons() {
      const current = getOrientation();
      orientationBox.querySelectorAll("button").forEach(function (button) {
        const isActive = button.dataset.orientation === current;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
      orientationNote.hidden = current !== "square";
    }

    orientationBox.addEventListener("click", function (event) {
      const button = event.target.closest("button");
      if (!button) return;
      const wanted = button.dataset.orientation;

      if (getOrientation() === "square" || wanted === getOrientation()) return;
      applySize(currentSize.height, currentSize.width, currentSize.name);
    });

    function keepElementsInside(oldWidth, oldHeight, newWidth, newHeight) {
      const elements = canvas.querySelectorAll(":scope > :not(#canvas-bg):not(#canvas-pattern):not(#selection-box)");

      elements.forEach(function (el) {
        if (el.tagName.toLowerCase() !== "rect") return;

        const w = parseFloat(el.getAttribute("width"));
        const h = parseFloat(el.getAttribute("height"));
        const x = parseFloat(el.getAttribute("x"));
        const y = parseFloat(el.getAttribute("y"));

        const centerXFraction = (x + w / 2) / oldWidth;
        const centerYFraction = (y + h / 2) / oldHeight;

        let newX = centerXFraction * newWidth - w / 2;
        let newY = centerYFraction * newHeight - h / 2;

        newX = Math.max(0, Math.min(newX, newWidth - w));
        newY = Math.max(0, Math.min(newY, newHeight - h));

        el.setAttribute("x", newX);
        el.setAttribute("y", newY);
      });
    }

    function svgEl(name, attrs) {
      const node = document.createElementNS(SVG_NS, name);
      Object.keys(attrs || {}).forEach(function (key) {
        node.setAttribute(key, attrs[key]);
      });
      return node;
    }

    function setupLayers() {
      canvasDefs = document.getElementById("canvas-defs");
      if (!canvasDefs) {
        canvasDefs = svgEl("defs", { id: "canvas-defs" });
        canvas.insertBefore(canvasDefs, canvas.firstChild);
      }
      patternRect = svgEl("rect", {
        id: "canvas-pattern", x: 0, y: 0, width: 0, height: 0,
        fill: "none", display: "none", "pointer-events": "none"
      });
      canvasBg.after(patternRect);
    }

    function applyBackground() {
      const oldGradient = document.getElementById("canvas-gradient-def");
      if (oldGradient) oldGradient.remove();

      if (background.mode === "gradient") {
        const d = DIRECTIONS[background.direction];
        const gradient = svgEl("linearGradient", {
          id: "canvas-gradient-def", x1: d[0], y1: d[1], x2: d[2], y2: d[3]
        });
        gradient.appendChild(svgEl("stop", { offset: 0, "stop-color": background.color }));
        gradient.appendChild(svgEl("stop", { offset: 1, "stop-color": background.color2 }));
        canvasDefs.appendChild(gradient);
        canvasBg.setAttribute("fill", "url(#canvas-gradient-def)");
      } else {
        canvasBg.setAttribute("fill", background.color);
      }

      color2Label.hidden = background.mode !== "gradient";
      directionLabel.hidden = background.mode !== "gradient";

      modeBox.querySelectorAll("button").forEach(function (button) {
        const isActive = button.dataset.mode === background.mode;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }

    function initBackgroundControls() {
      colorInput.value = background.color;
      color2Input.value = background.color2;
      directionInput.value = background.direction;

      modeBox.addEventListener("click", function (event) {
        const button = event.target.closest("button");
        if (!button) return;
        background.mode = button.dataset.mode;
        applyBackground();
      });

      colorInput.addEventListener("input", function () {
        background.color = colorInput.value;
        applyBackground();
      });

      color2Input.addEventListener("input", function () {
        background.color2 = color2Input.value;
        applyBackground();
      });

      directionInput.addEventListener("change", function () {
        background.direction = directionInput.value;
        applyBackground();
      });

      applyBackground();
    }

    function renderPattern() {
      const oldPattern = document.getElementById("canvas-pattern-def");
      if (oldPattern) oldPattern.remove();

      const width = currentSize.width;
      const height = currentSize.height;
      const isNone = pattern.type === "none";

      patternRect.setAttribute("width", width);
      patternRect.setAttribute("height", height);

      patternBox.querySelectorAll("button").forEach(function (button) {
        const isActive = button.dataset.pattern === pattern.type;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
      patternColorInput.disabled = isNone;
      opacityInput.disabled = isNone;
      opacityValue.textContent = Math.round(pattern.opacity * 100) + "%";

      if (isNone) {
        patternRect.setAttribute("display", "none");
        patternRect.setAttribute("fill", "none");
        return;
      }

      const tile = Math.max(8, Math.round(Math.min(width, height) / 16));
      const color = pattern.color;
      const def = svgEl("pattern", {
        id: "canvas-pattern-def", width: tile, height: tile, patternUnits: "userSpaceOnUse"
      });

      if (pattern.type === "dots") {
        def.appendChild(svgEl("circle", { cx: tile / 2, cy: tile / 2, r: tile / 9, fill: color }));
      } else if (pattern.type === "grid") {
        def.appendChild(svgEl("path", {
          d: "M" + tile + " 0H0V" + tile, fill: "none", stroke: color,
          "stroke-width": Math.max(1, tile / 25)
        }));
      } else if (pattern.type === "stripes") {
        def.setAttribute("patternTransform", "rotate(45)");
        def.appendChild(svgEl("rect", { x: 0, y: 0, width: tile / 4, height: tile, fill: color }));
      }

      canvasDefs.appendChild(def);
      patternRect.setAttribute("fill", "url(#canvas-pattern-def)");
      patternRect.setAttribute("opacity", pattern.opacity);
      patternRect.setAttribute("display", "inline");
    }

    function initPatternControls() {
      patternColorInput.value = pattern.color;
      opacityInput.value = Math.round(pattern.opacity * 100);

      patternBox.addEventListener("click", function (event) {
        const button = event.target.closest("button");
        if (!button) return;
        pattern.type = button.dataset.pattern;
        renderPattern();
      });

      patternColorInput.addEventListener("input", function () {
        pattern.color = patternColorInput.value;
        renderPattern();
      });

      opacityInput.addEventListener("input", function () {
        pattern.opacity = Number(opacityInput.value) / 100;
        renderPattern();
      });
    }

    function parseColor(value) {
      const m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+))?\s*\)/.exec(value || "");
      if (!m) return { hex: value || "#000000", alpha: 1 };
      const hex = "#" + [m[1], m[2], m[3]].map(function (n) {
        return ("0" + Number(n).toString(16)).slice(-2);
      }).join("");
      return { hex: hex, alpha: m[4] === undefined ? 1 : Number(m[4]) };
    }

    function clearCanvasItems() {
      select(null);
      canvas.querySelectorAll(":scope > :not(#canvas-defs):not(#canvas-bg):not(#canvas-pattern):not(#selection-box)")
        .forEach(function (node) { node.remove(); });
      canvasDefs.querySelectorAll("filter[id^='shadow-']").forEach(function (f) { f.remove(); });
    }

    function drawTemplateElement(e, W, H) {
      const m = Math.min(W, H);
      const x = e.x * W, y = e.y * H;
      const paint = { fill: e.f, "fill-opacity": e.o || 1 };
      let node;

      if (e.k === "r") {
        node = svgEl("rect", Object.assign({
          x: x, y: y, width: e.w * W, height: e.h * H, rx: (e.rx || 0) * m
        }, paint));
      } else if (e.k === "c") {
        node = svgEl("circle", Object.assign({ cx: x, cy: y, r: e.r * m }, paint));
      } else if (e.k === "s") {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const a = Math.PI / 5 * i - Math.PI / 2;
          const d = i % 2 ? e.r * m * 0.45 : e.r * m;
          pts.push((x + d * Math.cos(a)).toFixed(1) + "," + (y + d * Math.sin(a)).toFixed(1));
        }
        node = svgEl("polygon", Object.assign({ points: pts.join(" ") }, paint));
      } else if (e.k === "t") {
        node = svgEl("text", Object.assign({
          x: x, y: y, "font-size": e.s * W,
          "font-weight": e.b === 0 ? 500 : 800,
          "text-anchor": e.a === "m" ? "middle" : "start",
          "font-family": "system-ui, Arial, sans-serif"
        }, paint));
        node.textContent = e.v;
      }

      if (node) {
        node.setAttribute("class", "canvas-item");
        canvas.insertBefore(node, selectionBox || null);
      }
    }

    function loadTemplate(t) {
      const preset = findPreset(t.size);
      pushRecentTemplate(t.id);
      window.dispatchEvent(new Event("rear-template-used"));

      applySize(preset.width, preset.height, preset.name, preset.id);

      if (Array.isArray(t.bg)) {
        background.mode = "gradient";
        background.color = t.bg[0];
        background.color2 = t.bg[1];
        background.direction = "diagonal";
      } else {
        background.mode = "solid";
        background.color = t.bg;
      }
      colorInput.value = background.color;
      color2Input.value = background.color2;
      directionInput.value = background.direction;
      applyBackground();

      if (t.pat) {
        const c = parseColor(t.pat.color);
        pattern.type = t.pat.type === "grid" ? "grid" : "dots";
        pattern.color = c.hex;
        pattern.opacity = c.alpha;
        patternColorInput.value = c.hex;
        opacityInput.value = Math.round(c.alpha * 100);
      } else {
        pattern.type = "none";
      }
      renderPattern();

      clearCanvasItems();
      t.els.forEach(function (e) {
        drawTemplateElement(e, preset.width, preset.height);
      });
    }

    /* =========================================================
       EDITOR CORE: selection, transforms, handles, panel, toolbar
       Every canvas item keeps its position, size, rotation and flip in
       data-* attributes (tx, ty, sx, sy, rot, fx, fy) and is drawn with ONE
       transform. That way move, resize, rotate and flip behave the same for
       shapes, icons, grouped graphics, images and text.
       ========================================================= */
    const FONTS = [
      { label: "Sans",    value: "system-ui, -apple-system, sans-serif", kind: "Sans serif" },
      { label: "Serif",   value: "Georgia, serif", kind: "Serif" },
      { label: "Mono",    value: "Courier New, monospace", kind: "Monospace" },
      { label: "Rounded", value: "'Trebuchet MS', Verdana, sans-serif", kind: "Sans serif" },
      { label: "Impact",  value: "Impact, 'Arial Black', sans-serif", kind: "Display" },
      { label: "Script",  value: "'Brush Script MT', 'Segoe Script', cursive", kind: "Script" },
      { label: "Playfair Display", value: "'Playfair Display', Georgia, serif", kind: "Serif" },
      { label: "Montserrat",       value: "'Montserrat', 'Segoe UI', sans-serif", kind: "Sans serif" },
      { label: "Poppins",          value: "'Poppins', 'Segoe UI', sans-serif", kind: "Sans serif" },
      { label: "Oswald",           value: "'Oswald', 'Arial Narrow', sans-serif", kind: "Condensed" },
      { label: "Bebas Neue",       value: "'Bebas Neue', Impact, sans-serif", kind: "Display" },
      { label: "Lobster",          value: "'Lobster', cursive", kind: "Script" },
      { label: "Pacifico",         value: "'Pacifico', cursive", kind: "Script" },
      { label: "Dancing Script",   value: "'Dancing Script', cursive", kind: "Handwriting" },
      { label: "Roboto Slab",      value: "'Roboto Slab', Georgia, serif", kind: "Slab serif" },
      { label: "Lora",             value: "'Lora', Georgia, serif", kind: "Serif" },
      { label: "Merriweather",     value: "'Merriweather', Georgia, serif", kind: "Serif" },
      { label: "Raleway",          value: "'Raleway', 'Segoe UI', sans-serif", kind: "Sans serif" },
      { label: "Cinzel",           value: "'Cinzel', Georgia, serif", kind: "Display serif" },
      { label: "Space Mono",       value: "'Space Mono', 'Courier New', monospace", kind: "Monospace" },
      { label: "Georgia",          value: "Georgia, 'Times New Roman', serif", kind: "Serif" },
      { label: "Courier New",      value: "'Courier New', Courier, monospace", kind: "Monospace" },
      { label: "Arial",            value: "Arial, Helvetica, sans-serif", kind: "Sans serif" },
      { label: "Times New Roman",  value: "'Times New Roman', Times, serif", kind: "Serif" },
      { label: "Verdana",          value: "Verdana, Geneva, sans-serif", kind: "Sans serif" }
    ];

    // Google Fonts that get embedded into the exported PNG (the page itself loads them from the <link> in studio.html).
    const GOOGLE_FONT_SPECS = {
      "Playfair Display": "Playfair+Display:wght@400;700;800",
      "Montserrat": "Montserrat:wght@400;600;700;800",
      "Poppins": "Poppins:wght@400;600;700;800",
      "Oswald": "Oswald:wght@400;600;700",
      "Bebas Neue": "Bebas+Neue",
      "Lobster": "Lobster",
      "Pacifico": "Pacifico",
      "Dancing Script": "Dancing+Script:wght@400;700",
      "Roboto Slab": "Roboto+Slab:wght@400;700;800",
      "Lora": "Lora:ital,wght@0,400;0,700;1,400",
      "Merriweather": "Merriweather:wght@400;700",
      "Raleway": "Raleway:wght@400;600;700;800",
      "Cinzel": "Cinzel:wght@400;700",
      "Space Mono": "Space+Mono:wght@400;700"
    };

    function byId(id) { return document.getElementById(id); }

    const editorShell = document.querySelector(".editor-shell");
    const overlay = byId("selection-overlay");
    const floatBar = byId("float-toolbar");
    const panel = byId("props-panel");
    const panelContent = byId("pp-content");
    const panelEmpty = byId("pp-empty");
    const stageScroll = document.querySelector(".stage-scroll");
    const zoomWrap = byId("canvas-zoom-wrap");
    const coarsePointer = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

    const pp = {
      title: byId("pp-title"), close: byId("pp-close"), fields: byId("pp-fields"), lockNote: byId("pp-lock-note"),
      textSec: byId("pp-text-sec"), textRow: byId("pp-text-row"), text: byId("pp-text"), font: byId("pp-font"),
      size: byId("pp-size"), bold: byId("pp-bold"), italic: byId("pp-italic"), underline: byId("pp-underline"),
      align: byId("pp-align"),
      fillRow: byId("pp-fill-row"), fill: byId("pp-fill"), nofill: byId("pp-nofill"),
      opacity: byId("pp-opacity"), opacityOut: byId("pp-opacity-out"),
      radiusRow: byId("pp-radius-row"), radius: byId("pp-radius"), radiusOut: byId("pp-radius-out"),
      borderSec: byId("pp-border-sec"), strokeC: byId("pp-stroke-color"),
      strokeW: byId("pp-stroke-width"), strokeWOut: byId("pp-stroke-width-out"),
      shOn: byId("pp-shadow-on"), shBody: byId("pp-shadow-body"), shColor: byId("pp-shadow-color"),
      shBlur: byId("pp-shadow-blur"), shBlurOut: byId("pp-shadow-blur-out"),
      shX: byId("pp-shadow-x"), shXOut: byId("pp-shadow-x-out"),
      shY: byId("pp-shadow-y"), shYOut: byId("pp-shadow-y-out"),
      rotRow: byId("pp-rot-row"), rot: byId("pp-rot"), order: byId("pp-order")
    };

    let selection = [];          // every selected item (several when Shift-clicking)
    let selected = null;         // the item itself when exactly one is selected
    let selectionBox = null;     // old anchor: null means "insert at the top", which older code relies on
    let clipboard = [];
    let pasteCount = 0;
    let uidCounter = 0;
    let editing = null;          // text being edited right on the canvas: { node, el }

    // text controls inside the floating toolbar (they sit next to the text, inside the frame)
    const tb = {
      group: byId("ft-text-group"), font: byId("tb-font"), size: byId("tb-size"),
      dec: byId("tb-size-dec"), inc: byId("tb-size-inc"), color: byId("tb-color"),
      bold: byId("tb-bold"), italic: byId("tb-italic")
    };

    function tag(node) { return node.tagName.toLowerCase(); }
    function isText(node) { return !!node && tag(node) === "text"; }
    function isImage(node) { return !!node && tag(node) === "image"; }
    function isLocked(node) { return node.dataset.locked === "1"; }
    function allItems() { return Array.prototype.slice.call(canvas.querySelectorAll(":scope > .canvas-item")); }
    function mutable() { return selection.filter(function (n) { return !isLocked(n); }); }
    function num(v, d) { const n = parseFloat(v); return isFinite(n) ? n : d; }
    function fix(v) { return +Number(v).toFixed(3); }
    function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

    function fullHex(c) {
      if (/^#[0-9a-f]{6}$/i.test(c)) return c;
      if (/^#[0-9a-f]{3}$/i.test(c)) return "#" + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
      return "#000000";
    }

    function svgPoint(e) {
      const pt = canvas.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      return pt.matrixTransform(canvas.getScreenCTM().inverse());
    }

    /* ---------- item transform: translate, rotate, scale, flip around the item's centre ---------- */
    function getState(node) {
      const d = node.dataset, legacy = num(d.scale, 1);
      return {
        tx: num(d.tx, 0), ty: num(d.ty, 0),
        sx: num(d.sx, legacy), sy: num(d.sy, legacy),
        rot: num(d.rot, 0),
        fx: d.fx === "-1" ? -1 : 1, fy: d.fy === "-1" ? -1 : 1
      };
    }

    function applyTransform(node, st) {
      st = st || getState(node);
      const d = node.dataset;
      d.tx = fix(st.tx); d.ty = fix(st.ty);
      d.sx = fix(st.sx); d.sy = fix(st.sy);
      d.rot = fix(st.rot);
      d.fx = String(st.fx); d.fy = String(st.fy);
      const b = node.getBBox();
      const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      node.setAttribute("transform",
        "translate(" + fix(st.tx) + " " + fix(st.ty) + ") " +
        "translate(" + cx + " " + cy + ") rotate(" + fix(st.rot) + ") " +
        "scale(" + fix(st.sx * st.fx) + " " + fix(st.sy * st.fy) + ") " +
        "translate(" + (-cx) + " " + (-cy) + ")");
      if (d.shadow === "1") syncShadow(node);
    }

    // Size, centre and corners of an item as it looks on the canvas.
    function geom(node) {
      const b = node.getBBox(), st = getState(node);
      const lx = b.x + b.width / 2, ly = b.y + b.height / 2;
      return { b: b, st: st, w: b.width * st.sx, h: b.height * st.sy, lx: lx, ly: ly, cx: lx + st.tx, cy: ly + st.ty };
    }

    function corners(node) {
      const g = geom(node), r = g.st.rot * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
      return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (p) {
        const x = p[0] * g.w / 2, y = p[1] * g.h / 2;
        return { x: g.cx + x * c - y * s, y: g.cy + x * s + y * c };
      });
    }

    /* ---------- drop shadow (one SVG filter per item) ---------- */
    function uidOf(node) {
      if (!node.dataset.uid) node.dataset.uid = "i" + (++uidCounter) + Math.random().toString(36).slice(2, 6);
      return node.dataset.uid;
    }

    function syncShadow(node) {
      const id = "shadow-" + uidOf(node);
      let f = canvasDefs.querySelector("#" + id);
      if (node.dataset.shadow !== "1") {
        if (f) f.remove();
        node.removeAttribute("filter");
        return;
      }
      if (!f) {
        f = svgEl("filter", { id: id, x: "-80%", y: "-80%", width: "260%", height: "260%", "color-interpolation-filters": "sRGB" });
        f.appendChild(svgEl("feDropShadow"));
        canvasDefs.appendChild(f);
      }
      const st = getState(node), r = st.rot * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
      const X = num(node.dataset.shX, 8), Y = num(node.dataset.shY, 10), blur = num(node.dataset.shBlur, 14);
      // The filter works inside the item's own rotated/scaled space, so undo that to keep the light direction fixed.
      const lx = (X * c + Y * s) / (st.sx * st.fx);
      const ly = (-X * s + Y * c) / (st.sy * st.fy);
      const d = f.firstChild;
      d.setAttribute("dx", fix(lx));
      d.setAttribute("dy", fix(ly));
      d.setAttribute("stdDeviation", fix(Math.max(0, blur) / 2 / ((st.sx + st.sy) / 2)));
      d.setAttribute("flood-color", node.dataset.shColor || "#000000");
      d.setAttribute("flood-opacity", "0.4");
      node.setAttribute("filter", "url(#" + id + ")");
    }

    function removeItem(node) {
      const f = canvasDefs.querySelector("#shadow-" + (node.dataset.uid || "none"));
      if (f) f.remove();
      node.remove();
    }

    function cloneItem(node) {
      const c = node.cloneNode(true);
      delete c.dataset.uid;
      delete c.dataset.locked;
      c.removeAttribute("filter");
      if (c.dataset.shadow === "1") syncShadow(c);
      return c;
    }

    // Text is resized with the transform while dragging; this turns that scale into a real font size afterwards.
    function bakeText(node) {
      const g = geom(node), st = g.st, k = (st.sx + st.sy) / 2;
      if (Math.abs(k - 1) < 0.001) return;
      const ax = num(node.getAttribute("x"), 0), ay = num(node.getAttribute("y"), 0);
      node.setAttribute("font-size", fix(num(node.getAttribute("font-size"), 16) * k));
      const sw = num(node.getAttribute("stroke-width"), 0);
      if (sw) node.setAttribute("stroke-width", fix(sw * k));
      const nlx = ax + k * (g.lx - ax), nly = ay + k * (g.ly - ay);
      applyTransform(node, Object.assign({}, st, { sx: 1, sy: 1, tx: g.cx - nlx, ty: g.cy - nly }));
    }

    /* ---------- selection overlay (handles are drawn above the canvas, so edges never clip them) ---------- */
    const HANDLES = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];
    const CURSORS = {
      "-1,-1": "nwse-resize", "1,1": "nwse-resize", "1,-1": "nesw-resize", "-1,1": "nesw-resize",
      "0,-1": "ns-resize", "0,1": "ns-resize", "1,0": "ew-resize", "-1,0": "ew-resize"
    };
    const selMulti = svgEl("g", { id: "sel-multi" });
    const selSingle = svgEl("g", { id: "sel-single", display: "none" });
    const selOutline = svgEl("rect", { fill: "none" });
    const selRotLine = svgEl("line", {});
    const selRot = svgEl("circle", { class: "sel-handle", "data-kind": "rotate" });
    const selLock = svgEl("text", { "text-anchor": "start" });
    selLock.textContent = "\uD83D\uDD12";
    selRot.style.cursor = "grab";
    const selHandles = HANDLES.map(function (h) {
      const r = svgEl("rect", { class: "sel-handle", "data-kind": "resize", "data-hx": h[0], "data-hy": h[1] });
      r.style.cursor = CURSORS[h[0] + "," + h[1]];
      return r;
    });
    selSingle.appendChild(selOutline);
    selSingle.appendChild(selRotLine);
    selSingle.appendChild(selLock);
    selHandles.forEach(function (h) { selSingle.appendChild(h); });
    selSingle.appendChild(selRot);
    overlay.appendChild(selMulti);
    overlay.appendChild(selSingle);

    function setAttrs(node, attrs) {
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    }

    // How many canvas units one screen pixel covers (takes the zoom into account).
    function unit() {
      const m = canvas.getScreenCTM();
      return m && m.a ? 1 / Math.abs(m.a) : 1;
    }

    function positionOverlay() {
      const vb = canvas.viewBox.baseVal;
      overlay.setAttribute("viewBox", vb.x + " " + vb.y + " " + vb.width + " " + vb.height);
      const cr = canvas.getBoundingClientRect(), wr = zoomWrap.getBoundingClientRect();
      const zoom = zoomWrap.offsetWidth ? wr.width / zoomWrap.offsetWidth : 1;
      const cs = getComputedStyle(canvas);
      const bl = parseFloat(cs.borderLeftWidth) || 0, bt = parseFloat(cs.borderTopWidth) || 0;
      overlay.style.left = ((cr.left - wr.left) / zoom + bl) + "px";
      overlay.style.top = ((cr.top - wr.top) / zoom + bt) + "px";
      overlay.style.width = (cr.width / zoom - 2 * bl) + "px";
      overlay.style.height = (cr.height / zoom - 2 * bt) + "px";
    }

    function positionToolbar() {
      if (floatBar.hidden || !selection.length) return;
      let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
      selection.forEach(function (n) {
        const rc = n.getBoundingClientRect();
        l = Math.min(l, rc.left); t = Math.min(t, rc.top); r = Math.max(r, rc.right); b = Math.max(b, rc.bottom);
      });
      if (!isFinite(l)) return;
      const tw = floatBar.offsetWidth, th = floatBar.offsetHeight;
      const sr = stageScroll.getBoundingClientRect();
      let top = t - th - 52;                                   // leaves room for the rotate handle
      if (top < sr.top + 6) top = b + 22;                      // not enough room above: go below
      top = clamp(top, Math.max(sr.top + 6, 6), Math.max(6, Math.min(sr.bottom, window.innerHeight) - th - 6));
      const left = clamp(l + (r - l) / 2 - tw / 2, Math.max(sr.left + 6, 6), Math.max(6, sr.right - tw - 6));
      floatBar.style.left = Math.round(left) + "px";
      floatBar.style.top = Math.round(top) + "px";
    }

    function drawSelection() {
      selection = selection.filter(function (n) { return n.parentNode === canvas; });
      selected = selection.length === 1 ? selection[0] : null;
      if (editing) placeTextEditor();
      while (selMulti.firstChild) selMulti.removeChild(selMulti.firstChild);
      if (!selection.length) { selSingle.setAttribute("display", "none"); return; }

      positionOverlay();
      const u = unit();

      if (selection.length > 1) {
        selSingle.setAttribute("display", "none");
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        selection.forEach(function (n) {
          const pts = corners(n);
          pts.forEach(function (p) {
            x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y);
          });
          selMulti.appendChild(svgEl("polygon", {
            points: pts.map(function (p) { return fix(p.x) + "," + fix(p.y); }).join(" "),
            fill: "none", stroke: "#5b9bff", "stroke-width": fix(1.5 * u)
          }));
        });
        const pad = 4 * u;
        selMulti.appendChild(svgEl("rect", {
          x: fix(x0 - pad), y: fix(y0 - pad), width: fix(x1 - x0 + 2 * pad), height: fix(y1 - y0 + 2 * pad),
          fill: "none", stroke: "#1d5fd6", "stroke-width": fix(1.5 * u), "stroke-dasharray": fix(6 * u) + " " + fix(4 * u)
        }));
        positionToolbar();
        return;
      }

      const node = selection[0], g = geom(node), locked = isLocked(node), text = isText(node);
      const pad = 4 * u, hw = g.w / 2 + pad, hh = g.h / 2 + pad, hs = (coarsePointer ? 16 : 10) * u;
      selSingle.setAttribute("transform", "translate(" + fix(g.cx) + " " + fix(g.cy) + ") rotate(" + fix(g.st.rot) + ")");
      selSingle.removeAttribute("display");

      setAttrs(selOutline, {
        x: fix(-hw), y: fix(-hh), width: fix(2 * hw), height: fix(2 * hh),
        stroke: locked ? "#7c8aa5" : "#1d5fd6", "stroke-width": fix(1.5 * u),
        "stroke-dasharray": locked ? fix(6 * u) + " " + fix(4 * u) : "none"
      });

      selHandles.forEach(function (h) {
        const hx = +h.dataset.hx, hy = +h.dataset.hy, edge = hx === 0 || hy === 0;
        let show = !locked;
        if (show && text && edge) show = false;                    // text only scales from its corners
        if (show && hx === 0 && 2 * hw < 4 * hs) show = false;     // sides too short for a handle
        if (show && hy === 0 && 2 * hh < 4 * hs) show = false;
        if (!show) { h.setAttribute("display", "none"); return; }
        h.removeAttribute("display");
        const w = !edge ? hs : (hx === 0 ? hs * 1.8 : hs * 0.7);
        const hgt = !edge ? hs : (hx === 0 ? hs * 0.7 : hs * 1.8);
        setAttrs(h, {
          x: fix(hx * hw - w / 2), y: fix(hy * hh - hgt / 2), width: fix(w), height: fix(hgt), rx: fix(2 * u),
          fill: "#ffffff", stroke: "#1d5fd6", "stroke-width": fix(1.5 * u)
        });
      });

      const ry = -hh - 30 * u;
      if (locked) {
        selRot.setAttribute("display", "none");
        selRotLine.setAttribute("display", "none");
        setAttrs(selLock, { x: fix(-hw), y: fix(-hh - 8 * u), "font-size": fix(15 * u) });
        selLock.removeAttribute("display");
      } else {
        selRot.removeAttribute("display");
        selRotLine.removeAttribute("display");
        selLock.setAttribute("display", "none");
        setAttrs(selRot, { cx: 0, cy: fix(ry), r: fix(hs * 0.65), fill: "#ffffff", stroke: "#1d5fd6", "stroke-width": fix(1.5 * u) });
        setAttrs(selRotLine, { x1: 0, y1: fix(-hh), x2: 0, y2: fix(ry + hs * 0.65), stroke: "#1d5fd6", "stroke-width": fix(1.5 * u) });
      }

      pp.rot.value = Math.round(((g.st.rot % 360) + 360) % 360);
      positionToolbar();
    }

    function refreshSelection() { if (selection.length) drawSelection(); }

    function setBusy(on) { floatBar.classList.toggle("is-busy", on); if (!on) positionToolbar(); }

    /* ---------- panel + toolbar state ---------- */
    function syncToolbar() {
      const allLocked = selection.length > 0 && selection.every(isLocked);
      floatBar.querySelectorAll("[data-act]").forEach(function (b) {
        b.disabled = b.dataset.act !== "lock" && allLocked;
      });
      const lockBtn = floatBar.querySelector('[data-act="lock"]');
      lockBtn.setAttribute("aria-pressed", String(allLocked));
      lockBtn.title = allLocked ? "Unlock" : "Lock (prevents moving and editing)";
      lockBtn.setAttribute("aria-label", allLocked ? "Unlock" : "Lock");
      syncTextToolbar();
    }

    function avgScale(node) { const st = getState(node); return (st.sx + st.sy) / 2; }

    function syncPanel() {
      if (!selection.length) return;
      const n = selection[0], multi = selection.length > 1;
      const allLocked = selection.every(isLocked);
      pp.fields.disabled = allLocked;
      pp.lockNote.hidden = !allLocked;
      pp.title.textContent = multi ? selection.length + " items selected" : isText(n) ? "Text" : isImage(n) ? "Image" : "Shape";

      const hasText = selection.some(isText);
      pp.textSec.hidden = !hasText;
      pp.textRow.hidden = multi;
      pp.rotRow.hidden = multi;
      const noPaint = selection.every(isImage);
      pp.fillRow.hidden = noPaint;
      pp.borderSec.hidden = noPaint;
      pp.radiusRow.hidden = multi || tag(n) !== "rect";

      const fill = n.getAttribute("fill");
      pp.nofill.checked = fill === "none";
      pp.fill.value = fullHex(fill && fill !== "none" ? fill : "#2f7bff");

      const op = n.getAttribute("opacity");
      const opv = op === null ? 100 : Math.round(num(op, 1) * 100);
      pp.opacity.value = opv;
      pp.opacityOut.textContent = opv + "%";

      if (!pp.radiusRow.hidden) {
        const max = Math.max(1, Math.round(Math.min(num(n.getAttribute("width"), 100), num(n.getAttribute("height"), 100)) / 2));
        pp.radius.max = max;
        pp.radius.value = Math.min(max, Math.round(num(n.getAttribute("rx"), 0)));
        pp.radiusOut.textContent = pp.radius.value + "px";
      }

      const stroke = n.getAttribute("stroke");
      const sw = stroke && stroke !== "none" ? Math.round(num(n.getAttribute("stroke-width"), 0) * avgScale(n)) : 0;
      pp.strokeW.value = Math.min(40, sw);
      pp.strokeWOut.textContent = sw + "px";
      pp.strokeC.value = fullHex(stroke && stroke !== "none" ? stroke : "#0b2a5b");

      const shadowOn = n.dataset.shadow === "1";
      pp.shOn.checked = shadowOn;
      pp.shBody.hidden = !shadowOn;
      pp.shColor.value = fullHex(n.dataset.shColor || "#000000");
      pp.shBlur.value = num(n.dataset.shBlur, 14); pp.shBlurOut.textContent = pp.shBlur.value + "px";
      pp.shX.value = num(n.dataset.shX, 8);        pp.shXOut.textContent = pp.shX.value + "px";
      pp.shY.value = num(n.dataset.shY, 10);       pp.shYOut.textContent = pp.shY.value + "px";

      const t = selection.find(isText);
      if (t) {
        pp.text.value = t.textContent;
        pp.font.value = t.getAttribute("font-family") || FONTS[0].value;
        if (pp.font.selectedIndex < 0) pp.font.selectedIndex = 0;
        pp.size.value = Math.round(num(t.getAttribute("font-size"), 16));
        pp.bold.classList.toggle("active", num(t.getAttribute("font-weight"), 400) >= 700);
        pp.italic.classList.toggle("active", t.getAttribute("font-style") === "italic");
        pp.underline.classList.toggle("active", t.getAttribute("text-decoration") === "underline");
        pp.align.querySelectorAll("button").forEach(function (b) {
          b.classList.toggle("active", b.dataset.align === (t.getAttribute("text-anchor") || "start"));
        });
      }
      syncTextToolbar();
    }

    // Font, size, colour and bold/italic shown in the floating toolbar while text is selected.
    function syncTextToolbar() {
      if (!tb.group) return;
      const t = selection.find(isText);
      tb.group.hidden = !t;
      if (!t) return;
      const locked = selection.every(isLocked);
      [tb.font, tb.size, tb.dec, tb.inc, tb.color, tb.bold, tb.italic].forEach(function (c) { c.disabled = locked; });
      if (document.activeElement !== tb.font) {
        tb.font.value = t.getAttribute("font-family") || FONTS[0].value;
        if (tb.font.selectedIndex < 0) tb.font.selectedIndex = 0;
      }
      if (document.activeElement !== tb.size) tb.size.value = Math.round(num(t.getAttribute("font-size"), 16));
      const fill = t.getAttribute("fill");
      if (document.activeElement !== tb.color) tb.color.value = fullHex(fill && fill !== "none" ? fill : "#0b2a5b");
      tb.bold.classList.toggle("is-on", num(t.getAttribute("font-weight"), 400) >= 700);
      tb.italic.classList.toggle("is-on", t.getAttribute("font-style") === "italic");
    }

    function setSelection(list) {
      list = list.filter(Boolean);
      if (editing && !(list.length === 1 && list[0] === editing.node)) endTextEdit();
      selection = list;
      selected = selection.length === 1 ? selection[0] : null;
      const has = selection.length > 0;
      editorShell.classList.toggle("has-selection", has);   // only used by the phone layout
      panelContent.hidden = !has;
      panelEmpty.hidden = has;
      floatBar.hidden = !has;
      if (has) { syncPanel(); syncToolbar(); }
      drawSelection();
      document.dispatchEvent(new CustomEvent("rear-selection"));
    }

    function select(node) { setSelection(node ? [node] : []); }

    function blurActive() {
      const a = document.activeElement;
      if (a && a !== document.body && a.blur) a.blur();
    }

    function focusTextField() {
      if (pp.text && !panelContent.hidden && !pp.textRow.hidden) { pp.text.focus(); pp.text.select(); }
    }

    /* ---------- actions (used by the toolbar, the panel and the shortcuts) ---------- */
    function dupOffset() { return Math.max(16, Math.round(Math.min(currentSize.width, currentSize.height) * 0.025)); }

    function placeCopy(src, dx, dy) {
      const c = cloneItem(src), st = getState(c);
      canvas.appendChild(c);
      applyTransform(c, Object.assign({}, st, { tx: st.tx + dx, ty: st.ty + dy }));
      return c;
    }

    function duplicateSelection() {
      const ordered = allItems().filter(function (n) { return selection.indexOf(n) !== -1; });
      if (!ordered.length) return;
      const off = dupOffset();
      setSelection(ordered.map(function (n) { return placeCopy(n, off, off); }));
    }

    function copySelection() {
      const ordered = allItems().filter(function (n) { return selection.indexOf(n) !== -1; });
      if (!ordered.length) return;
      clipboard = ordered.map(function (n) { return n.cloneNode(true); });
      pasteCount = 0;
    }

    function pasteClipboard() {
      if (!clipboard.length) return;
      pasteCount += 1;
      const off = dupOffset() * pasteCount;
      setSelection(clipboard.map(function (n) { return placeCopy(n, off, off); }));
    }

    function flip(axis) {
      mutable().forEach(function (n) {
        const st = getState(n);
        if (axis === "h") st.fx *= -1; else st.fy *= -1;
        applyTransform(n, st);
      });
      drawSelection();
    }

    function nextItem(n) { let s = n.nextElementSibling; while (s && !s.classList.contains("canvas-item")) s = s.nextElementSibling; return s; }
    function prevItem(n) { let s = n.previousElementSibling; while (s && !s.classList.contains("canvas-item")) s = s.previousElementSibling; return s; }

    function reorder(dir) {
      const set = selection.slice();
      const ordered = allItems().filter(function (n) { return set.indexOf(n) !== -1; });
      if (!ordered.length) return;
      if (dir === "front") {
        ordered.forEach(function (n) { canvas.appendChild(n); });
      } else if (dir === "back") {
        ordered.slice().reverse().forEach(function (n) { canvas.insertBefore(n, patternRect.nextSibling); });
      } else if (dir === "forward") {
        ordered.slice().reverse().forEach(function (n) {
          const nx = nextItem(n);
          if (nx && set.indexOf(nx) === -1) canvas.insertBefore(n, nx.nextSibling);
        });
      } else if (dir === "backward") {
        ordered.forEach(function (n) {
          const pv = prevItem(n);
          if (pv && set.indexOf(pv) === -1) canvas.insertBefore(n, pv);
        });
      }
      drawSelection();
    }

    function toggleLock() {
      const lock = !selection.every(isLocked);
      selection.forEach(function (n) {
        if (lock) n.dataset.locked = "1"; else delete n.dataset.locked;
      });
      syncToolbar();
      syncPanel();
      drawSelection();
    }

    function deleteSelection() {
      const gone = mutable();
      if (!gone.length) return;
      gone.forEach(removeItem);
      setSelection(selection.filter(function (n) { return gone.indexOf(n) === -1; }));
    }

    /* =========================================================
       SYSTEM CLIPBOARD + ADAPTIVE CANVAS CONTEXT MENU
       Keeps the existing SVG item model and selection machinery.
       ========================================================= */
    function clipboardTypingTarget(target) {
      const el = target || document.activeElement;
      return !!(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)));
    }

    function canvasPointFromClient(clientX, clientY) {
      const p = canvas.createSVGPoint();
      p.x = clientX; p.y = clientY;
      const m = canvas.getScreenCTM();
      if (!m) return { x: currentSize.width / 2, y: currentSize.height / 2 };
      const q = p.matrixTransform(m.inverse());
      return { x: clamp(q.x, 0, currentSize.width), y: clamp(q.y, 0, currentSize.height) };
    }

    let lastCanvasPoint = null;
    function insertPastedImage(url, width, height, point) {
      const frame = selection.length === 1 && selection[0].matches("g[data-frame]") ? selection[0] : null;
      if (frame) {
        const frameImage = frame.querySelector('image[data-frame-img]');
        if (frameImage) {
          frameImage.setAttribute("href", url);
          frame.setAttribute("data-filled", "1");
          select(frame);
          return frame;
        }
      }
      const W = currentSize.width, H = currentSize.height, minSide = Math.min(W, H);
      const ratio = width > 0 && height > 0 ? width / height : 1;
      let w = minSide * 0.55, h = w / ratio;
      if (h > H * 0.62) { h = H * 0.62; w = h * ratio; }
      if (w > W * 0.9) { w = W * 0.9; h = w / ratio; }
      const at = point || lastCanvasPoint || { x: W / 2, y: H / 2 };
      const node = svgEl("image", {
        href: url, x: Math.round(at.x - w / 2), y: Math.round(at.y - h / 2),
        width: Math.round(w), height: Math.round(h), class: "canvas-item",
        preserveAspectRatio: "xMidYMid meet"
      });
      canvas.insertBefore(node, selectionBox);
      select(node);
      return node;
    }

    function insertPastedText(value) {
      const text = String(value || "").replace(/\r\n?/g, "\n").trim();
      if (!text) return null;
      const point = lastCanvasPoint || { x: currentSize.width / 2, y: currentSize.height / 2 };
      const node = insertText({
        text: text.replace(/\n+/g, " "),
        scale: 0.05, weight: 400, color: "#0b2a5b",
        anchor: "middle", x: point.x, y: point.y
      });
      select(node);
      return node;
    }

    function readClipboardEvent(event, options) {
      options = options || {};
      const data = event && event.clipboardData;
      if (data) {
        const items = Array.from(data.items || []);
        const svgItem = items.find(function (item) { return item.type === "image/svg+xml"; });
        if (svgItem && clipboard.length) {
          if (options.imageOnly && (selection.length || clipboard.length)) { rasterizeSelectionToCanvasImage(); return true; }
          pasteClipboard(); return true;
        }
        const imageItem = items.find(function (item) { return item.type && item.type.indexOf("image/") === 0; });
        if (imageItem) {
          const file = imageItem.getAsFile();
          if (file) {
            const reader = new FileReader();
            reader.onload = function () {
              const probe = new Image();
              probe.onload = function () {
                insertPastedImage(reader.result, probe.naturalWidth, probe.naturalHeight, options.point);
              };
              probe.src = reader.result;
            };
            reader.readAsDataURL(file);
            return true;
          }
        }
        const html = data.getData("text/html") || "";
        if (html) {
          const doc = new DOMParser().parseFromString(html, "text/html");
          const img = doc.querySelector("img[src]");
          const src = img && img.getAttribute("src");
          if (src && (/\.gif(?:[?#]|$)/i.test(src) || /image\/gif/i.test(img.getAttribute("type") || ""))) {
            const probe = new Image();
            probe.onload = function () { insertPastedImage(src, probe.naturalWidth || 480, probe.naturalHeight || 320, options.point); };
            probe.onerror = function () { insertPastedImage(src, 480, 320, options.point); };
            probe.src = src;
            return true;
          }
        }
        const uriList = data.getData("text/uri-list") || "";
        const uri = uriList.split(/\r?\n/).map(function(x){return x.trim();}).find(function(x){return x && x[0] !== "#";});
        if (uri && /\.gif(?:[?#]|$)/i.test(uri)) { insertPastedImage(uri, 480, 320, options.point); return true; }
        let text = data.getData("text/plain") || "";
        if (!text && html) {
          const doc = new DOMParser().parseFromString(html, "text/html");
          text = doc.body ? doc.body.innerText || doc.body.textContent : "";
        }
        if (text.trim()) { insertPastedText(text); return true; }
      }
      if (!options.noInternal && clipboard.length) { pasteClipboard(); return true; }
      return false;
    }

    function readSystemClipboard(options) {
      options = options || {};
      const point = options.point || lastCanvasPoint;
      if (navigator.clipboard && navigator.clipboard.read) {
        return navigator.clipboard.read().then(function (items) {
          let imagePromise = null, textPromise = null, htmlPromise = null;
          items.forEach(function (item) {
            const svgType = item.types.indexOf("image/svg+xml") !== -1;
            if (svgType && clipboard.length) {
              imagePromise = options.imageOnly && (selection.length || clipboard.length)
                ? rasterizeSelectionToCanvasImage().then(function () { return true; })
                : Promise.resolve("internal");
            }
            const imageType = item.types.find(function (t) { return t.indexOf("image/") === 0 && t !== "image/svg+xml"; });
            if (!imagePromise && imageType) {
              imagePromise = item.getType(imageType).then(function (blob) {
                const reader = new FileReader();
                return new Promise(function (resolve) {
                  reader.onload = function () {
                    const probe = new Image();
                    probe.onload = function () {
                      insertPastedImage(reader.result, probe.naturalWidth, probe.naturalHeight, point);
                      resolve(true);
                    };
                    probe.onerror = function () { resolve(false); };
                    probe.src = reader.result;
                  };
                  reader.onerror = function () { resolve(false); };
                  reader.readAsDataURL(blob);
                });
              });
            }
            if (!textPromise && item.types.indexOf("text/plain") !== -1) {
              textPromise = item.getType("text/plain").then(function (blob) { return blob.text(); });
            }
            if (!htmlPromise && item.types.indexOf("text/html") !== -1) {
              htmlPromise = item.getType("text/html").then(function (blob) { return blob.text(); });
            }
          });
          if (imagePromise) return imagePromise.then(function (result) {
            if (result === "internal") { pasteClipboard(); return true; }
            return result;
          });
          if (!options.imageOnly && textPromise) return textPromise.then(function (text) {
            const url = String(text||"").trim();
            if (/^https?:\/\//i.test(url) && /\.gif(?:[?#]|$)/i.test(url)) { insertPastedImage(url,480,320,point); return true; }
            if (url) { insertPastedText(text); return true; }
            return false;
          });
          if (htmlPromise) return htmlPromise.then(function (html) {
            const parsed = new DOMParser().parseFromString(html, "text/html");
            const img = parsed.querySelector("img[src]");
            const src = img && img.getAttribute("src");
            if (src && (/\.gif(?:[?#]|$)/i.test(src) || /image\/gif/i.test(img.getAttribute("type") || ""))) {
              const probe = new Image(); probe.onload = function(){insertPastedImage(src,probe.naturalWidth||480,probe.naturalHeight||320,point);};
              probe.onerror = function(){insertPastedImage(src,480,320,point);}; probe.src=src; return true;
            }
            if (!options.imageOnly) { const text = parsed.body ? parsed.body.innerText || parsed.body.textContent : ""; if (text.trim()) { insertPastedText(text); return true; } }
            return false;
          });
          if (options.imageOnly && (selection.length || clipboard.length)) return rasterizeSelectionToCanvasImage();
          return false;
        }).catch(function () {
          if (options.imageOnly && (selection.length || clipboard.length)) return rasterizeSelectionToCanvasImage();
          return readSystemClipboardText(point);
        });
      }
      if (options.imageOnly && selection.length) return rasterizeSelectionToCanvasImage();
      return readSystemClipboardText(point);
    }

    function readSystemClipboardText(point) {
      if (navigator.clipboard && navigator.clipboard.readText) {
        return navigator.clipboard.readText().then(function (text) {
          const value=String(text||"").trim();
          if (/^https?:\/\//i.test(value) && /\.gif(?:[?#]|$)/i.test(value)) { insertPastedImage(value,480,320,point); return true; }
          if (value) { insertPastedText(value); return true; }
          if (clipboard.length) { pasteClipboard(); return true; }
          return false;
        }).catch(function () {
          if (clipboard.length) { pasteClipboard(); return true; }
          return false;
        });
      }
      if (clipboard.length) { pasteClipboard(); return Promise.resolve(true); }
      return Promise.resolve(false);
    }

    function svgSelectionBlob() {
      if (!selection.length) return Promise.resolve(null);
      const clone = canvas.cloneNode(true);
      const selectedIndexes = allItems().map(function (node, index) {
        return selection.indexOf(node) !== -1 ? index : -1;
      }).filter(function (index) { return index !== -1; });
      Array.from(clone.querySelectorAll(".canvas-item")).forEach(function (node, index) {
        if (selectedIndexes.indexOf(index) === -1) node.remove();
      });
      clone.querySelectorAll("#selection-box, #selection-overlay").forEach(function (node) { node.remove(); });
      clone.setAttribute("xmlns", SVG_NS);
      clone.setAttribute("width", currentSize.width);
      clone.setAttribute("height", currentSize.height);
      return Promise.resolve(new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml;charset=utf-8" }));
    }

    function writeSelectionToSystemClipboard() {
      if (!selection.length || !navigator.clipboard) return;
      if (navigator.clipboard.write && window.ClipboardItem) {
        svgSelectionBlob().then(function (blob) {
          if (blob) return navigator.clipboard.write([new ClipboardItem({ "image/svg+xml": blob })]);
        }).catch(function () {});
      }
    }

    function pasteAsImage() {
      if (navigator.clipboard && navigator.clipboard.read) {
        return readSystemClipboard({ point: lastCanvasPoint, imageOnly: true });
      }
      if (selection.length && window.Image && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        return rasterizeSelectionToCanvasImage();
      }
      return Promise.resolve(false);
    }

    function rasterizeSelectionToCanvasImage() {
      if (!selection.length && !clipboard.length) return Promise.resolve(false);
      const chosen = selection.length ? selection.slice() : clipboard.map(function (node) { return node.cloneNode(true); });
      const temporary = [];
      if (!selection.length) {
        chosen.forEach(function (node) {
          node.classList.add("canvas-item");
          canvas.appendChild(node);
          temporary.push(node);
        });
      }
      const clone = canvas.cloneNode(true);
      const selectedIndexes = allItems().map(function (node, index) {
        return chosen.indexOf(node) !== -1 ? index : -1;
      }).filter(function (index) { return index !== -1; });
      Array.from(clone.querySelectorAll(".canvas-item")).forEach(function (node, index) {
        if (selectedIndexes.indexOf(index) === -1) node.remove();
      });
      clone.querySelectorAll("#selection-box").forEach(function (n) { n.remove(); });
      let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
      chosen.forEach(function (node) {
        corners(node).forEach(function (point) {
          bx0 = Math.min(bx0, point.x); by0 = Math.min(by0, point.y);
          bx1 = Math.max(bx1, point.x); by1 = Math.max(by1, point.y);
        });
      });
      const pad = Math.max(2, Math.min(currentSize.width, currentSize.height) * 0.01);
      bx0 = clamp(bx0 - pad, 0, currentSize.width); by0 = clamp(by0 - pad, 0, currentSize.height);
      bx1 = clamp(bx1 + pad, 0, currentSize.width); by1 = clamp(by1 + pad, 0, currentSize.height);
      const cropW = Math.max(1, bx1 - bx0), cropH = Math.max(1, by1 - by0);
      clone.setAttribute("viewBox", [bx0, by0, cropW, cropH].join(" "));
      clone.setAttribute("width", Math.ceil(cropW));
      clone.setAttribute("height", Math.ceil(cropH));
      const serialized = new XMLSerializer().serializeToString(clone);
      temporary.forEach(function (node) { node.remove(); });
      const source = URL.createObjectURL(new Blob([serialized], { type: "image/svg+xml;charset=utf-8" }));
      return new Promise(function (resolve) {
        const image = new Image();
        image.onload = function () {
          const out = document.createElement("canvas");
          out.width = currentSize.width; out.height = currentSize.height;
          const ctx = out.getContext("2d");
          ctx.drawImage(image, 0, 0);
          URL.revokeObjectURL(source);
          out.toBlob(function (blob) {
            if (!blob) { resolve(false); return; }
            const reader = new FileReader();
            reader.onload = function () {
              insertPastedImage(reader.result, out.width, out.height, lastCanvasPoint);
              resolve(true);
            };
            reader.onerror = function () { resolve(false); };
            reader.readAsDataURL(blob);
          }, "image/png");
        };
        image.onerror = function () { URL.revokeObjectURL(source); resolve(false); };
        image.src = source;
      });
    }

    const contextMenu = document.createElement("div");
    contextMenu.className = "rear-context-menu";
    contextMenu.setAttribute("role", "menu");
    contextMenu.hidden = true;
    contextMenu.innerHTML =
      '<button type="button" role="menuitem" data-cmd="copy"><span>Copy</span><kbd>Ctrl C</kbd></button>' +
      '<button type="button" role="menuitem" data-cmd="paste"><span>Paste</span><kbd>Ctrl V</kbd></button>' +
      '<button type="button" role="menuitem" data-cmd="paste-image"><span>Paste as image</span></button>' +
      '<div class="rear-context-sep"></div>' +
      '<button type="button" role="menuitem" data-cmd="duplicate"><span>Duplicate</span><kbd>Ctrl D</kbd></button>' +
      '<div class="rear-context-sep"></div>' +
      '<div class="rear-context-sub-wrap"><button type="button" role="menuitem" class="rear-context-sub-trigger"><span>Layer order</span><span>›</span></button>' +
        '<div class="rear-context-submenu">' +
          '<button type="button" role="menuitem" data-cmd="front">Bring to Front</button>' +
          '<button type="button" role="menuitem" data-cmd="forward">Bring Forward</button>' +
          '<button type="button" role="menuitem" data-cmd="backward">Send Backward</button>' +
          '<button type="button" role="menuitem" data-cmd="back">Send to Back</button>' +
        '</div></div>' +
      '<button type="button" role="menuitem" data-cmd="center"><span>Center on canvas</span></button>' +
      '<button type="button" role="menuitem" data-cmd="lock"><span>Lock / Unlock</span></button>' +
      '<div class="rear-context-sep"></div>' +
      '<button type="button" role="menuitem" data-cmd="delete" class="is-danger"><span>Delete</span><kbd>Del</kbd></button>';
    document.body.appendChild(contextMenu);

    function closeContextMenu() { contextMenu.hidden = true; }
    function openContextMenu(event) {
      event.preventDefault();
      const target = event.target && event.target.closest ? event.target.closest(".canvas-item") : null;
      if (target && canvas.contains(target)) {
        if (selection.indexOf(target) === -1) select(target);
      } else {
        select(null);
      }
      lastCanvasPoint = canvasPointFromClient(event.clientX, event.clientY);
      contextMenu.querySelectorAll("[data-cmd]").forEach(function (button) {
        const needsSelection = button.dataset.cmd !== "paste" && button.dataset.cmd !== "paste-image";
        button.disabled = needsSelection && !selection.length;
        if (button.dataset.cmd === "lock" && selection.length) {
          button.firstElementChild.textContent = selection.every(isLocked) ? "Unlock" : "Lock";
        }
      });
      contextMenu.hidden = false;
      contextMenu.style.left = "0px";
      contextMenu.style.top = "0px";
      const rect = contextMenu.getBoundingClientRect();
      const x = clamp(event.clientX, 8, window.innerWidth - rect.width - 8);
      const y = clamp(event.clientY, 8, window.innerHeight - rect.height - 8);
      contextMenu.style.left = Math.round(x) + "px";
      contextMenu.style.top = Math.round(y) + "px";
      contextMenu.classList.toggle("opens-left", x + rect.width + 184 > window.innerWidth);
    }

    contextMenu.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-cmd]");
      if (!button || button.disabled) return;
      const cmd = button.dataset.cmd;
      closeContextMenu();
      if (cmd === "copy") { copySelection(); writeSelectionToSystemClipboard(); }
      else if (cmd === "paste") { readSystemClipboard({ point: lastCanvasPoint }); }
      else if (cmd === "paste-image") { pasteAsImage(); }
      else if (cmd === "duplicate") duplicateSelection();
      else if (cmd === "front") reorder("front");
      else if (cmd === "forward") reorder("forward");
      else if (cmd === "backward") reorder("backward");
      else if (cmd === "back") reorder("back");
      else if (cmd === "center") {
        const items = mutable();
        if (items.length) {
          let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
          items.forEach(function (n) {
            corners(n).forEach(function (p) {
              x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y);
              x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y);
            });
          });
          const dx = currentSize.width / 2 - (x0 + x1) / 2;
          const dy = currentSize.height / 2 - (y0 + y1) / 2;
          items.forEach(function (n) {
            const st = getState(n);
            applyTransform(n, Object.assign({}, st, { tx: st.tx + dx, ty: st.ty + dy }));
          });
          drawSelection();
        }
      } else if (cmd === "lock") toggleLock();
      else if (cmd === "delete") deleteSelection();
    });

    contextMenu.addEventListener("pointerdown", function (event) { event.stopPropagation(); });
    document.addEventListener("contextmenu", function (event) {
      if (event.target.closest && (event.target.closest("#canvas-zoom-wrap") || event.target.closest("#selection-overlay"))) {
        openContextMenu(event);
      }
    });
    document.addEventListener("pointerdown", function (event) {
      if (!contextMenu.hidden && !contextMenu.contains(event.target)) closeContextMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !contextMenu.hidden) closeContextMenu();
    });
    document.addEventListener("paste", function (event) {
      if (clipboardTypingTarget(event.target)) return;
      if (!event.target || !(event.target.closest && event.target.closest("#canvas-zoom-wrap")) && !document.body.classList.contains("studio-page")) return;
      const handled = readClipboardEvent(event);
      if (handled) event.preventDefault();
    });
    document.addEventListener("pointermove", function (event) {
      if (event.target && event.target.closest && event.target.closest("#canvas-zoom-wrap")) {
        lastCanvasPoint = canvasPointFromClient(event.clientX, event.clientY);
      }
    }, { passive: true });

    function nudge(dx, dy) {
      mutable().forEach(function (n) {
        const st = getState(n);
        applyTransform(n, Object.assign({}, st, { tx: st.tx + dx, ty: st.ty + dy }));
      });
      drawSelection();
    }

    /* ---------- pointer interactions: move, resize, rotate ---------- */
    function listen(move, up) {
      function end(ev) {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        up(ev);
      }
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
    }

    function startMove(e, reduceTo) {
      const nodes = mutable();
      const start = svgPoint(e);
      const base = nodes.map(function (n) { return { n: n, st: getState(n) }; });
      const lead = nodes.length ? geom(nodes[0]) : null;
      const W = currentSize.width, H = currentSize.height;
      let moved = false;
      listen(function (ev) {
        if (!lead) return;
        if (!moved) {
          if (Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 3) return;
          moved = true;
          setBusy(true);
        }
        const p = svgPoint(ev);
        // keep the lead item's centre on the canvas (an item that starts outside is never snapped in)
        const dx = clamp(lead.cx + p.x - start.x, Math.min(0, lead.cx), Math.max(W, lead.cx)) - lead.cx;
        const dy = clamp(lead.cy + p.y - start.y, Math.min(0, lead.cy), Math.max(H, lead.cy)) - lead.cy;
        base.forEach(function (o) {
          applyTransform(o.n, Object.assign({}, o.st, { tx: o.st.tx + dx, ty: o.st.ty + dy }));
        });
        drawSelection();
      }, function () {
        setBusy(false);
        if (!moved && reduceTo) select(reduceTo);
      });
    }

    function startResize(e, hx, hy) {
      const node = selected;
      if (!node || isLocked(node)) return;
      const g = geom(node), st0 = g.st, MIN = 12;
      const W0 = g.w || 1, H0 = g.h || 1, textNode = isText(node);
      const rad = st0.rot * Math.PI / 180, cos = Math.cos(rad), sin = Math.sin(rad);
      function local(p) {
        const dx = p.x - g.cx, dy = p.y - g.cy;
        return { x: dx * cos + dy * sin, y: -dx * sin + dy * cos };
      }
      const q0 = local(svgPoint(e));
      const grab = { x: q0.x - hx * W0 / 2, y: q0.y - hy * H0 / 2 };   // where on the handle it was grabbed
      setBusy(true);
      listen(function (ev) {
        const q = local(svgPoint(ev));
        const qx = q.x - grab.x, qy = q.y - grab.y;
        // the opposite side (or corner) stays where it is
        let nW = hx ? Math.max(MIN, hx * (qx + hx * W0 / 2)) : W0;
        let nH = hy ? Math.max(MIN, hy * (qy + hy * H0 / 2)) : H0;
        if (hx && hy && (ev.shiftKey || textNode)) {
          const s = Math.max(nW / W0, nH / H0);
          nW = W0 * s; nH = H0 * s;
        }
        const ox = hx ? hx * (nW - W0) / 2 : 0, oy = hy ? hy * (nH - H0) / 2 : 0;
        const ncx = g.cx + ox * cos - oy * sin, ncy = g.cy + ox * sin + oy * cos;
        applyTransform(node, Object.assign({}, st0, {
          sx: Math.max(0.01, nW / (g.b.width || 1)), sy: Math.max(0.01, nH / (g.b.height || 1)),
          tx: ncx - g.lx, ty: ncy - g.ly
        }));
        drawSelection();
      }, function () {
        if (textNode) bakeText(node);
        setBusy(false);
        syncPanel();
        drawSelection();
      });
    }

    function startRotate(e) {
      const node = selected;
      if (!node || isLocked(node)) return;
      const g = geom(node), st0 = g.st;
      function ang(p) { return Math.atan2(p.y - g.cy, p.x - g.cx) * 180 / Math.PI; }
      const a0 = ang(svgPoint(e));
      setBusy(true);
      listen(function (ev) {
        let rot = st0.rot + ang(svgPoint(ev)) - a0;
        if (ev.shiftKey) rot = Math.round(rot / 15) * 15;          // Shift snaps to 15 degrees
        rot = ((rot + 180) % 360 + 360) % 360 - 180;
        applyTransform(node, Object.assign({}, st0, { rot: rot }));
        drawSelection();
      }, function () { setBusy(false); });
    }

    function regular(n, turn) {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const a = Math.PI * 2 * i / n - Math.PI / 2 + (turn || 0);
        pts.push([Math.cos(a), Math.sin(a)]);
      }
      return pts;
    }

    function starShape(n, inner) {
      const pts = [];
      for (let i = 0; i < n * 2; i++) {
        const a = Math.PI * i / n - Math.PI / 2, d = i % 2 ? inner : 1;
        pts.push([d * Math.cos(a), d * Math.sin(a)]);
      }
      return pts;
    }

    function heartPoints() {
      const pts = [];
      for (let i = 0; i < 48; i++) {
        const t = Math.PI * 2 * i / 48;
        pts.push([
          16 * Math.pow(Math.sin(t), 3) / 17,
          -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17
        ]);
      }
      return pts;
    }

    const SHAPES = {
      rectangle:     { group: "shapes", label: "Rectangle", kind: "rect", w: 1.2, h: 0.8, rx: 0.05 },
      square:        { group: "shapes", label: "Square", kind: "rect", w: 0.95, h: 0.95, rx: 0 },
      rounded:       { group: "shapes", label: "Rounded rectangle", kind: "rect", w: 1.2, h: 0.8, rx: 0.3 },
      circle:        { group: "shapes", label: "Circle", kind: "circle" },
      ellipse:       { group: "shapes", label: "Ellipse", kind: "ellipse", rx: 1, ry: 0.65 },
      triangle:      { group: "shapes", label: "Triangle", points: [[0, -1], [1, 0.8], [-1, 0.8]] },
      rtriangle:     { group: "shapes", label: "Right triangle", points: [[-0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]] },
      diamond:       { group: "shapes", label: "Diamond", points: [[0, -1], [0.8, 0], [0, 1], [-0.8, 0]] },
      pentagon:      { group: "shapes", label: "Pentagon", points: regular(5) },
      hexagon:       { group: "shapes", label: "Hexagon", points: regular(6, Math.PI / 6) },
      octagon:       { group: "shapes", label: "Octagon", points: regular(8, Math.PI / 8) },
      trapezoid:     { group: "shapes", label: "Trapezoid", points: [[-0.5, -0.7], [0.5, -0.7], [1, 0.7], [-1, 0.7]] },
      parallelogram: { group: "shapes", label: "Parallelogram", points: [[-0.5, -0.7], [1, -0.7], [0.5, 0.7], [-1, 0.7]] },
      star:          { group: "shapes", label: "Star", points: starShape(5, 0.45) },
      star6:         { group: "shapes", label: "6-point star", points: starShape(6, 0.55) },
      burst:         { group: "shapes", label: "Burst", points: starShape(12, 0.75) },
      cross:         { group: "shapes", label: "Cross", points: [[-0.33, -1], [0.33, -1], [0.33, -0.33], [1, -0.33], [1, 0.33], [0.33, 0.33], [0.33, 1], [-0.33, 1], [-0.33, 0.33], [-1, 0.33], [-1, -0.33], [-0.33, -0.33]] },
      star4:         { group: "shapes", label: "4-point star", points: starShape(4, 0.4) },
      heptagon:      { group: "shapes", label: "Heptagon", points: regular(7) },
      inverted:      { group: "shapes", label: "Inverted triangle", points: [[-1, -0.8], [1, -0.8], [0, 1]] },
      rhombus:       { group: "shapes", label: "Rhombus", points: [[-0.55, -1], [1, 0], [0.55, 1], [-1, 0]] },
      rightArrow:    { group: "shapes", label: "Block arrow right", points: [[-1,-0.35],[0.2,-0.35],[0.2,-0.85],[1,0],[0.2,0.85],[0.2,0.35],[-1,0.35]] },
      leftArrow:     { group: "shapes", label: "Block arrow left", points: [[1,-0.35],[-0.2,-0.35],[-0.2,-0.85],[-1,0],[-0.2,0.85],[-0.2,0.35],[1,0.35]] },
      downArrow:     { group: "shapes", label: "Block arrow down", points: [[-0.35,-1],[0.35,-1],[0.35,0.2],[0.85,0.2],[0,1],[-0.85,0.2],[-0.35,0.2]] },
      upArrow:       { group: "shapes", label: "Block arrow up", points: [[-0.35,1],[0.35,1],[0.35,-0.2],[0.85,-0.2],[0,-1],[-0.85,-0.2],[-0.35,-0.2]] },
      gear:          { group: "shapes", label: "Gear / Cog", points: (function(){ const a=[]; for(let i=0;i<24;i++){const t=i*Math.PI/12, r=i%3===0?1:(i%3===1?.82:.82); a.push([Math.cos(t)*r,Math.sin(t)*r]);} return a; })() },
      tag:           { group: "shapes", label: "Tag / Label", points: [[-1,-0.65],[0.35,-0.65],[1,0],[0.35,0.65],[-1,0.65]] },
      arc:           { group: "shapes", label: "Half circle", points: (function(){const a=[]; for(let i=0;i<=16;i++){const t=Math.PI+i*Math.PI/16;a.push([Math.cos(t),Math.sin(t)]);} a.push([-1,0]); return a;})() },
      pointer:       { group: "icons", label: "Pointer arrow", points: [[-1, -0.6], [0.35, -0.6], [1, 0], [0.35, 0.6], [-1, 0.6]] },
      arrowdown:     { group: "icons", label: "Arrow down", points: [[-0.3, -1], [0.3, -1], [0.3, 0.2], [0.8, 0.2], [0, 1], [-0.8, 0.2], [-0.3, 0.2]] },
      arrowdouble:   { group: "icons", label: "Double arrow", points: [[-1, 0], [-0.45, -0.6], [-0.45, -0.3], [0.45, -0.3], [0.45, -0.6], [1, 0], [0.45, 0.6], [0.45, 0.3], [-0.45, 0.3], [-0.45, 0.6]] },
      ribbon:        { group: "icons", label: "Ribbon", points: [[-0.6, -1], [0.6, -1], [0.6, 1], [0, 0.55], [-0.6, 1]] },
      moon:          { group: "icons", label: "Moon", points: (function () {
        const p = [], n = 20;
        for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 - Math.PI * i / n; p.push([Math.cos(t), Math.sin(t)]); }
        for (let i = 0; i <= n; i++) { const s = -Math.PI * 1.5 + Math.PI * i / n; p.push([0.55 * Math.cos(s), Math.sin(s)]); }
        return p;
      })() },
      heart:         { group: "icons", label: "Heart", points: heartPoints() },
      arrow:         { group: "icons", label: "Arrow right", points: [[-1, -0.3], [0.2, -0.3], [0.2, -0.8], [1, 0], [0.2, 0.8], [0.2, 0.3], [-1, 0.3]] },
      arrowleft:     { group: "icons", label: "Arrow left", points: [[1, -0.3], [-0.2, -0.3], [-0.2, -0.8], [-1, 0], [-0.2, 0.8], [-0.2, 0.3], [1, 0.3]] },
      arrowup:       { group: "icons", label: "Arrow up", points: [[-0.3, 1], [-0.3, -0.2], [-0.8, -0.2], [0, -1], [0.8, -0.2], [0.3, -0.2], [0.3, 1]] },
      chevron:       { group: "icons", label: "Chevron", points: [[-0.6, -1], [0.2, -1], [1, 0], [0.2, 1], [-0.6, 1], [0.2, 0]] },
      bolt:          { group: "icons", label: "Lightning", points: [[0.2, -1], [-0.7, 0.15], [-0.05, 0.15], [-0.2, 1], [0.7, -0.2], [0.05, -0.2]] },
      check:         { group: "icons", label: "Check mark", points: [[-1, 0.1], [-0.7, -0.2], [-0.3, 0.2], [0.7, -0.8], [1, -0.5], [-0.3, 0.8]] },
      speech:        { group: "icons", label: "Speech bubble", points: [[-1, -0.7], [1, -0.7], [1, 0.4], [0.1, 0.4], [-0.5, 0.95], [-0.4, 0.4], [-1, 0.4]] },
      banner:        { group: "icons", label: "Banner", points: [[-1, -0.6], [1, -0.6], [0.7, 0], [1, 0.6], [-1, 0.6], [-0.7, 0]] }
    };

    function shapeNode(def, cx, cy, r, attrs) {
      if (def.kind === "rect") {
        return svgEl("rect", Object.assign({
          x: cx - def.w * r, y: cy - def.h * r, width: def.w * 2 * r, height: def.h * 2 * r, rx: def.rx * r
        }, attrs));
      }
      if (def.kind === "circle") {
        return svgEl("circle", Object.assign({ cx: cx, cy: cy, r: r }, attrs));
      }
      if (def.kind === "ellipse") {
        return svgEl("ellipse", Object.assign({ cx: cx, cy: cy, rx: def.rx * r, ry: def.ry * r }, attrs));
      }
      const pts = def.points.map(function (p) {
        return (cx + p[0] * r).toFixed(1) + "," + (cy + p[1] * r).toFixed(1);
      }).join(" ");
      return svgEl("polygon", Object.assign({ points: pts }, attrs));
    }

    function addShape(key) {
      const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
      const count = canvas.querySelectorAll(".canvas-item").length;
      const cx = W / 2 + ((count % 5) - 2) * m * 0.05;
      const cy = H / 2 + ((count % 5) - 2) * m * 0.05;
      const node = shapeNode(SHAPES[key], cx, cy, m * 0.12,
        { class: "canvas-item", fill: "#2f7bff", "data-shape": key });
      canvas.insertBefore(node, selectionBox);
      select(node);
    }

    function buildShapePanel() {
      Object.keys(SHAPES).forEach(function (key) {
        const def = SHAPES[key];
        const button = document.createElement("button");
        button.type = "button";
        button.className = "add-shape";
        button.title = def.label;
        button.setAttribute("aria-label", "Add " + def.label);

        const icon = svgEl("svg", { viewBox: "-1.15 -1.15 2.3 2.3", "aria-hidden": "true" });
        icon.appendChild(shapeNode(def, 0, 0, 1, { fill: "currentColor" }));
        button.appendChild(icon);

        button.addEventListener("click", function () { addShape(key); });
        document.getElementById("grid-" + def.group).appendChild(button);
      });
    }

    /* =========================================================
       TEXT: adding it, and editing it right inside the canvas frame
       ========================================================= */
    function primaryFamily(value) { return String(value || "").split(",")[0].replace(/["']/g, "").trim(); }

    // Runs done() once a web font is ready, so boxes are measured with the real font.
    function whenFontReady(family, weight, style, done) {
      if (!document.fonts || !document.fonts.load) { done(); return; }
      const spec = (style === "italic" ? "italic " : "") + (weight || 400) + ' 32px "' + primaryFamily(family) + '"';
      document.fonts.load(spec).then(done, done);
    }

    function fitTextInside(node) {
      const maxW = currentSize.width * 0.92, b = node.getBBox();
      if (b.width > maxW) {
        node.setAttribute("font-size", Math.max(8, Math.floor(num(node.getAttribute("font-size"), 16) * maxW / b.width)));
      }
    }

    // One place that puts a text element on the canvas. o: text, family, weight, style, color, scale, anchor, x, y
    function insertText(o) {
      o = o || {};
      const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
      const count = canvas.querySelectorAll(".canvas-item").length;
      const anchor = o.anchor || "middle";
      const x = o.x !== undefined ? o.x : (anchor === "end" ? W * 0.92 : W / 2);
      const y = o.y !== undefined ? o.y : H * (0.3 + 0.1 * (count % 5));
      const node = svgEl("text", {
        x: Math.round(x), y: Math.round(y), class: "canvas-item",
        "font-size": Math.max(8, Math.round((o.scale || 0.05) * m)), "font-weight": o.weight || 400,
        fill: o.color || "#0b2a5b", "font-family": o.family || FONTS[0].value, "text-anchor": anchor
      });
      if (o.style === "italic") node.setAttribute("font-style", "italic");
      node.style.whiteSpace = "pre";
      node.textContent = o.text || "Add text";
      canvas.insertBefore(node, selectionBox);
      fitTextInside(node);
      whenFontReady(o.family || FONTS[0].value, o.weight, o.style, function () {
        if (!node.isConnected) return;
        fitTextInside(node);
        applyTransform(node);
        refreshSelection();
      });
      return node;
    }

    function addText(kind) {
      const presets = {
        heading:    { scale: 0.09,  text: "Add a heading",                 weight: 800 },
        subheading: { scale: 0.055, text: "Add a subheading",              weight: 600 },
        body:       { scale: 0.035, text: "Add a little bit of body text", weight: 400 }
      };
      const node = insertText(presets[kind] || presets.body);
      select(node);
      startTextEdit(node, true);
    }

    function addTextBox() {
      const node = insertText({ scale: 0.05, text: "Add text", weight: 400 });
      select(node);
      startTextEdit(node, true);
    }

    /* ---------- editing text in place ---------- */
    function placeTextEditor() {
      if (!editing) return;
      const n = editing.node, ed = editing.el;
      if (!n.isConnected) { endTextEdit(); return; }
      const m = canvas.getScreenCTM();
      if (!m || !n.textContent) return;
      const g = geom(n), c = corners(n), k = Math.abs(m.a), s = (g.st.sx + g.st.sy) / 2;
      const anchor = n.getAttribute("text-anchor") || "start";
      let ax, ay, ox;
      if (anchor === "end")         { ax = (c[1].x + c[2].x) / 2; ay = (c[1].y + c[2].y) / 2; ox = 100; }
      else if (anchor === "middle") { ax = g.cx; ay = g.cy; ox = 50; }
      else                          { ax = (c[0].x + c[3].x) / 2; ay = (c[0].y + c[3].y) / 2; ox = 0; }
      const fill = n.getAttribute("fill"), op = n.getAttribute("opacity"), st = ed.style;
      st.left = (m.a * ax + m.c * ay + m.e) + "px";
      st.top = (m.b * ax + m.d * ay + m.f) + "px";
      st.transformOrigin = ox + "% 50%";
      st.transform = "translate(-" + ox + "%, -50%) rotate(" + fix(g.st.rot) + "deg)";
      st.fontFamily = n.getAttribute("font-family") || FONTS[0].value;
      st.fontSize = (num(n.getAttribute("font-size"), 16) * s * k) + "px";
      st.fontWeight = n.getAttribute("font-weight") || "400";
      st.fontStyle = n.getAttribute("font-style") || "normal";
      st.textDecoration = n.getAttribute("text-decoration") === "underline" ? "underline" : "none";
      st.color = fill && fill !== "none" ? fill : "#0b2a5b";
      st.opacity = op === null ? "1" : op;
      st.lineHeight = Math.max(1, g.b.height * s * k) + "px";
      st.textAlign = anchor === "end" ? "right" : anchor === "middle" ? "center" : "left";
    }

    function startTextEdit(node, selectAll) {
      if (!node || !isText(node) || isLocked(node) || !node.isConnected) return;
      if (editing && editing.node === node) {
        editing.el.focus();
        if (selectAll) document.execCommand("selectAll", false, null);
        return;
      }
      endTextEdit();
      if (selection.length !== 1 || selection[0] !== node) select(node);

      const ed = document.createElement("div");
      ed.className = "inline-text-editor";
      ed.contentEditable = "true";
      ed.spellcheck = false;
      ed.setAttribute("role", "textbox");
      ed.setAttribute("aria-label", "Edit text");
      ed.textContent = node.textContent;
      document.body.appendChild(ed);
      editing = { node: node, el: ed };
      node.style.whiteSpace = "pre";
      node.style.visibility = "hidden";
      placeTextEditor();

      ed.addEventListener("input", function () {
        node.textContent = ed.textContent.replace(/[\r\n]+/g, " ");
        applyTransform(node);
        drawSelection();
        syncPanel();
      });
      ed.addEventListener("keydown", function (e) {
        e.stopPropagation();
        if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); endTextEdit(); }
      });
      ed.addEventListener("paste", function (e) {
        e.preventDefault();
        const t = ((e.clipboardData || window.clipboardData).getData("text") || "").replace(/[\r\n]+/g, " ");
        document.execCommand("insertText", false, t);
      });
      ed.addEventListener("blur", function (e) {
        if (!editing || editing.el !== ed) return;
        if (e.relatedTarget && floatBar.contains(e.relatedTarget)) return;   // using the size / colour / font controls
        endTextEdit();
      });

      ed.focus();
      const range = document.createRange();
      range.selectNodeContents(ed);
      if (!selectAll) range.collapse(false);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }

    function endTextEdit() {
      if (!editing) return;
      const node = editing.node, ed = editing.el;
      editing = null;
      ed.remove();
      node.style.visibility = "";
      if (!node.isConnected) return;
      if (!node.textContent.trim()) {                       // an emptied text box is removed
        removeItem(node);
        setSelection(selection.filter(function (n) { return n !== node; }));
        return;
      }
      applyTransform(node);
      drawSelection();
      syncPanel();
    }

    function initEditor() {
      const tabs = document.querySelectorAll("[data-tool]");
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (t) { t.classList.toggle("active", t === tab); });
          document.querySelectorAll("[data-panel]").forEach(function (p) {
            p.hidden = p.dataset.panel !== tab.dataset.tool;
          });
        });
      });

      buildShapePanel();

      document.querySelectorAll(".add-text").forEach(function (b) {
        b.addEventListener("click", function () { addText(b.dataset.kind); });
      });

      FONTS.forEach(function (f) {
        const o = document.createElement("option");
        o.value = f.value;
        o.textContent = f.label;
        pp.font.appendChild(o);
      });
      if (tb.font) {
        FONTS.forEach(function (f) { tb.font.appendChild(new Option(f.label, f.value)); });
      }

      /* ----- clicking and dragging on the canvas ----- */
      canvas.addEventListener("pointerdown", function (e) {
        if (e.button > 0) return;
        const item = e.target.closest ? e.target.closest(".canvas-item") : null;
        if (!item || item.parentNode !== canvas) {
          if (!e.shiftKey) select(null);
          return;
        }
        e.preventDefault();
        blurActive();
        let reduceTo = null;
        if (e.shiftKey) {
          if (selection.indexOf(item) !== -1) {            // Shift-click on a selected item removes it
            setSelection(selection.filter(function (n) { return n !== item; }));
            return;
          }
          setSelection(selection.concat(item));
        } else if (selection.indexOf(item) === -1) {
          select(item);
        } else if (selection.length > 1) {
          reduceTo = item;                                 // a plain click (no drag) narrows to this one
        }
        startMove(e, reduceTo);
      });

      // clicking the empty area around the canvas also deselects
      stageScroll.addEventListener("pointerdown", function (e) {
        if (e.target.closest("#canvas, #selection-overlay, .page-strip")) return;
        if (!e.shiftKey) select(null);
      });

      overlay.addEventListener("pointerdown", function (e) {
        const h = e.target.closest ? e.target.closest("[data-kind]") : null;
        if (!h || e.button > 0) return;
        e.preventDefault();
        e.stopPropagation();
        blurActive();
        if (h.dataset.kind === "rotate") startRotate(e);
        else startResize(e, Number(h.dataset.hx), Number(h.dataset.hy));
      });

      canvas.addEventListener("dblclick", function (e) {
        const item = e.target.closest ? e.target.closest(".canvas-item") : null;
        if (item && isText(item) && !isLocked(item)) { select(item); startTextEdit(item, true); }
      });

      // Clicking text that is already selected (without dragging) lets you type right in the frame.
      let downInfo = null;
      canvas.addEventListener("pointerdown", function (e) {
        const item = e.target.closest ? e.target.closest(".canvas-item") : null;
        downInfo = item && item.parentNode === canvas
          ? { item: item, was: selection.length === 1 && selection[0] === item && !e.shiftKey, x: e.clientX, y: e.clientY }
          : null;
      }, true);
      canvas.addEventListener("click", function (e) {
        const d = downInfo;
        downInfo = null;
        if (!d || !d.was || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) return;
        if (isText(d.item) && !isLocked(d.item) && selection.length === 1 && selection[0] === d.item) startTextEdit(d.item, false);
      });

      // Clicking anywhere else (not the editor, not the toolbar) finishes the edit.
      document.addEventListener("pointerdown", function (e) {
        if (!editing) return;
        if (editing.el.contains(e.target) || floatBar.contains(e.target)) return;
        endTextEdit();
      }, true);

      /* ----- floating toolbar ----- */
      const ACTIONS = {
        duplicate: duplicateSelection,
        "flip-h": function () { flip("h"); },
        "flip-v": function () { flip("v"); },
        forward: function () { reorder("forward"); },
        backward: function () { reorder("backward"); },
        lock: toggleLock,
        "delete": deleteSelection
      };
      floatBar.addEventListener("click", function (e) {
        const b = e.target.closest("[data-act]");
        if (b && !b.disabled && ACTIONS[b.dataset.act]) ACTIONS[b.dataset.act]();
      });

      /* ----- properties panel ----- */
      pp.close.addEventListener("click", function () { select(null); });
      pp.order.addEventListener("click", function (e) {
        const b = e.target.closest("[data-order]");
        if (b) reorder(b.dataset.order);
      });

      pp.fill.addEventListener("input", function () {
        mutable().forEach(function (n) { if (!isImage(n)) n.setAttribute("fill", pp.fill.value); });
        pp.nofill.checked = false;
      });
      pp.nofill.addEventListener("change", function () {
        mutable().forEach(function (n) {
          if (!isImage(n)) n.setAttribute("fill", pp.nofill.checked ? "none" : pp.fill.value);
        });
      });

      pp.opacity.addEventListener("input", function () {
        const v = Number(pp.opacity.value);
        pp.opacityOut.textContent = v + "%";
        mutable().forEach(function (n) {
          if (v >= 100) n.removeAttribute("opacity"); else n.setAttribute("opacity", v / 100);
        });
      });

      pp.radius.addEventListener("input", function () {
        const v = Number(pp.radius.value);
        pp.radiusOut.textContent = v + "px";
        mutable().forEach(function (n) {
          if (tag(n) === "rect") { n.setAttribute("rx", v); n.setAttribute("ry", v); }
        });
      });

      // Border width is shown in canvas pixels as it looks on screen, so it is divided by the item's scale.
      function applyStroke() {
        const w = Number(pp.strokeW.value);
        pp.strokeWOut.textContent = w + "px";
        mutable().forEach(function (n) {
          if (isImage(n)) return;
          if (w <= 0) { n.removeAttribute("stroke"); n.removeAttribute("stroke-width"); return; }
          n.setAttribute("stroke", pp.strokeC.value);
          n.setAttribute("stroke-width", fix(w / avgScale(n)));
          n.setAttribute("stroke-linejoin", "round");
        });
      }
      pp.strokeW.addEventListener("input", applyStroke);
      pp.strokeC.addEventListener("input", function () {
        if (Number(pp.strokeW.value) === 0) pp.strokeW.value = 4;
        applyStroke();
      });

      function applyShadow() {
        const on = pp.shOn.checked;
        pp.shBody.hidden = !on;
        pp.shBlurOut.textContent = pp.shBlur.value + "px";
        pp.shXOut.textContent = pp.shX.value + "px";
        pp.shYOut.textContent = pp.shY.value + "px";
        mutable().forEach(function (n) {
          if (on) {
            n.dataset.shadow = "1";
            n.dataset.shColor = pp.shColor.value;
            n.dataset.shBlur = pp.shBlur.value;
            n.dataset.shX = pp.shX.value;
            n.dataset.shY = pp.shY.value;
          } else {
            delete n.dataset.shadow;
          }
          syncShadow(n);
        });
      }
      [pp.shOn, pp.shColor, pp.shBlur, pp.shX, pp.shY].forEach(function (c) {
        c.addEventListener("input", applyShadow);
      });

      pp.rot.addEventListener("input", function () {
        const v = Number(pp.rot.value);
        if (!isFinite(v) || !selected || isLocked(selected)) return;
        applyTransform(selected, Object.assign({}, getState(selected), { rot: v }));
        drawSelection();
      });

      /* ----- text controls ----- */
      function texts() { return mutable().filter(isText); }
      function refit(list) {
        list.forEach(function (n) { applyTransform(n); });
        drawSelection();
      }

      pp.text.addEventListener("input", function () {
        if (!selected || !isText(selected) || isLocked(selected)) return;
        selected.textContent = pp.text.value;
        refit([selected]);
      });
      pp.text.addEventListener("change", function () {
        if (selected && isText(selected) && !selected.textContent.trim()) {
          selected.textContent = "Text";
          pp.text.value = "Text";
          refit([selected]);
        }
      });
      pp.font.addEventListener("change", function () {
        const list = texts();
        list.forEach(function (n) { n.setAttribute("font-family", pp.font.value); });
        refit(list);
      });
      pp.size.addEventListener("input", function () {
        const size = Number(pp.size.value);
        if (!(size >= 8 && size <= 1000)) return;
        const list = texts();
        list.forEach(function (n) { n.setAttribute("font-size", size); });
        refit(list);
      });

      function toggleStyle(btn, attr, onValue, offValue, isOn) {
        btn.addEventListener("click", function () {
          const list = texts();
          if (!list.length) return;
          const turnOn = !isOn(list[0]);
          list.forEach(function (n) { n.setAttribute(attr, turnOn ? onValue : offValue); });
          refit(list);
          syncPanel();
        });
      }
      toggleStyle(pp.bold, "font-weight", 800, 400, function (n) { return num(n.getAttribute("font-weight"), 400) >= 700; });
      toggleStyle(pp.italic, "font-style", "italic", "normal", function (n) { return n.getAttribute("font-style") === "italic"; });
      toggleStyle(pp.underline, "text-decoration", "underline", "none", function (n) { return n.getAttribute("text-decoration") === "underline"; });

      pp.align.addEventListener("click", function (e) {
        const button = e.target.closest("button");
        if (!button) return;
        const list = texts();
        list.forEach(function (n) {
          const b = n.getBBox();
          const x = { start: b.x, middle: b.x + b.width / 2, end: b.x + b.width }[button.dataset.align];
          n.setAttribute("x", x);
          n.setAttribute("text-anchor", button.dataset.align);
        });
        refit(list);
        syncPanel();
      });

      /* ----- text controls in the floating toolbar (font, size, colour, bold, italic) ----- */
      function setTextAttr(attr, value) {
        const list = texts();
        if (!list.length) return;
        list.forEach(function (n) { n.setAttribute(attr, value); });
        refit(list);
        syncPanel();
      }
      function setTextSize(v) {
        if (v >= 8 && v <= 1000) setTextAttr("font-size", Math.round(v));
      }
      function stepTextSize(dir) {
        const t = texts()[0];
        if (!t) return;
        const cur = num(t.getAttribute("font-size"), 16);
        const step = cur < 40 ? 2 : cur < 120 ? 4 : 10;
        setTextSize(clamp(Math.round(cur + dir * step), 8, 1000));
        tb.size.value = Math.round(num(t.getAttribute("font-size"), 16));   // the box may still have focus, so update it here
      }
      if (tb.group) {
        // keep the text cursor in the box while the toolbar buttons are pressed
        floatBar.addEventListener("mousedown", function (e) {
          if (e.target.closest("button")) e.preventDefault();
        });
        tb.font.addEventListener("change", function () {
          setTextAttr("font-family", tb.font.value);
          const t = texts()[0];
          whenFontReady(tb.font.value, t && t.getAttribute("font-weight"), t && t.getAttribute("font-style"), function () {
            refit(texts());
          });
        });
        tb.size.addEventListener("input", function () { setTextSize(Number(tb.size.value)); });
        tb.dec.addEventListener("click", function () { stepTextSize(-1); });
        tb.inc.addEventListener("click", function () { stepTextSize(1); });
        tb.color.addEventListener("input", function () { setTextAttr("fill", tb.color.value); });
        tb.bold.addEventListener("click", function () { pp.bold.click(); });
        tb.italic.addEventListener("click", function () { pp.italic.click(); });
      }

      /* ----- keyboard shortcuts ----- */
      document.addEventListener("keydown", function (e) {
        const exportModal = byId("export-modal");
        if (exportModal && !exportModal.hidden) return;

        const a = document.activeElement;
        const typing = !!a && (a.isContentEditable || a.tagName === "TEXTAREA" || a.tagName === "SELECT" ||
          (a.tagName === "INPUT" && !/^(checkbox|radio|button|submit)$/.test(a.type)));
        const mod = e.ctrlKey || e.metaKey;

        if (e.key === "Escape") {
          if (typing) a.blur();
          if (selection.length) select(null);
          return;
        }
        if (typing) return;
        if (e.key === "Enter" && selected && isText(selected) && !isLocked(selected)) {
          e.preventDefault();
          startTextEdit(selected, false);
          return;
        }

        const key = e.key.toLowerCase();
        if (mod && key === "c") { if (selection.length) { copySelection(); writeSelectionToSystemClipboard(); e.preventDefault(); } return; }
        if (mod && key === "v") { return; } // Native paste event handles both system and internal clipboard data.
        if (mod && key === "d") { if (selection.length) duplicateSelection(); e.preventDefault(); return; }
        if (mod && key === "a") { setSelection(allItems()); e.preventDefault(); return; }
        if (mod || !selection.length) return;

        if (e.key === "Delete" || e.key === "Backspace") { deleteSelection(); e.preventDefault(); return; }
        const step = e.shiftKey ? 10 : 1;
        if (e.key === "ArrowLeft")  { nudge(-step, 0); e.preventDefault(); }
        if (e.key === "ArrowRight") { nudge(step, 0);  e.preventDefault(); }
        if (e.key === "ArrowUp")    { nudge(0, -step); e.preventDefault(); }
        if (e.key === "ArrowDown")  { nudge(0, step);  e.preventDefault(); }
      });

      /* ----- keep handles and toolbar in sync with zoom, resizing and scrolling ----- */
      if (window.ResizeObserver) new ResizeObserver(refreshSelection).observe(canvas);
      if (window.MutationObserver) {
        new MutationObserver(refreshSelection).observe(zoomWrap, { attributes: true, attributeFilter: ["style"] });
      }
      zoomWrap.addEventListener("transitionend", refreshSelection);
      window.addEventListener("resize", refreshSelection);
      stageScroll.addEventListener("scroll", function () { positionToolbar(); placeTextEditor(); }, { passive: true });
      if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", refreshSelection);
    }

    function initExport() {
      const exportBtn = document.getElementById("btn-export");
      const modal = document.getElementById("export-modal");
      const warningEl = document.getElementById("export-warning");
      const previewWrap = document.getElementById("export-preview-wrap");
      const previewImg = document.getElementById("export-preview-img");
      const cancelBtn = document.getElementById("export-cancel");
      const confirmBtn = document.getElementById("export-confirm");

      if (!exportBtn || !modal) return;

      function closeModal() {
        modal.hidden = true;
      }

      /* Fonts: an SVG drawn as an image cannot load web fonts by itself, so the fonts the design uses are embedded. */
      const fontCssCache = {};

      function fileToDataUrl(url) {
        return fetch(url).then(function (r) { if (!r.ok) throw new Error("font"); return r.blob(); }).then(function (blob) {
          return new Promise(function (resolve) {
            const fr = new FileReader();
            fr.onload = function () { resolve(fr.result); };
            fr.onerror = function () { resolve(""); };
            fr.readAsDataURL(blob);
          });
        });
      }

      function googleFontCss(label) {
        const spec = GOOGLE_FONT_SPECS[label];
        if (!spec) return Promise.resolve("");
        if (fontCssCache[label]) return fontCssCache[label];
        fontCssCache[label] = fetch("https://fonts.googleapis.com/css2?family=" + spec + "&display=swap")
          .then(function (r) { return r.ok ? r.text() : ""; })
          .then(function (css) {
            const blocks = [], re = /\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g;
            let m;
            while ((m = re.exec(css))) { if (m[1] === "latin") blocks.push(m[2]); }
            return Promise.all(blocks.map(function (block) {
              const u = /url\(([^)]+)\)/.exec(block);
              if (!u) return "";
              return fileToDataUrl(u[1].replace(/["']/g, "")).then(function (d) {
                return d ? block.replace(u[0], "url(" + d + ")") : "";
              }, function () { return ""; });
            })).then(function (parts) { return parts.join("\n"); });
          })
          .catch(function () { return ""; })
          .then(function (css) { if (!css) delete fontCssCache[label]; return css; });
        return fontCssCache[label];
      }

      function fontCssFor(root) {
        const used = {};
        root.querySelectorAll("text").forEach(function (t) { used[primaryFamily(t.getAttribute("font-family"))] = true; });
        return Promise.all(Object.keys(used).map(function (name) {
          const f = FONTS.find(function (x) { return primaryFamily(x.value) === name; });
          if (f && f.brand) return Promise.resolve("@font-face{font-family:'" + name + "';src:url(" + f.brand + ");}");
          return googleFontCss(name);
        })).then(function (parts) { return parts.join("\n"); });
      }

      /* ---------- pages -> pictures ---------- */
      function currentCanvasPage() {
        const clone = canvas.cloneNode(true);
        const sel = clone.querySelector("#selection-box");
        if (sel) sel.remove();
        clone.setAttribute("xmlns", SVG_NS);
        clone.setAttribute("width", currentSize.width);
        clone.setAttribute("height", currentSize.height);
        return { width: currentSize.width, height: currentSize.height, svg: new XMLSerializer().serializeToString(clone) };
      }

      function getPages() {
        if (window.__rearPages) { try { return window.__rearPages.all(); } catch (e) {} }
        return [currentCanvasPage()];
      }

      function pageHasItems(p) { return p.svg.indexOf("canvas-item") !== -1; }

      // returns the page SVG with the fonts it uses embedded (so text looks right outside the app)
      function pageSvgWithFonts(p) {
        let doc;
        try { doc = new DOMParser().parseFromString(p.svg, "image/svg+xml"); } catch (e) { return Promise.resolve(p.svg); }
        const root = doc.documentElement;
        if (!root || root.nodeName.toLowerCase() !== "svg") return Promise.resolve(p.svg);
        root.setAttribute("width", p.width);
        root.setAttribute("height", p.height);
        const timeout = new Promise(function (resolve) { setTimeout(function () { resolve(""); }, 6000); });
        return Promise.race([fontCssFor(root), timeout]).catch(function () { return ""; }).then(function (css) {
          if (css) {
            const style = doc.createElementNS(SVG_NS, "style");
            style.textContent = css;
            root.insertBefore(style, root.firstChild);
          }
          return new XMLSerializer().serializeToString(root);
        });
      }

      function svgToPng(svgString, w, h, scale) {
        return new Promise(function (resolve) {
          const url = URL.createObjectURL(new Blob([svgString], { type: "image/svg+xml;charset=utf-8" }));
          const img = new Image();
          img.onload = function () {
            const out = document.createElement("canvas");
            out.width = Math.round(w * scale);
            out.height = Math.round(h * scale);
            try {
              out.getContext("2d").drawImage(img, 0, 0, out.width, out.height);
              const data = out.toDataURL("image/png");
              URL.revokeObjectURL(url);
              resolve(data);
            } catch (err) {
              URL.revokeObjectURL(url);
              resolve("");
            }
          };
          img.onerror = function () { URL.revokeObjectURL(url); resolve(""); };
          img.src = url;
        });
      }

      function renderPagePng(p, scale) {
        return pageSvgWithFonts(p).then(function (svg) { return svgToPng(svg, p.width, p.height, scale || 1); });
      }

      // kept for other callers: the current canvas as a PNG
      function renderCanvasToPng(callback) {
        renderPagePng(currentCanvasPage(), 1).then(callback);
      }

      /* ---------- libraries (lib/ folder first, then a CDN) ---------- */
      const LIBS = {
        pdf:  { check: function () { return window.jspdf && window.jspdf.jsPDF; },
                src: ["lib/jspdf.umd.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"] },
        pptx: { check: function () { return window.PptxGenJS; },
                src: ["lib/pptxgen.bundle.js", "https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js"] },
        docx: { check: function () { return window.docx; },
                src: ["lib/docx.umd.js", "https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js"] }
      };
      const libPromises = {};
      function loadLib(name) {
        const lib = LIBS[name];
        if (lib.check()) return Promise.resolve(lib.check());
        if (libPromises[name]) return libPromises[name];
        libPromises[name] = lib.src.reduce(function (chain, url) {
          return chain.catch(function () {
            return new Promise(function (resolve, reject) {
              const s = document.createElement("script");
              s.src = url;
              s.onload = function () { lib.check() ? resolve(lib.check()) : reject(new Error("lib")); };
              s.onerror = function () { s.remove(); reject(new Error("lib")); };
              document.head.appendChild(s);
            });
          });
        }, Promise.reject(new Error("start"))).catch(function () {
          delete libPromises[name];
          throw new Error("Could not load the " + name.toUpperCase() + " tools. Check your internet connection and try again.");
        });
        return libPromises[name];
      }

      /* ---------- file builders ---------- */
      function baseName() {
        const t = (window.__rearPages && window.__rearPages.title()) || "rear-studio-design";
        return t.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").slice(0, 60) || "rear-studio-design";
      }
      function saveBlob(blob, name) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      }
      function dataUrlToBytes(d) {
        const bin = atob(d.split(",")[1]), arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return arr;
      }
      function renderAll(pages, scale) {
        return pages.reduce(function (chain, p) {
          return chain.then(function (list) {
            return renderPagePng(p, scale).then(function (png) {
              if (!png) throw new Error("A page could not be drawn. Please try again.");
              list.push(png);
              return list;
            });
          });
        }, Promise.resolve([]));
      }
      function exportScale(pages) {
        const big = Math.max.apply(null, pages.map(function (p) { return Math.max(p.width, p.height); }));
        return Math.min(2, 3000 / big);
      }

      const BUILDERS = {
        png: function (pages) {
          return renderAll(pages, 1).then(function (pngs) {
            pngs.forEach(function (png, i) {
              setTimeout(function () {
                saveBlob(new Blob([dataUrlToBytes(png)], { type: "image/png" }),
                  baseName() + (pngs.length > 1 ? "-page-" + (i + 1) : "") + ".png");
              }, i * 300);
            });
          });
        },
        svg: function (pages) {
          return pages.reduce(function (chain, p, i) {
            return chain.then(function () {
              return pageSvgWithFonts(p).then(function (svg) {
                setTimeout(function () {
                  saveBlob(new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + svg], { type: "image/svg+xml" }),
                    baseName() + (pages.length > 1 ? "-page-" + (i + 1) : "") + ".svg");
                }, i * 300);
              });
            });
          }, Promise.resolve());
        },
        pdf: function (pages) {
          return Promise.all([loadLib("pdf"), renderAll(pages, exportScale(pages))]).then(function (r) {
            const JsPDF = r[0], pngs = r[1];
            let doc = null;
            pages.forEach(function (p, i) {
              const orient = p.width >= p.height ? "l" : "p";
              if (!doc) doc = new JsPDF({ orientation: orient, unit: "px", format: [p.width, p.height], hotfixes: ["px_scaling"] });
              else doc.addPage([p.width, p.height], orient);
              doc.addImage(pngs[i], "PNG", 0, 0, p.width, p.height, undefined, "FAST");
            });
            saveBlob(doc.output("blob"), baseName() + ".pdf");
          });
        },
        pptx: async function (pages) {
          const Pptx = await loadLib("pptx");
          const first = pages[0] || { width: 1080, height: 1080 };
          const slideWpx = Math.max(1, Number(first.width) || 1080);
          const slideHpx = Math.max(1, Number(first.height) || 1080);
          const slideW = slideWpx / 96, slideH = slideHpx / 96;
          const pres = new Pptx();
          pres.defineLayout({ name: "REAR_CUSTOM", width: slideW, height: slideH });
          pres.layout = "REAR_CUSTOM";
          pres.title = baseName();
          pres.author = "REAR Studio";

          const warnings = [], warned = Object.create(null);
          function warn(message) { if (!warned[message]) { warned[message] = true; warnings.push(message); } }
          function n(v, d) { const x = parseFloat(v); return Number.isFinite(x) ? x : d; }
          function hex(v, fallback) {
            let h = String(v || fallback || "#FFFFFF").trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
            if (!h) return String(fallback || "FFFFFF").replace("#", "").toUpperCase();
            h = h[1]; if (h.length === 3) h = h.split("").map(c => c + c).join("");
            return h.toUpperCase();
          }
          function styleOf(el, parent) {
            const s = Object.assign({}, parent || {}), inline = {};
            (el.getAttribute("style") || "").split(";").forEach(part => { const i = part.indexOf(":"); if (i > 0) inline[part.slice(0, i).trim()] = part.slice(i + 1).trim(); });
            ["fill","stroke","stroke-width","font-family","font-size","font-weight","font-style","text-anchor","opacity","fill-opacity","stroke-opacity"].forEach(k => {
              const v = el.getAttribute(k) || inline[k]; if (v != null && v !== "") s[k] = v;
            });
            return s;
          }
          function transformOf(value, parent) {
            const t = Object.assign({ sx: 1, sy: 1, tx: 0, ty: 0 }, parent || {}), str = String(value || "");
            if (/rotate|matrix|skew/i.test(str)) return null;
            const re = /(translate|scale)\s*\(([^)]*)\)/g; let m;
            while ((m = re.exec(str))) {
              const a = m[2].trim().split(/[ ,]+/).filter(Boolean).map(Number);
              if (!a.length || a.some(v => !Number.isFinite(v))) return null;
              if (m[1] === "translate") { t.tx += (a[0] || 0) * t.sx; t.ty += (a.length > 1 ? a[1] : 0) * t.sy; }
              else { t.sx *= a[0]; t.sy *= a.length > 1 ? a[1] : a[0]; }
            }
            return t;
          }
          function xy(pageFit, x, y) { return { x: (pageFit.ox + x * pageFit.scale) / 96, y: (pageFit.oy + y * pageFit.scale) / 96 }; }
          function rect(pageFit, x, y, w, h) { const p = xy(pageFit, x, y); return { x: p.x, y: p.y, w: Math.max(.005, w * pageFit.scale / 96), h: Math.max(.005, h * pageFit.scale / 96) }; }
          function hrefOf(el) { return el.getAttribute("href") || el.getAttributeNS("http://www.w3.org/1999/xlink", "href") || ""; }
          function blobData(blob) { return new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(String(r.result || "")); r.onerror = reject; r.readAsDataURL(blob); }); }
          async function normalizeImageData(data) {
            // Keep GIF bytes intact so animated GIFs remain animated in PowerPoint.
            if (/^data:image\/(png|jpeg|jpg|gif);/i.test(data)) return data;
            return new Promise(resolve => {
              const img = new Image();
              img.onload = function () {
                try {
                  const c = document.createElement("canvas"); c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height;
                  c.getContext("2d").drawImage(img, 0, 0);
                  resolve(c.toDataURL("image/png"));
                } catch (e) { warn("An image format could not be converted for PowerPoint and was skipped."); resolve(""); }
              };
              img.onerror = function () { warn("An image format could not be converted for PowerPoint and was skipped."); resolve(""); };
              img.src = data;
            });
          }
          async function imageData(href) {
            if (/^data:image\//i.test(href)) return normalizeImageData(href);
            try {
              if (!/^https?:\/\//i.test(href) && !/^blob:/i.test(href)) throw new Error("unsupported image URL");
              const response = await fetch(href, { mode: "cors", credentials: "omit" });
              if (!response.ok) throw new Error("image request failed");
              const blob = await response.blob();
              if (!/^image\//i.test(blob.type || "")) throw new Error("not an image");
              return await normalizeImageData(await blobData(blob));
            } catch (e) {
              warn("Some external images could not be embedded because their host blocks cross-origin access (CORS). The rest of the presentation was exported.");
              return "";
            }
          }
          async function prepareImages(root) {
            for (const el of Array.from(root.querySelectorAll("image"))) {
              const href = hrefOf(el); if (!href || /^data:image\//i.test(href)) continue;
              const data = await imageData(href);
              if (data) el.setAttribute("href", data); else el.remove();
            }
          }
          async function rasterLayer(page, target, backgroundOnly) {
            const svg = await pageSvgWithFonts(page);
            const doc = new DOMParser().parseFromString(svg, "image/svg+xml"), root = doc.documentElement;
            const defs = Array.from(root.children).filter(el => el.tagName.toLowerCase() === "defs");
            const keep = backgroundOnly
              ? Array.from(root.children).filter(el => el.tagName.toLowerCase() === "defs" || !(el.classList && el.classList.contains("canvas-item")))
              : defs.concat(target.cloneNode(true));
            Array.from(root.children).forEach(el => el.remove());
            keep.forEach(el => root.appendChild(el));
            root.setAttribute("xmlns", "http://www.w3.org/2000/svg");
            root.setAttribute("width", page.width); root.setAttribute("height", page.height);
            await prepareImages(root);
            return svgToPng(new XMLSerializer().serializeToString(root), page.width, page.height, 2);
          }
          function complex(node) {
            const tag = node.tagName.toLowerCase(), tr = node.getAttribute("transform") || "", fill = node.getAttribute("fill") || "";
            // Structured editor objects have dedicated native PowerPoint exporters; don't rasterize their SVG preview children.
            if (tag === "g" && ["editable-chart", "editable-table"].includes(node.getAttribute("data-shape"))) return false;
            // Circle and Polaroid frames can stay native (and keep animated GIFs); custom masks use a crisp raster fallback.
            if (tag === "g" && node.hasAttribute("data-frame")) return !["circle", "polaroid"].includes(node.getAttribute("data-frame"));
            if (/rotate|matrix|skew/i.test(tr) || /url\s*\(/i.test(fill) || node.hasAttribute("clip-path") || node.hasAttribute("mask") || node.hasAttribute("filter")) return true;
            if (["path","polyline","foreignobject","use"].includes(tag)) return true;
            if (tag === "polygon") { const p = (node.getAttribute("points") || "").trim().split(/[ ,]+/).filter(Boolean); if (p.length > 6 || !["triangle","star","star4","hexagon","pentagon","diamond","rhombus","rightArrow","leftArrow","upArrow","downArrow"].includes(node.getAttribute("data-shape"))) return true; }
            return Array.from(node.children || []).some(complex);
          }
          function textOf(el) {
            const spans = Array.from(el.children || []).filter(c => c.tagName.toLowerCase() === "tspan");
            if (!spans.length) return (el.textContent || "").replace(/\r/g, "");
            let out = "", previousY = null;
            spans.forEach((span, index) => {
              const y = span.getAttribute("y"), dy = span.getAttribute("dy");
              const newLine = index > 0 && ((dy != null && Math.abs(n(dy, 0)) > 0.01) || (y != null && previousY != null && y !== previousY));
              if (newLine) out += "\n";
              out += span.textContent || "";
              if (y != null) previousY = y;
            });
            return out;
          }
          async function addNode(slide, page, fit, el, parentTransform, parentStyle) {
            const tag = el.tagName.toLowerCase();
            if (["defs","metadata","title","desc"].includes(tag)) return;
            const tr = transformOf(el.getAttribute("transform"), parentTransform);
            if (!tr) throw new Error("Unsupported SVG transform");
            const st = styleOf(el, parentStyle), fill = st.fill || "#2F7BFF", stroke = st.stroke || "none";
            const fillColor = hex(fill, "#2F7BFF"), strokeColor = hex(stroke, fill);
            const linePt = Math.max(.1, n(st["stroke-width"], 1) * fit.scale * .75);

            if (tag === "g" && el.hasAttribute("data-frame")) {
              const kind = el.getAttribute("data-frame"), image = el.querySelector("image[data-frame-img]");
              if (kind === "arch") throw new Error("Arch photo frames require SVG clipping.");
              // Polaroid frames include a native white card behind the picture.
              for (const child of Array.from(el.children || [])) {
                if (child.tagName.toLowerCase() === "defs" || child === image) continue;
                await addNode(slide, page, fit, child, tr, st);
              }
              if (image) {
                const data = await imageData(hrefOf(image));
                if (data) {
                  const ix = n(image.getAttribute("x"), 0) * tr.sx + tr.tx;
                  const iy = n(image.getAttribute("y"), 0) * tr.sy + tr.ty;
                  const iw = n(image.getAttribute("width"), 0) * Math.abs(tr.sx);
                  const ih = n(image.getAttribute("height"), 0) * Math.abs(tr.sy);
                  const b = rect(fit, ix, iy, iw, ih);
                  const imageOptions = { data: data, x: b.x, y: b.y, w: b.w, h: b.h, sizing: { type: "cover", w: b.w, h: b.h } };
                  if (kind === "circle") imageOptions.rounding = true;
                  slide.addImage(imageOptions);
                }
              }
              return;
            }

            if (tag === "g" && el.getAttribute("data-shape") === "editable-chart") {
              const f = el.querySelector("rect"), x = f ? n(f.getAttribute("x"), 0) : page.width * .1, y = f ? n(f.getAttribute("y"), 0) : page.height * .1;
              const w = f ? n(f.getAttribute("width"), page.width * .8) : page.width * .8, h = f ? n(f.getAttribute("height"), page.height * .8) : page.height * .8;
              const b = rect(fit, x * tr.sx + tr.tx, y * tr.sy + tr.ty, w * Math.abs(tr.sx), h * Math.abs(tr.sy));
              const labels = JSON.parse(el.getAttribute("data-chart-labels") || "[]"), values = JSON.parse(el.getAttribute("data-chart-values") || "[]").map(v => n(v, 0));
              const colors = JSON.parse(el.getAttribute("data-chart-colors") || "[\"#1D5FD6\"]").map(v => hex(v));
              const kind = el.getAttribute("data-chart-type") || "bar";
              slide.addChart(kind === "line" ? "line" : kind === "pie" ? "pie" : kind === "donut" ? "doughnut" : "bar",
                [{ name: "Series 1", labels, values }], { x: b.x, y: b.y, w: b.w, h: b.h, showTitle: true,
                  title: el.getAttribute("data-chart-title") || "Chart", showLegend: false, showValue: false,
                  chartColors: colors, catAxisLabelFontSize: 9, valAxisLabelFontSize: 9, showBorder: false });
              return;
            }
            if (tag === "g" && el.getAttribute("data-shape") === "editable-table") {
              const rows = Math.max(1, Math.round(n(el.getAttribute("data-table-rows"), 1))), cols = Math.max(1, Math.round(n(el.getAttribute("data-table-cols"), 1)));
              const cells = Array.from({ length: rows }, () => Array.from({ length: cols }, () => ({ text: "", options: {} })));
              const rs = Array.from(el.querySelectorAll(":scope > rect")), ts = Array.from(el.querySelectorAll(":scope > text.rear-table-cell-text"));
              rs.forEach((cellRect, index) => { const r = Math.floor(index / cols), c = index % cols; if (cells[r] && cells[r][c]) cells[r][c].options.fill = { color: hex(cellRect.dataset.cellFill || cellRect.getAttribute("fill"), el.getAttribute("data-cell-fill") || "#FFFFFF") }; });
              const first = rs[0], x0 = first ? n(first.getAttribute("x"), 0) : 0, y0 = first ? n(first.getAttribute("y"), 0) : 0;
              const right = rs.reduce((m, r) => Math.max(m, n(r.getAttribute("x"), 0) + n(r.getAttribute("width"), 0)), x0);
              const bottom = rs.reduce((m, r) => Math.max(m, n(r.getAttribute("y"), 0) + n(r.getAttribute("height"), 0)), y0);
              const borderMode = el.getAttribute("data-border-mode") || "all", cellFill = hex(el.getAttribute("data-cell-fill"), "#FFFFFF"), borderColor = hex(el.getAttribute("data-border-color"), "#1D5FD6");
              ts.forEach(t => { const r = Math.round(n(t.getAttribute("data-cell-row"), 0)), c = Math.round(n(t.getAttribute("data-cell-col"), 0)); if (!cells[r] || !cells[r][c]) return;
                const tsx = styleOf(t, st); cells[r][c] = { text: t.textContent || "", options: { color: hex(tsx.fill, "#0B2A5B"), fontFace: String(tsx["font-family"] || "Arial").split(",")[0].replace(/["']/g, ""), fontSize: Math.max(6, n(tsx["font-size"], 16) * fit.scale * .75), bold: n(tsx["font-weight"], 400) >= 600, align: "center", valign: "mid", border: borderMode === "none" ? 0 : { pt: .6, color: borderColor }, margin: .03 } }; });
              const b = rect(fit, x0 * tr.sx + tr.tx, y0 * tr.sy + tr.ty, Math.max(1, right - x0) * Math.abs(tr.sx), Math.max(1, bottom - y0) * Math.abs(tr.sy));
              slide.addTable(cells, { x: b.x, y: b.y, w: b.w, h: b.h, rowH: b.h / rows, colW: b.w / cols, border: borderMode === "none" ? 0 : { pt: .6, color: borderColor }, margin: .03, autoFit: false });
              return;
            }
            if (tag === "text") {
              const px = n(el.getAttribute("x"), 0) * tr.sx + tr.tx, py = n(el.getAttribute("y"), 0) * tr.sy + tr.ty;
              const fs = n(st["font-size"], 32) * Math.abs(tr.sy), content = textOf(el), lines = Math.max(1, content.split("\n").length);
              const face = String(st["font-family"] || "Arial").split(",")[0].replace(/["']/g, "").trim() || "Arial";
              const measure = document.createElement("canvas").getContext("2d"); let tw = n(el.getAttribute("textLength"), 0);
              if (!tw && measure) { measure.font = (st["font-weight"] || "400") + " " + fs + "px " + face; tw = Math.max(fs, ...content.split("\n").map(line => measure.measureText(line).width)); }
              if (!tw) tw = Math.max(fs, content.length * fs * .55);
              const b = rect(fit, px, py - fs * .88, Math.max(fs, tw) * Math.abs(tr.sx), fs * 1.35 * lines);
              slide.addText(content, { x: b.x, y: b.y, w: b.w, h: b.h, fontFace: face, fontSize: Math.max(1, fs * fit.scale * .75), color: hex(st.fill, "#0B2A5B"), bold: n(st["font-weight"], 400) >= 600 || st["font-weight"] === "bold", italic: st["font-style"] === "italic", align: st["text-anchor"] === "middle" ? "center" : st["text-anchor"] === "end" ? "right" : "left", valign: "mid", margin: 0, breakLine: false, fit: "shrink" });
              return;
            }
            if (tag === "image") {
              const data = await imageData(hrefOf(el)); if (!data) return;
              const x = n(el.getAttribute("x"), 0) * tr.sx + tr.tx, y = n(el.getAttribute("y"), 0) * tr.sy + tr.ty;
              const w = n(el.getAttribute("width"), 0) * Math.abs(tr.sx), h = n(el.getAttribute("height"), 0) * Math.abs(tr.sy), b = rect(fit, x, y, w, h);
              slide.addImage({ data, x: b.x, y: b.y, w: b.w, h: b.h }); return;
            }
            if (["rect","circle","ellipse","line","polygon"].includes(tag)) {
              let x, y, w, h, shape = pres.ShapeType.rect || "rect";
              if (tag === "rect") { x = n(el.getAttribute("x"), 0); y = n(el.getAttribute("y"), 0); w = n(el.getAttribute("width"), 0); h = n(el.getAttribute("height"), 0); if (n(el.getAttribute("rx"), 0)) shape = pres.ShapeType.roundRect || "roundRect"; }
              else if (tag === "circle" || tag === "ellipse") { const cx = n(el.getAttribute("cx"), 0), cy = n(el.getAttribute("cy"), 0), rx = n(el.getAttribute(tag === "circle" ? "r" : "rx"), 0), ry = n(el.getAttribute(tag === "circle" ? "r" : "ry"), rx); x = cx - rx; y = cy - ry; w = rx * 2; h = ry * 2; shape = pres.ShapeType.ellipse || "ellipse"; }
              else if (tag === "line") { const p1 = xy(fit, n(el.getAttribute("x1"), 0) * tr.sx + tr.tx, n(el.getAttribute("y1"), 0) * tr.sy + tr.ty), p2 = xy(fit, n(el.getAttribute("x2"), 0) * tr.sx + tr.tx, n(el.getAttribute("y2"), 0) * tr.sy + tr.ty); slide.addShape(pres.ShapeType.line || "line", { x: p1.x, y: p1.y, w: p2.x - p1.x, h: p2.y - p1.y, line: { color: strokeColor, width: linePt, transparency: stroke === "none" ? 100 : 0 } }); return; }
              else { const pts = (el.getAttribute("points") || "").trim().split(/[ ,]+/).map(Number), xs = [], ys = []; for (let i = 0; i < pts.length; i += 2) { xs.push(pts[i]); ys.push(pts[i + 1]); } x = Math.min(...xs); y = Math.min(...ys); w = Math.max(...xs) - x; h = Math.max(...ys) - y; const map = { triangle: "triangle", star: "star5", star4: "star4", hexagon: "hexagon", pentagon: "pentagon", diamond: "diamond", rhombus: "diamond", rightArrow: "rightArrow", leftArrow: "leftArrow", upArrow: "upArrow", downArrow: "downArrow" }; shape = pres.ShapeType[map[el.getAttribute("data-shape")] || "chevron"] || "chevron"; }
              x = x * tr.sx + tr.tx; y = y * tr.sy + tr.ty; w *= Math.abs(tr.sx); h *= Math.abs(tr.sy);
              const b = rect(fit, x, y, w, h), transparency = fill === "none" ? 100 : Math.max(0, Math.min(100, (1 - n(st.opacity, 1) * n(st["fill-opacity"], 1)) * 100));
              slide.addShape(shape, { x: b.x, y: b.y, w: b.w, h: b.h, fill: { color: fillColor, transparency }, line: { color: strokeColor, transparency: stroke === "none" ? 100 : 0, width: linePt } }); return;
            }
            if (tag === "g" || tag === "svg") { for (const child of Array.from(el.children || [])) await addNode(slide, page, fit, child, tr, st); return; }
            throw new Error("Unsupported SVG element: " + tag);
          }

          for (const page of pages) {
            const pw = Math.max(1, Number(page.width) || slideWpx), ph = Math.max(1, Number(page.height) || slideHpx);
            // PPTX has one presentation-wide size. Different-sized pages are centered and letterboxed without distortion.
            const k = Math.min(slideWpx / pw, slideHpx / ph), fit = { scale: k, ox: (slideWpx - pw * k) / 2, oy: (slideHpx - ph * k) / 2 };
            const slide = pres.addSlide(); slide.background = { color: "FFFFFF" };
            const parsed = new DOMParser().parseFromString(page.svg, "image/svg+xml"), root = parsed.documentElement;
            if (!root || root.nodeName.toLowerCase() !== "svg" || parsed.querySelector("parsererror")) { warn("A slide contained invalid SVG and could not be converted."); continue; }
            const bgRect = Array.from(root.children).find(el => el.tagName.toLowerCase() === "rect" && Math.abs(n(el.getAttribute("width"), 0) - pw) < 1 && Math.abs(n(el.getAttribute("height"), 0) - ph) < 1);
            const bgFill = bgRect ? bgRect.getAttribute("fill") : "#FFFFFF";
            if (bgFill && bgFill !== "none" && !/url\s*\(/i.test(bgFill)) slide.background = { color: hex(bgFill) };
            const hasBgLayers = /url\s*\(/i.test(bgFill || "") || Array.from(root.children).some(el => el.tagName.toLowerCase() === "rect" && el !== bgRect && Math.abs(n(el.getAttribute("width"), 0) - pw) < 1 && Math.abs(n(el.getAttribute("height"), 0) - ph) < 1);
            if (hasBgLayers) {
              try { const png = await rasterLayer(page, null, true); if (png) { const b = rect(fit, 0, 0, pw, ph); slide.addImage({ data: png, x: b.x, y: b.y, w: b.w, h: b.h }); } else warn("A gradient or pattern background could not be rendered; a solid background was used."); }
              catch (e) { warn("A gradient or pattern background could not be rendered; a solid background was used."); }
            }
            const items = Array.from(root.children).filter(el => el.classList && el.classList.contains("canvas-item"));
            for (const item of items) {
              if (complex(item)) {
                try { const png = await rasterLayer(page, item, false); if (png) { const b = rect(fit, 0, 0, pw, ph); slide.addImage({ data: png, x: b.x, y: b.y, w: b.w, h: b.h }); } else warn("Some complex vector artwork could not be rendered into the PowerPoint file."); }
                catch (e) { warn("Some complex vector artwork could not be rendered into the PowerPoint file."); }
                continue;
              }
              try { await addNode(slide, page, fit, item, null, {}); }
              catch (e) {
                try { const png = await rasterLayer(page, item, false); if (png) { const b = rect(fit, 0, 0, pw, ph); slide.addImage({ data: png, x: b.x, y: b.y, w: b.w, h: b.h }); } else warn("Some slide artwork could not be converted and may be missing."); }
                catch (rasterError) { warn("Some slide artwork could not be converted and may be missing."); }
              }
            }
          }
          // Wait for every async image conversion and slide object before writing the Office package.
          await pres.writeFile({ fileName: baseName() + ".pptx" });
          return { warnings: warnings, slides: pages.length };
        },
        docx: function (pages) {
          return Promise.all([loadLib("docx"), renderAll(pages, exportScale(pages))]).then(function (r) {
            const D = r[0], pngs = r[1];
            const sections = pages.map(function (p, i) {
              return {
                properties: { page: {
                  size: { width: Math.round(p.width * 15), height: Math.round(p.height * 15) },
                  margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0 }
                } },
                children: [new D.Paragraph({
                  spacing: { before: 0, after: 0, line: 240 },
                  children: [new D.ImageRun({ data: dataUrlToBytes(pngs[i]), transformation: { width: p.width, height: p.height } })]
                })]
              };
            });
            return D.Packer.toBlob(new D.Document({ title: baseName(), creator: "REAR Studio", sections: sections }));
          }).then(function (blob) { saveBlob(blob, baseName() + ".docx"); });
        }
      };

      const FORMAT_LABEL = { png: "PNG", pdf: "PDF", pptx: "PPTX", docx: "DOCX", svg: "SVG" };
      function chosenFormat() {
        const r = modal.querySelector('input[name="export-format"]:checked');
        return r ? r.value : "png";
      }
      function updateConfirmLabel() {
        confirmBtn.textContent = "Download " + FORMAT_LABEL[chosenFormat()];
      }
      modal.querySelectorAll('input[name="export-format"]').forEach(function (r) { r.addEventListener("change", updateConfirmLabel); });

      let exportPages = [];

      exportBtn.addEventListener("click", function () {
        select(null);
        exportPages = getPages();
        const hasItems = exportPages.some(pageHasItems);

        modal.hidden = false;
        updateConfirmLabel();
        const countEl = document.getElementById("export-page-count");
        if (countEl) countEl.textContent = exportPages.length === 1 ? "1 page" : exportPages.length + " pages (all are included)";

        if (!hasItems) {
          warningEl.textContent = "Your canvas is empty. Add text, a shape, or an icon before exporting.";
          warningEl.hidden = false;
          previewWrap.hidden = true;
          confirmBtn.disabled = true;
          return;
        }

        warningEl.hidden = true;
        previewWrap.hidden = true;
        confirmBtn.disabled = true;

        renderPagePng(exportPages[0], 1).then(function (dataUrl) {
          if (!dataUrl) {
            warningEl.textContent = "Could not generate a preview right now. Please try again.";
            warningEl.hidden = false;
            return;
          }
          previewImg.src = dataUrl;
          previewWrap.hidden = false;
          confirmBtn.disabled = false;
        });
      });

      confirmBtn.addEventListener("click", function () {
        if (!exportPages.length || confirmBtn.disabled) return;
        const fmt = chosenFormat();
        const label = confirmBtn.textContent;
        confirmBtn.disabled = true;
        confirmBtn.textContent = "Preparing " + FORMAT_LABEL[fmt] + "…";
        warningEl.hidden = true;
        BUILDERS[fmt](exportPages).then(function (result) {
          confirmBtn.disabled = false;
          closeModal();
          if (fmt === "pptx" && result && result.warnings && result.warnings.length) {
            const toast = document.createElement("div");
            toast.className = "rear-export-toast";
            toast.setAttribute("role", "status");
            toast.textContent = "PowerPoint exported. " + result.warnings.join(" ");
            document.body.appendChild(toast);
            setTimeout(function () { toast.classList.add("is-visible"); }, 20);
            setTimeout(function () { toast.classList.remove("is-visible"); setTimeout(function () { toast.remove(); }, 250); }, 9000);
          }
        }).catch(function (err) {
          confirmBtn.disabled = false;
          confirmBtn.textContent = label;
          warningEl.textContent = (err && err.message) || "Export failed. Please try again.";
          warningEl.hidden = false;
        });
      });

      cancelBtn.addEventListener("click", closeModal);
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    /* ---------- Editable table and chart elements ---------- */
    function rearSpot() {
      const W=currentSize.width,H=currentSize.height,m=Math.min(W,H),n=canvas.querySelectorAll('.canvas-item').length,off=((n%5)-2)*m*.035;
      return {x:W/2+off,y:H/2+off,m:m};
    }
    function addEditableTable(rows, cols, header) {
      const s=rearSpot(), cw=s.m*.22, rh=s.m*.105, x=s.x-cols*cw/2, y=s.y-rows*rh/2;
      const g=svgEl('g',{class:'canvas-item','data-shape':'editable-table','data-table-rows':rows,'data-table-cols':cols,'data-border-mode':'all','data-cell-fill':'#ffffff','data-border-color':'#1d5fd6'});
      for(let r=0;r<rows;r++) for(let c=0;c<cols;c++) {
        const rect=svgEl('rect',{x:x+c*cw,y:y+r*rh,width:cw,height:rh,fill:header&&r===0?'#e8f1ff':'#ffffff',stroke:'#1d5fd6','stroke-width':Math.max(2,s.m*.002)});
        rect.dataset.cellFill=header&&r===0?'#e8f1ff':'#ffffff'; g.appendChild(rect);
        const t=svgEl('text',{x:x+c*cw+cw/2,y:y+r*rh+rh*.62,'text-anchor':'middle','font-size':Math.max(16,s.m*.025),fill:'#0b2a5b',class:'rear-table-cell-text'});
        t.textContent=header&&r===0?('Header '+(c+1)):'Text'; t.dataset.cellRow=r; t.dataset.cellCol=c; g.appendChild(t);
      }
      canvas.insertBefore(g,selectionBox); select(g); return g;
    }
    function chartMarkup(type, title, labels, values, colors) {
      const s=rearSpot(), w=s.m*.9,h=s.m*.62,x=s.x-w/2,y=s.y-h/2, max=Math.max(1,...values.map(Number));
      const g=svgEl('g',{class:'canvas-item','data-shape':'editable-chart','data-chart-type':type,'data-chart-title':title,'data-chart-labels':JSON.stringify(labels),'data-chart-values':JSON.stringify(values),'data-chart-colors':JSON.stringify(colors)});
      g.appendChild(svgEl('rect',{x:x,y:y,width:w,height:h,rx:12,fill:'#ffffff',stroke:'#d3def2','stroke-width':Math.max(2,s.m*.003)}));
      const titleNode=svgEl('text',{x:x+w/2,y:y+h*.14,'text-anchor':'middle',class:'rear-chart-title','font-size':Math.max(18,s.m*.034)}); titleNode.textContent=title; g.appendChild(titleNode);
      if(type==='pie'||type==='donut') {
        const total=values.reduce((a,v)=>a+Math.max(0,+v||0),0)||1; let angle=-Math.PI/2; const cx=x+w*.5,cy=y+h*.57,r=Math.min(w,h)*.29;
        values.forEach((v,i)=>{const next=angle+Math.max(0,+v||0)/total*Math.PI*2;const large=next-angle>Math.PI?1:0;const p1=[cx+r*Math.cos(angle),cy+r*Math.sin(angle)],p2=[cx+r*Math.cos(next),cy+r*Math.sin(next)];const d=type==='donut'?`M ${p1[0]} ${p1[1]} A ${r} ${r} 0 ${large} 1 ${p2[0]} ${p2[1]}`:`M ${cx} ${cy} L ${p1[0]} ${p1[1]} A ${r} ${r} 0 ${large} 1 ${p2[0]} ${p2[1]} Z`;g.appendChild(svgEl('path',{d,fill:type==='donut'?'none':colors[i%colors.length],stroke:colors[i%colors.length],'stroke-width':type==='donut'?Math.max(12,r*.42):1}));angle=next;});
      } else {
        const left=x+w*.1,base=y+h*.79,plotW=w*.8,plotH=h*.52;
        g.appendChild(svgEl('path',{d:`M ${left} ${base-plotH} V ${base} H ${left+plotW}`,fill:'none',stroke:'#64748b','stroke-width':2}));
        const pts=[]; values.forEach((v,i)=>{const px=left+(i+.5)*plotW/values.length, py=base-(Math.max(0,+v||0)/max)*plotH;pts.push([px,py]);if(type==='bar')g.appendChild(svgEl('rect',{x:px-plotW/values.length*.28,y:py,width:plotW/values.length*.56,height:base-py,rx:4,fill:colors[i%colors.length]}));else g.appendChild(svgEl('circle',{cx:px,cy:py,r:Math.max(4,s.m*.012),fill:colors[i%colors.length]}));});
        if(type==='line'&&pts.length>1)g.appendChild(svgEl('polyline',{points:pts.map(p=>p.join(',')).join(' '),fill:'none',stroke:colors[0],'stroke-width':Math.max(3,s.m*.008),'stroke-linecap':'round','stroke-linejoin':'round'}));
        labels.forEach((lab,i)=>{const tx=svgEl('text',{x:left+(i+.5)*plotW/labels.length,y:base+Math.max(18,s.m*.026),'text-anchor':'middle','font-size':Math.max(12,s.m*.018),fill:'#334155'});tx.textContent=String(lab);g.appendChild(tx);});
      }
      return g;
    }
    function addEditableChart(type) {
      const g=chartMarkup(type,'Chart Title',['A','B','C'],[30,55,40],['#1d5fd6','#38bdf8','#f97316']);
      canvas.insertBefore(g,selectionBox); select(g); return g;
    }
    function refreshRearEditor() {
      const box=document.getElementById('rear-element-editor'); if(!box)return;
      const node=selection.length===1?selection[0]:null, isTable=node&&node.dataset.shape==='editable-table', isChart=node&&node.dataset.shape==='editable-chart';
      box.hidden=!(isTable||isChart); if(!isTable&&!isChart)return;
      box.innerHTML=''; const heading=document.createElement('h3');heading.textContent=isTable?'Table Controls':'Chart Data Editor';box.appendChild(heading);
      const action=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);box.appendChild(b);};
      function field(label,value,fn){const l=document.createElement('label');l.textContent=label;const i=document.createElement('input');i.value=value;i.addEventListener('change',()=>fn(i.value));l.appendChild(i);box.appendChild(l);}
      function colorControl(label,value,fn){const l=document.createElement('label');l.textContent=label;const i=document.createElement('input');i.type='color';i.value=value;i.addEventListener('input',()=>fn(i.value));l.appendChild(i);box.appendChild(l);}
      if(isTable){
        action('Add Row',()=>{const r=+node.dataset.tableRows,c=+node.dataset.tableCols;rebuildTable(node,r+1,c);});
        action('Remove Row',()=>{const r=+node.dataset.tableRows,c=+node.dataset.tableCols;if(r>1)rebuildTable(node,r-1,c);});
        action('Add Column',()=>{const r=+node.dataset.tableRows,c=+node.dataset.tableCols;rebuildTable(node,r,c+1);});
        action('Remove Column',()=>{const r=+node.dataset.tableRows,c=+node.dataset.tableCols;if(c>1)rebuildTable(node,r,c-1);});
        const mode=document.createElement('select');['all','horizontal','none'].forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v==='all'?'All borders':v==='horizontal'?'Horizontal only':'No borders';mode.appendChild(o);});mode.value=node.dataset.borderMode||'all';mode.addEventListener('change',()=>{node.dataset.borderMode=mode.value;node.querySelectorAll('rect').forEach((r,i)=>{r.setAttribute('stroke',mode.value==='none'?'none':node.dataset.borderColor);r.setAttribute('stroke-width',mode.value==='horizontal'?(i%(+node.dataset.tableCols)===0?2:0):2);});});box.appendChild(mode);
        colorControl('Cell fill',node.dataset.cellFill||'#ffffff',v=>{node.dataset.cellFill=v;node.querySelectorAll('rect').forEach(r=>{if(!r.dataset.cellFill||r.dataset.cellFill==='#ffffff')r.setAttribute('fill',v);});});
        colorControl('Border color',node.dataset.borderColor||'#1d5fd6',v=>{node.dataset.borderColor=v;node.querySelectorAll('rect').forEach(r=>r.setAttribute('stroke',v));});
      } else {
        const title=field('Chart title',node.dataset.chartTitle||'Chart Title',v=>{node.dataset.chartTitle=v;redrawChart(node);});
        const labels=JSON.parse(node.dataset.chartLabels||'[]'),values=JSON.parse(node.dataset.chartValues||'[]');
        field('Category labels (comma separated)',labels.join(', '),v=>{node.dataset.chartLabels=JSON.stringify(v.split(',').map(x=>x.trim()));redrawChart(node);});
        field('Data values (comma separated)',values.join(', '),v=>{const a=v.split(',').map(x=>Math.max(0,Number(x)||0));node.dataset.chartValues=JSON.stringify(a);const l=JSON.parse(node.dataset.chartLabels||'[]');while(l.length<a.length)l.push('Item '+(l.length+1));node.dataset.chartLabels=JSON.stringify(l.slice(0,a.length));redrawChart(node);});
        const chartColors=JSON.parse(node.dataset.chartColors||'["#1d5fd6"]');
        chartColors.forEach((color,index)=>colorControl('Series '+(index+1)+' color',color,v=>{const c=JSON.parse(node.dataset.chartColors||'[]');c[index]=v;node.dataset.chartColors=JSON.stringify(c);redrawChart(node);}));
        action('Add data point',()=>{const a=JSON.parse(node.dataset.chartValues||'[]');a.push(25);node.dataset.chartValues=JSON.stringify(a);const l=JSON.parse(node.dataset.chartLabels||'[]');l.push('Item '+a.length);node.dataset.chartLabels=JSON.stringify(l);redrawChart(node);});
        action('Remove data point',()=>{const a=JSON.parse(node.dataset.chartValues||'[]');if(a.length>1){a.pop();node.dataset.chartValues=JSON.stringify(a);const l=JSON.parse(node.dataset.chartLabels||'[]');l.pop();node.dataset.chartLabels=JSON.stringify(l);redrawChart(node);}});
      }
      function field(label,value,fn){const l=document.createElement('label');l.textContent=label;const i=document.createElement('input');i.value=value;i.addEventListener('change',()=>fn(i.value));l.appendChild(i);box.appendChild(l);}
      function colorControl(label,value,fn){const l=document.createElement('label');l.textContent=label;const i=document.createElement('input');i.type='color';i.value=value;i.addEventListener('input',()=>fn(i.value));l.appendChild(i);box.appendChild(l);}
    }
    function rebuildTable(node,rows,cols){const old=node;const cells=Array.from(old.querySelectorAll('text.rear-table-cell-text')).map(t=>t.textContent);const b=old.getBBox();const x=b.x,y=b.y,w=b.width/Math.max(1,+old.dataset.tableCols),h=b.height/Math.max(1,+old.dataset.tableRows);const g=svgEl('g',{class:'canvas-item','data-shape':'editable-table','data-table-rows':rows,'data-table-cols':cols,'data-border-mode':old.dataset.borderMode||'all','data-cell-fill':old.dataset.cellFill||'#ffffff','data-border-color':old.dataset.borderColor||'#1d5fd6'});for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const rect=svgEl('rect',{x:x+c*w,y:y+r*h,width:w,height:h,fill:g.dataset.cellFill,stroke:g.dataset.borderColor,'stroke-width':2});g.appendChild(rect);const t=svgEl('text',{x:x+c*w+w/2,y:y+r*h+h*.62,'text-anchor':'middle','font-size':Math.max(16,h*.28),fill:'#0b2a5b',class:'rear-table-cell-text'});t.textContent=cells[r*(+old.dataset.tableCols)+c]||'Text';t.dataset.cellRow=r;t.dataset.cellCol=c;g.appendChild(t);}const st=getState(old);canvas.insertBefore(g,old);old.remove();applyTransform(g,st);select(g);refreshRearEditor();}
    function redrawChart(node){const type=node.dataset.chartType,title=node.dataset.chartTitle||'Chart',labels=JSON.parse(node.dataset.chartLabels||'[]'),values=JSON.parse(node.dataset.chartValues||'[]'),colors=JSON.parse(node.dataset.chartColors||'["#1d5fd6"]'),st=getState(node),oldBox=node.getBBox();const replacement=chartMarkup(type,title,labels,values,colors);replacement.dataset.chartType=type;replacement.dataset.chartTitle=title;replacement.dataset.chartLabels=JSON.stringify(labels);replacement.dataset.chartValues=JSON.stringify(values);replacement.dataset.chartColors=JSON.stringify(colors);const newBox=replacement.getBBox();st.tx+=oldBox.x+oldBox.width/2-(newBox.x+newBox.width/2);st.ty+=oldBox.y+oldBox.height/2-(newBox.y+newBox.height/2);canvas.insertBefore(replacement,node);node.remove();applyTransform(replacement,st);select(replacement);}
    (function mountRearEditors(){
      const drawer=document.querySelector('[data-drawer-view="elements"]');if(!drawer)return;
      const editor=document.createElement('section');editor.id='rear-element-editor';editor.className='rear-element-editor';editor.hidden=true;drawer.appendChild(editor);
      document.addEventListener('rear-selection',refreshRearEditor);
      // Direct cell editing is available with a double-click and is persisted in the SVG slide state.
      canvas.addEventListener('dblclick',function(e){const t=e.target.closest&&e.target.closest('.rear-table-cell-text');if(!t)return;const v=prompt('Edit cell text',t.textContent);if(v!==null)t.textContent=v;});
    })();

    buildPresetButtons();
    setupLayers();
    initBackgroundControls();
    initPatternControls();
    initEditor();
    initExport();

    const params = new URLSearchParams(window.location.search);
    const template = ALL_TEMPLATES.find(function (t) { return t.id === params.get("template"); });
    const startPreset = (template && findPreset(template.size)) ||
      findPreset(params.get("size")) || findPreset(DEFAULT_PRESET_ID);

    applySize(startPreset.width, startPreset.height, startPreset.name, startPreset.id);

    if (template) {
      loadTemplate(template);
    } else if (params.get("plain") === "1" || params.get("size")) {
      clearCanvasItems();
      background.mode = "solid";
      background.color = "#ffffff";
      colorInput.value = "#ffffff";
      applyBackground();
      pattern.type = "none";
      renderPattern();
    }

    if (params.get("size") === "custom") {
      widthInput.focus();
    }

    initEditorChrome();
    initTopbarScroll();

  /* ---------- Top bar tab strip: ‹ › scroll arrows when the tabs overflow ---------- */
  function initTopbarScroll() {
      const strip = document.getElementById("topbar-tabs");
      const leftBtn = document.getElementById("tabs-scroll-left");
      const rightBtn = document.getElementById("tabs-scroll-right");
      if (!strip || !leftBtn || !rightBtn) return;

      const STEP = 160;
      let queued = false;

      function update() {
        queued = false;
        const max = strip.scrollWidth - strip.clientWidth;
        const overflowing = max > 1;
        leftBtn.hidden = !overflowing;
        rightBtn.hidden = !overflowing;
        leftBtn.disabled = strip.scrollLeft <= 1;
        rightBtn.disabled = strip.scrollLeft >= max - 1;
      }
      function queueUpdate() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
      }

      leftBtn.addEventListener("click", function () {
        strip.scrollBy({ left: -STEP, behavior: "smooth" });
      });
      rightBtn.addEventListener("click", function () {
        strip.scrollBy({ left: STEP, behavior: "smooth" });
      });

      strip.addEventListener("scroll", queueUpdate, { passive: true });
      window.addEventListener("resize", queueUpdate);
      if (typeof ResizeObserver === "function") {
        const ro = new ResizeObserver(queueUpdate);
        ro.observe(strip);
        if (strip.parentElement) ro.observe(strip.parentElement);
      }
      update();
  }

  function initEditorChrome() {
      const shell = document.querySelector(".editor-shell");
      const railButtons = document.querySelectorAll(".top-tab");
      const drawerViews = document.querySelectorAll(".drawer-view");
      const collapseBtn = document.getElementById("drawer-collapse-btn");

      let lastNonToolsView = "elements";
      const toolsDock = document.getElementById("tools-dock");

      function showDrawerView(name) {
        if (shell && shell.classList.contains("is-collapsed")) {
          shell.classList.remove("is-collapsed");
          if (collapseBtn) collapseBtn.innerHTML = "\u2039";
        }
        railButtons.forEach(function (btn) {
          btn.classList.toggle("is-active", btn.dataset.rail === name);
        });
        drawerViews.forEach(function (view) {
          view.classList.toggle("is-active", view.dataset.drawerView === name);
        });

        // Tools is a floating dock next to the rail, not a wide drawer
        const docked = name === "tools";
        if (!docked) lastNonToolsView = name;
        if (shell) {
          shell.classList.toggle("tools-docked", docked);
          if (docked) {
            shell.classList.add("is-collapsed");
            if (collapseBtn) collapseBtn.innerHTML = "\u203A";
          }
        }
        if (toolsDock) toolsDock.hidden = !docked;
        window.dispatchEvent(new CustomEvent("rear-rail-change", { detail: { view: name } }));
      }

      railButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          showDrawerView(btn.dataset.rail);
        });
      });

      if (collapseBtn && shell) {
        collapseBtn.addEventListener("click", function () {
          const collapsed = shell.classList.toggle("is-collapsed");
          collapseBtn.innerHTML = collapsed ? "›" : "‹";
        });
      }

      /* ---------- Resize dropdown (top bar): presets, custom size, orientation ---------- */
      (function initResizeMenu() {
        const btn = document.getElementById("menu-resize-btn");
        const menu = document.getElementById("resize-menu");
        if (!btn || !menu) return;
        function setOpen(open) {
          menu.hidden = !open;
          btn.setAttribute("aria-expanded", String(open));
          btn.classList.toggle("is-active", open);
        }
        btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(menu.hidden); });
        document.addEventListener("click", function (e) {
          if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
        });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && !menu.hidden) { setOpen(false); btn.focus(); }
        });
        menu.addEventListener("click", function (e) {
          if (e.target.closest("#preset-buttons button")) setOpen(false);
        });
        menu.addEventListener("submit", function () {
          setTimeout(function () {
            const err = document.getElementById("custom-error");
            if (err && err.hidden) setOpen(false);
          }, 0);
        });
        if (new URLSearchParams(location.search).get("size") === "custom") {
          setOpen(true);
          const w = document.getElementById("custom-width");
          if (w) w.focus();
        }
      })();

      /* =======================================================
         ELEMENTS DRAWER  (search + 12 sticker categories + item lists)
         Paste this block in place of the old "Element categories ..." block
         (the CAT_ITEMS / elCatGrid code) inside initEditorChrome().
         It uses your existing: svgEl, el, canvas, selectionBox, select,
         currentSize, addShape, SHAPES, shapeNode, starShape, regular.
         ======================================================= */
      (function initElementsDrawer() {
        const grid = document.getElementById("element-category-grid");
        const searchInput = document.getElementById("drawer-el-search");
        const homeBox = document.getElementById("el-home");
        const detailBox = document.getElementById("el-detail");
        const resultsBox = document.getElementById("el-results");
        const emptyMsg = document.getElementById("el-empty");
        const itemGrid = document.getElementById("el-item-grid");
        const resultsGrid = document.getElementById("el-results-grid");
        const detailTitle = document.getElementById("el-detail-title");
        const backBtn = document.getElementById("el-back");
        if (!grid || !searchInput || !homeBox || !detailBox) return;

        /* ---------- tiny geometry helpers (unit space: about -1 .. 1) ---------- */
        const PI = Math.PI;
        const WHITE = "#ffffff", NAVY = "#0b2a5b", PALE = "#dbe8ff", SOFT = "#7aa7f0", SKY = "#bfdcff";

        function arcPts(x, y, rad, a0, a1, n) {
          const out = [];
          for (let i = 0; i <= n; i++) {
            const a = a0 + (a1 - a0) * i / n;
            out.push([x + rad * Math.cos(a), y + rad * Math.sin(a)]);
          }
          return out;
        }
        function arcBand(x, y, r0, r1, a0, a1, n) {
          return arcPts(x, y, r1, a0, a1, n || 20).concat(arcPts(x, y, r0, a1, a0, n || 20));
        }
        function circPts(x, y, rad) { return arcPts(x, y, rad, 0, PI * 2, 48); }
        function boxPts(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
        function rrPts(x, y, w, h, rad) {
          const corners = [[x + w - rad, y + rad, -PI / 2], [x + w - rad, y + h - rad, 0],
                           [x + rad, y + h - rad, PI / 2], [x + rad, y + rad, PI]];
          let out = [];
          corners.forEach(function (c) { out = out.concat(arcPts(c[0], c[1], rad, c[2], c[2] + PI / 2, 5)); });
          return out;
        }
        function rotBox(x, y, w, h, a) {
          const c = Math.cos(a), s = Math.sin(a);
          return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(function (p) {
            return [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c];
          });
        }
        function sc(list, k, dx, dy) {
          return list.map(function (p) { return [p[0] * k + (dx || 0), p[1] * k + (dy || 0)]; });
        }
        function sparklePts(x, y, s) {
          return sc([[0, -1], [0.24, -0.24], [1, 0], [0.24, 0.24], [0, 1], [-0.24, 0.24], [-1, 0], [-0.24, -0.24]], s, x, y);
        }

        /* Builds one drawing context: every coordinate you give it is in unit space and is
           converted to real canvas coordinates around (cx, cy) with half-size r. */
        function U(cx, cy, r) {
          const n = function (v) { return Math.round(v * 1000) / 1000; };
          const X = function (x) { return n(cx + x * r); };
          const Y = function (y) { return n(cy + y * r); };
          const S = function (v) { return n(v * r); };
          const pts = function (list) { return list.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" "); };
          const dd = function (lists) {
            return lists.map(function (l) {
              return "M" + l.map(function (p) { return X(p[0]) + " " + Y(p[1]); }).join("L") + "Z";
            }).join("");
          };
          return {
            g: function (kids, a) {
              const g = svgEl("g", a || {});
              kids.forEach(function (k) { g.appendChild(k); });
              return g;
            },
            rect: function (x, y, w, h, rx, a) {
              return svgEl("rect", Object.assign({ x: X(x), y: Y(y), width: S(w), height: S(h), rx: S(rx || 0) }, a || {}));
            },
            circle: function (x, y, rad, a) {
              return svgEl("circle", Object.assign({ cx: X(x), cy: Y(y), r: S(rad) }, a || {}));
            },
            ellipse: function (x, y, rx, ry, a) {
              return svgEl("ellipse", Object.assign({ cx: X(x), cy: Y(y), rx: S(rx), ry: S(ry) }, a || {}));
            },
            poly: function (list, a) {
              return svgEl("polygon", Object.assign({ points: pts(list) }, a || {}));
            },
            path: function (lists, a) {   // several outlines in one shape; overlaps become holes
              return svgEl("path", Object.assign({ d: dd(lists), "fill-rule": "evenodd" }, a || {}));
            },
            seg: function (x1, y1, x2, y2, w, a) {   // a straight line drawn as a filled shape (so it recolors)
              const dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
              const nx = -dy / len * w / 2, ny = dx / len * w / 2;
              return svgEl("polygon", Object.assign({
                points: pts([[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]])
              }, a || {}));
            },
            text: function (str, x, y, size, a) {
              const t = svgEl("text", Object.assign({
                x: X(x), y: Y(y), "font-size": S(size), "font-weight": 700,
                "text-anchor": "middle", "font-family": "system-ui, -apple-system, sans-serif"
              }, a || {}));
              t.textContent = str;
              return t;
            }
          };
        }
        function B(fn) { return function (cx, cy, r) { return fn(U(cx, cy, r)); }; }
        function shade(u, list, color, op) { return u.poly(list, { fill: color, "fill-opacity": op }); }

        /* ---------- table / sheet builder ---------- */
        function tableBuild(cols, rows, o) {
          o = o || {};
          return B(function (u) {
            const W = 2, H = o.h || 1.5, t = 0.045, x0 = -1, y0 = -H / 2;
            const cw = (W - (cols + 1) * t) / cols, ch = (H - (rows + 1) * t) / rows;
            const kids = [];
            if (o.header) kids.push(u.rect(x0 + t, y0 + t, W - 2 * t, ch, 0, { fill: PALE }));
            if (o.headerCol) kids.push(u.rect(x0 + t, y0 + t, cw, H - 2 * t, 0, { fill: PALE }));
            if (o.stripe) {
              for (let j = 1; j < rows; j += 2) {
                kids.push(u.rect(x0 + t, y0 + t + j * (ch + t), W - 2 * t, ch, 0, { fill: "#eef4ff" }));
              }
            }
            const lists = [boxPts(x0, y0, W, H)];
            for (let j = 0; j < rows; j++) {
              for (let i = 0; i < cols; i++) lists.push(boxPts(x0 + t + i * (cw + t), y0 + t + j * (ch + t), cw, ch));
            }
            kids.push(u.path(lists));
            return u.g(kids);
          });
        }

        /* ---------- ITEM LISTS ---------- */
        function shapeItems(group) {
          return Object.keys(SHAPES).filter(function (k) { return SHAPES[k].group === group; }).map(function (k) {
            return { label: SHAPES[k].label, kw: k, shapeKey: k };
          });
        }

        const SHAPES_EXTRA = [
          { label: "Line", kw: "stroke divider", build: B(function (u) { return u.rect(-1, -0.05, 2, 0.1, 0.05); }) },
          { label: "Thick line", kw: "stroke divider bar", build: B(function (u) { return u.rect(-1, -0.12, 2, 0.24, 0.12); }) },
          { label: "Dashed line", kw: "stroke divider", build: B(function (u) {
              const k = []; for (let i = 0; i < 5; i++) k.push(u.rect(-1 + i * 0.43, -0.06, 0.28, 0.12, 0.04));
              return u.g(k);
          }) },
          { label: "Dotted line", kw: "stroke divider", build: B(function (u) {
              const k = []; for (let i = 0; i < 7; i++) k.push(u.circle(-0.88 + i * 0.293, 0, 0.07));
              return u.g(k);
          }) },
          { label: "Arrow line", kw: "pointer", build: B(function (u) {
              return u.g([u.rect(-1, -0.06, 1.5, 0.12, 0.05), u.poly([[0.4, -0.38], [1, 0], [0.4, 0.38]])]);
          }) },
          { label: "Ring", kw: "circle outline donut", build: B(function (u) { return u.path([circPts(0, 0, 1), circPts(0, 0, 0.78)]); }) }
        ];

        const GRAPHICS_EXTRA = [
          { label: "Warning triangle", kw: "alert caution", build: B(function(u){ return u.g([u.poly([[0,-1],[0.95,0.8],[-0.95,0.8]]),u.rect(-0.07,-0.35,0.14,0.72,0.07,{fill:WHITE}),u.circle(0,0.58,0.09,{fill:WHITE})]); }) },
          { label: "Info circle", kw: "information help", build: B(function(u){ return u.g([u.circle(0,0,0.95),u.circle(0,-0.48,0.1,{fill:WHITE}),u.rect(-0.09,-0.2,0.18,0.95,0.08,{fill:WHITE})]); }) },
          { label: "Lightning bolt", kw: "energy electric", build: B(function(u){ return u.poly([[0.12,-1],[-0.65,0.1],[-0.12,0.1],[-0.28,1],[0.7,-0.25],[0.15,-0.25]]); }) },
          { label: "Flame", kw: "fire hot", build: B(function(u){ return u.path([[[0,1],[-0.72,0.35],[-0.58,-0.35],[-0.18,-0.05],[-0.05,-1],[0.55,-0.35],[0.78,0.25]],[[0,0.65],[-0.25,0.25],[0.12,-0.05],[0.35,0.35]]]); }) },
          { label: "Raindrop", kw: "water weather", build: B(function(u){ return u.path([[[0,-1],[0.72,0.05],[0.62,0.65],[0,1],[-0.62,0.65],[-0.72,0.05]]]); }) },
          { label: "Trophy", kw: "award winner cup", build: B(function(u){ return u.g([u.rect(-0.45,-0.8,0.9,0.95,0.12),u.rect(-0.12,0.15,0.24,0.48),u.rect(-0.55,0.62,1.1,0.18,0.08),u.path([[[ -0.45,-0.55],[-0.95,-0.55],[-0.85,0.05],[-0.35,0.25]]]),u.path([[[0.45,-0.55],[0.95,-0.55],[0.85,0.05],[0.35,0.25]]])]); }) },
          { label: "Crown", kw: "king queen royal", build: B(function(u){ return u.poly([[-1,-0.55],[-0.55,-0.05],[0,-0.7],[0.55,-0.05],[1,-0.55],[0.78,0.75],[-0.78,0.75]]); }) },
          { label: "Target", kw: "bullseye goal", build: B(function(u){ return u.g([u.circle(0,0,0.95),u.circle(0,0,0.62,{fill:WHITE}),u.circle(0,0,0.3),u.circle(0,0,0.11,{fill:WHITE})]); }) },
          { label: "Rocket", kw: "space launch", build: B(function(u){ return u.g([u.ellipse(0,-0.12,0.42,0.72),u.poly([[-0.35,0.25],[-0.85,0.85],[-0.2,0.62]]),u.poly([[0.35,0.25],[0.85,0.85],[0.2,0.62]]),u.circle(0,-0.25,0.16,{fill:WHITE}),u.poly([[-0.2,0.55],[0,1],[0.2,0.55]])]); }) },
          { label: "Lightbulb", kw: "idea innovation", build: B(function(u){ return u.g([u.circle(0,-0.2,0.68),u.rect(-0.28,0.4,0.56,0.22,0.08),u.rect(-0.22,0.68,0.44,0.13,0.05)]); }) },
          { label: "Music note", kw: "audio song", build: B(function(u){ return u.g([u.rect(0.38,-0.9,0.18,1.45,0.06),u.poly([[-0.5,-0.72],[0.55,-0.95],[0.55,-0.65],[-0.5,-0.42]]),u.ellipse(-0.55,0.55,0.36,0.24),u.ellipse(0.25,0.35,0.36,0.24)]); }) },
          { label: "Bookmark", kw: "save ribbon", build: B(function(u){ return u.poly([[-0.65,-1],[0.65,-1],[0.65,1],[0,0.55],[-0.65,1]]); }) },
          { label: "Shield", kw: "security protection", build: B(function(u){ return u.poly([[0,-1],[0.85,-0.65],[0.72,0.35],[0,1],[-0.72,0.35],[-0.85,-0.65]]); }) },
          { label: "Lock", kw: "secure privacy", build: B(function(u){ return u.g([u.rect(-0.65,-0.05,1.3,0.9,0.16),u.path([[[ -0.4,-0.05],[-0.4,-0.48],[0,-0.85],[0.4,-0.48],[0.4,-0.05]]],{fill:"none",stroke:"currentColor","stroke-width":0.16}),u.circle(0,0.35,0.12,{fill:WHITE})]); }) },
          { label: "Magnifier", kw: "search zoom", build: B(function(u){ return u.g([u.circle(-0.15,-0.15,0.62,{fill:"none",stroke:"currentColor","stroke-width":0.18}),u.seg(0.32,0.32,0.92,0.92,0.18)]); }) },
          { label: "Shopping bag", kw: "store shop", build: B(function(u){ return u.g([u.rect(-0.72,-0.25,1.44,1.1,0.12),u.path([[[ -0.38,-0.25],[-0.38,-0.65],[0,-0.9],[0.38,-0.65],[0.38,-0.25]]],{fill:"none",stroke:"currentColor","stroke-width":0.15})]); }) },
          { label: "X / Close", kw: "cancel remove cross", build: B(function(u){ return u.poly([[-0.72,-1],[0,-0.28],[0.72,-1],[1,-0.72],[0.28,0],[1,0.72],[0.72,1],[0,0.28],[-0.72,1],[-1,0.72],[-0.28,0],[-1,-0.72]]); }) },
          { label: "Key", kw: "unlock access", build: B(function(u){ return u.g([u.circle(-0.48,0,0.42,{fill:"none",stroke:"currentColor","stroke-width":0.18}),u.seg(-0.05,0,0.9,0,0.18),u.seg(0.55,0,0.55,0.38,0.16),u.seg(0.82,0,0.82,0.25,0.16)]); }) },
          { label: "Bell", kw: "notification alert", build: B(function(u){ return u.g([u.path([[[-0.65,0.48],[-0.48,0.2],[-0.4,-0.38],[0,-0.8],[0.4,-0.38],[0.48,0.2],[0.65,0.48]]]),u.circle(0,0.78,0.16)]); }) },
          { label: "Heartbeat", kw: "pulse health monitor", build: B(function(u){ return u.poly([[-1,0.05],[-0.48,0.05],[-0.22,-0.5],[0.08,0.58],[0.38,-0.12],[0.55,0.05],[1,0.05],[1,0.22],[0.45,0.22],[0.05,0.95],[-0.23,-0.05],[-0.58,0.22],[-1,0.22]]); }) },
          { label: "Sun", kw: "weather summer", build: B(function (u) {
              const k = [u.circle(0, 0, 0.45)];
              for (let i = 0; i < 8; i++) {
                const a = PI * i / 4, c = Math.cos(a), s = Math.sin(a);
                k.push(u.seg(c * 0.65, s * 0.65, c * 0.95, s * 0.95, 0.13));
              }
              return u.g(k);
          }) },
          { label: "Cloud", kw: "weather sky", build: B(function (u) {
              return u.g([u.circle(-0.42, 0.1, 0.38), u.circle(0.05, -0.15, 0.5), u.circle(0.52, 0.12, 0.36),
                          u.rect(-0.8, 0.1, 1.6, 0.4, 0.2)]);
          }) },
          { label: "Flower", kw: "plant spring", build: B(function (u) {
              const k = [];
              for (let i = 0; i < 6; i++) { const a = PI * i / 3; k.push(u.circle(Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.33)); }
              k.push(u.circle(0, 0, 0.26, { fill: "#facc15" }));
              return u.g(k);
          }) },
          { label: "Sparkle", kw: "star shine magic", build: B(function (u) { return u.poly(sparklePts(0, 0, 1)); }) },
          { label: "Location pin", kw: "map place marker", build: B(function (u) {
              return u.g([u.circle(0, -0.3, 0.6), u.poly([[-0.5, 0.08], [0.5, 0.08], [0, 1]]), u.circle(0, -0.3, 0.22, { fill: WHITE })]);
          }) },
          { label: "Award badge", kw: "seal medal prize", build: B(function (u) {
              return u.g([u.poly(starShape(16, 0.86)), u.circle(0, 0, 0.58, { fill: WHITE, "fill-opacity": 0.35 }),
                          u.poly(sc(starShape(5, 0.45), 0.36), { fill: WHITE })]);
          }) }
        ];

        const PHOTO_ITEMS = [
          { label: "Upload photo", kw: "image picture file add", onAdd: function () {
              const input = document.getElementById("upload-image-input");
              if (input) input.click();
            }, build: B(function (u) {
              return u.g([u.poly([[0, -0.95], [0.72, -0.15], [0.27, -0.15], [0.27, 0.4], [-0.27, 0.4], [-0.27, -0.15], [-0.72, -0.15]]),
                          u.rect(-0.9, 0.58, 1.8, 0.28, 0.1)]);
          }) },
          { label: "Landscape photo", kw: "image picture placeholder mountain", build: B(function (u) {
              return u.g([u.rect(-1, -0.7, 2, 1.4, 0.06, { fill: SKY }), u.circle(0.5, -0.28, 0.2, { fill: "#ffe08a" }),
                          u.poly([[-1, 0.7], [-0.4, -0.15], [0.25, 0.7]], { fill: SOFT }),
                          u.poly([[-0.25, 0.7], [0.4, 0.0], [1, 0.7]], { fill: "#1d5fd6" })]);
          }) },
          { label: "Portrait photo", kw: "image picture placeholder person avatar", build: B(function (u) {
              return u.g([u.rect(-0.72, -1, 1.44, 2, 0.06, { fill: PALE }), u.circle(0, -0.25, 0.3, { fill: SOFT }),
                          u.poly(arcPts(0, 1, 0.58, PI, PI * 2, 16), { fill: SOFT })]);
          }) },
          { label: "Sunset photo", kw: "image picture placeholder sun", build: B(function (u) {
              return u.g([u.rect(-0.9, -0.9, 1.8, 1.8, 0.08, { fill: "#fde2b3" }),
                          u.poly(arcPts(0, 0.3, 0.55, PI, PI * 2, 20), { fill: "#f59e0b" }),
                          u.rect(-0.9, 0.3, 1.8, 0.6, 0.08, { fill: "#2f7bff" })]);
          }) },
          { label: "Photo grid", kw: "image picture collage gallery", build: B(function (u) {
              return u.g([u.rect(-1, -0.95, 0.96, 0.96, 0.08), u.rect(0.04, -0.95, 0.96, 0.96, 0.08, { fill: SOFT }),
                          u.rect(-1, 0.04, 0.96, 0.96, 0.08, { fill: SOFT }), u.rect(0.04, 0.04, 0.96, 0.96, 0.08)]);
          }) }
        ];

        const VIDEO_ITEMS = [
          { label: "Video player", kw: "movie clip play screen", s: 1.1, build: B(function (u) {
              return u.g([u.rect(-1, -0.62, 2, 1.24, 0.1), u.circle(0, -0.04, 0.3, { fill: WHITE }),
                          u.poly([[-0.1, -0.2], [0.2, -0.04], [-0.1, 0.12]]),
                          u.rect(-0.8, 0.4, 1.6, 0.07, 0.035, { fill: WHITE, "fill-opacity": 0.45 }),
                          u.rect(-0.8, 0.4, 0.8, 0.07, 0.035, { fill: WHITE })]);
          }) },
          { label: "Play button", kw: "video start", build: B(function (u) {
              return u.g([u.circle(0, 0, 0.95), u.poly([[-0.26, -0.45], [0.5, 0], [-0.26, 0.45]], { fill: WHITE })]);
          }) },
          { label: "Film strip", kw: "movie reel cinema", s: 1.1, build: B(function (u) {
              const k = [u.rect(-1, -0.5, 2, 1, 0.08)];
              for (let i = 0; i < 6; i++) {
                k.push(u.rect(-0.9 + i * 0.32, -0.42, 0.17, 0.14, 0.03, { fill: WHITE }));
                k.push(u.rect(-0.9 + i * 0.32, 0.28, 0.17, 0.14, 0.03, { fill: WHITE }));
              }
              k.push(u.rect(-0.88, -0.18, 0.8, 0.36, 0.04, { fill: WHITE, "fill-opacity": 0.4 }));
              k.push(u.rect(0.08, -0.18, 0.8, 0.36, 0.04, { fill: WHITE, "fill-opacity": 0.4 }));
              return u.g(k);
          }) },
          { label: "Video camera", kw: "record film", build: B(function (u) {
              return u.g([u.rect(-1, -0.5, 1.35, 1, 0.16), u.poly([[0.45, -0.18], [1, -0.5], [1, 0.5], [0.45, 0.18]]),
                          u.circle(-0.55, -0.2, 0.1, { fill: WHITE })]);
          }) },
          { label: "Clapperboard", kw: "movie action film", build: B(function (u) {
              return u.g([u.rect(-0.9, -0.15, 1.8, 1.05, 0.08),
                          u.poly([[-0.92, -0.7], [0.92, -0.9], [0.92, -0.35], [-0.92, -0.35]], { fill: NAVY }),
                          u.poly([[-0.65, -0.72], [-0.35, -0.76], [-0.5, -0.35], [-0.8, -0.35]], { fill: WHITE }),
                          u.poly([[-0.1, -0.78], [0.2, -0.82], [0.05, -0.35], [-0.25, -0.35]], { fill: WHITE }),
                          u.poly([[0.45, -0.84], [0.75, -0.87], [0.6, -0.35], [0.3, -0.35]], { fill: WHITE })]);
          }) }
        ];

        const D3_ITEMS = [
          { label: "Cube", kw: "box block isometric", build: B(function (u) {
              return u.g([u.poly([[0, -1], [0.87, -0.5], [0.87, 0.5], [0, 1], [-0.87, 0.5], [-0.87, -0.5]]),
                          shade(u, [[0, -1], [0.87, -0.5], [0, 0], [-0.87, -0.5]], WHITE, 0.35),
                          shade(u, [[0, 0], [0.87, -0.5], [0.87, 0.5], [0, 1]], "#000000", 0.25)]);
          }) },
          { label: "Sphere", kw: "ball globe orb", build: B(function (u) {
              return u.g([u.circle(0, 0, 0.95), u.circle(-0.2, -0.22, 0.6, { fill: WHITE, "fill-opacity": 0.18 }),
                          u.circle(-0.33, -0.36, 0.2, { fill: WHITE, "fill-opacity": 0.5 })]);
          }) },
          { label: "Cylinder", kw: "can tube", build: B(function (u) {
              return u.g([u.rect(-0.7, -0.62, 1.4, 1.24, 0), u.ellipse(0, 0.62, 0.7, 0.26),
                          u.rect(0.15, -0.62, 0.55, 1.24, 0, { fill: "#000000", "fill-opacity": 0.14 }),
                          u.ellipse(0, -0.62, 0.7, 0.26), u.ellipse(0, -0.62, 0.7, 0.26, { fill: WHITE, "fill-opacity": 0.4 })]);
          }) },
          { label: "Pyramid", kw: "triangle tetrahedron", build: B(function (u) {
              return u.g([u.poly([[0, -1], [-0.92, 0.6], [0.1, 0.92], [0.95, 0.55]]),
                          shade(u, [[0, -1], [0.1, 0.92], [0.95, 0.55]], "#000000", 0.25)]);
          }) },
          { label: "Cone", kw: "party hat", build: B(function (u) {
              return u.g([u.poly([[0, -1], [0.7, 0.6], [-0.7, 0.6]]), u.ellipse(0, 0.6, 0.7, 0.26),
                          shade(u, [[0, -1], [0.7, 0.6], [0.2, 0.84], [0.1, -0.1]], "#000000", 0.18)]);
          }) }
        ];

        const FORM_ITEMS = [
          { label: "Button", kw: "click submit", build: B(function (u) {
              return u.g([u.rect(-1, -0.34, 2, 0.68, 0.34), u.text("Button", 0, 0.1, 0.3, { fill: WHITE })]);
          }) },
          { label: "Input field", kw: "text box textfield", build: B(function (u) {
              return u.g([u.path([rrPts(-1, -0.34, 2, 0.68, 0.14), rrPts(-0.94, -0.28, 1.88, 0.56, 0.1)]),
                          u.text("Type here", -0.82, 0.09, 0.26, { fill: "#8aa0c4", "text-anchor": "start", "font-weight": 500 })]);
          }) },
          { label: "Checkbox", kw: "tick check", build: B(function (u) {
              return u.g([u.rect(-0.75, -0.75, 1.5, 1.5, 0.28), u.poly(sc(SHAPES.check.points, 0.6), { fill: WHITE })]);
          }) },
          { label: "Radio button", kw: "option select", build: B(function (u) {
              return u.g([u.path([circPts(0, 0, 0.85), circPts(0, 0, 0.67)]), u.circle(0, 0, 0.4)]);
          }) },
          { label: "Toggle switch", kw: "on off", build: B(function (u) {
              return u.g([u.rect(-1, -0.5, 2, 1, 0.5), u.circle(0.5, 0, 0.38, { fill: WHITE })]);
          }) },
          { label: "Dropdown", kw: "select menu", build: B(function (u) {
              return u.g([u.path([rrPts(-1, -0.34, 2, 0.68, 0.14), rrPts(-0.94, -0.28, 1.88, 0.56, 0.1)]),
                          u.rect(-0.8, -0.04, 0.9, 0.08, 0.04, { fill: "#8aa0c4" }),
                          u.poly([[0.55, -0.1], [0.85, -0.1], [0.7, 0.12]])]);
          }) },
          { label: "Slider", kw: "range volume", build: B(function (u) {
              return u.g([u.rect(-1, -0.08, 2, 0.16, 0.08, { fill: PALE }), u.rect(-1, -0.08, 1.15, 0.16, 0.08),
                          u.circle(0.15, 0, 0.3)]);
          }) }
        ];

        const ANIM_ITEMS = [
          { label: "Smiley", kw: "face emoji happy", build: B(function (u) {
              return u.g([u.circle(0, 0, 0.95, { fill: "#facc15" }), u.circle(-0.33, -0.2, 0.1, { fill: NAVY }),
                          u.circle(0.33, -0.2, 0.1, { fill: NAVY }),
                          u.poly(arcBand(0, 0.05, 0.42, 0.54, 0.25, PI - 0.25, 14), { fill: NAVY })]);
          }) },
          { label: "Sparkles", kw: "shine stars magic", build: B(function (u) {
              return u.g([u.poly(sparklePts(-0.2, 0.1, 0.72)), u.poly(sparklePts(0.6, -0.55, 0.36)), u.poly(sparklePts(0.62, 0.62, 0.26))]);
          }) },
          { label: "Confetti", kw: "party celebrate", build: B(function (u) {
              const data = [[-0.7, -0.6, 0.5, "#f59e0b"], [0.1, -0.8, -0.6, "#ec4899"], [0.7, -0.4, 0.9, null],
                            [-0.3, -0.1, -0.3, "#22c55e"], [0.5, 0.2, 0.4, "#facc15"], [-0.8, 0.4, -0.8, null],
                            [0, 0.6, 0.7, "#06b6d4"], [0.75, 0.75, -0.4, "#a78bfa"], [-0.35, 0.88, 0.2, "#f43f5e"]];
              return u.g(data.map(function (d) { return u.poly(rotBox(d[0], d[1], 0.3, 0.12, d[2]), d[3] ? { fill: d[3] } : {}); }));
          }) },
          { label: "Burst", kw: "pop explosion", build: B(function (u) { return u.poly(starShape(14, 0.62)); }) },
          { label: "Ripple", kw: "wave pulse circles", build: B(function (u) {
              return u.g([u.path([circPts(0, 0, 1), circPts(0, 0, 0.88)], { "fill-opacity": 0.4 }),
                          u.path([circPts(0, 0, 0.72), circPts(0, 0, 0.58)], { "fill-opacity": 0.7 }),
                          u.circle(0, 0, 0.36)]);
          }) },
          { label: "Speed lines", kw: "motion fast move", build: B(function (u) {
              return u.g([u.rect(-1, -0.6, 1.4, 0.12, 0.06), u.rect(-0.6, -0.22, 1.6, 0.12, 0.06),
                          u.rect(-0.9, 0.16, 1.5, 0.12, 0.06), u.rect(-0.4, 0.54, 1.2, 0.12, 0.06)]);
          }) },
          { label: "Bouncing ball", kw: "bounce jump", build: B(function (u) {
              return u.g([u.ellipse(0, 0.85, 0.6, 0.12, { "fill-opacity": 0.3 }), u.circle(0, 0.1, 0.55),
                          u.circle(-0.18, -0.08, 0.14, { fill: WHITE, "fill-opacity": 0.5 }),
                          u.seg(-0.35, -0.85, -0.55, -0.6, 0.1), u.seg(0, -0.95, 0, -0.68, 0.1), u.seg(0.35, -0.85, 0.55, -0.6, 0.1)]);
          }) }
        ];

        const AUDIO_ITEMS = [
          { label: "Music note", kw: "song sound", build: B(function (u) {
              return u.g([u.circle(-0.35, 0.62, 0.3), u.rect(-0.1, -0.88, 0.14, 1.5, 0),
                          u.poly([[0.04, -0.88], [0.72, -0.5], [0.72, -0.2], [0.04, -0.55]])]);
          }) },
          { label: "Double note", kw: "music song beamed", build: B(function (u) {
              return u.g([u.circle(-0.55, 0.65, 0.28), u.circle(0.45, 0.45, 0.28), u.rect(-0.3, -0.7, 0.13, 1.35, 0),
                          u.rect(0.7, -0.9, 0.13, 1.35, 0), u.poly([[-0.3, -0.75], [0.83, -0.95], [0.83, -0.62], [-0.3, -0.42]])]);
          }) },
          { label: "Speaker", kw: "volume sound", build: B(function (u) {
              return u.g([u.poly([[-0.95, -0.3], [-0.5, -0.3], [-0.05, -0.75], [-0.05, 0.75], [-0.5, 0.3], [-0.95, 0.3]]),
                          u.poly(arcBand(-0.05, 0, 0.3, 0.42, -0.8, 0.8)), u.poly(arcBand(-0.05, 0, 0.58, 0.7, -0.8, 0.8))]);
          }) },
          { label: "Headphones", kw: "music listen", build: B(function (u) {
              return u.g([u.poly(arcBand(0, 0.1, 0.74, 0.9, PI, PI * 2, 24)), u.rect(-0.98, 0.05, 0.36, 0.75, 0.14),
                          u.rect(0.62, 0.05, 0.36, 0.75, 0.14)]);
          }) },
          { label: "Microphone", kw: "mic record podcast", build: B(function (u) {
              return u.g([u.rect(-0.28, -0.95, 0.56, 1.1, 0.28), u.poly(arcBand(0, 0.12, 0.46, 0.58, 0, PI, 18)),
                          u.rect(-0.06, 0.64, 0.12, 0.22, 0), u.rect(-0.32, 0.84, 0.64, 0.1, 0.05)]);
          }) },
          { label: "Waveform", kw: "sound wave equalizer", build: B(function (u) {
              const hs = [0.3, 0.6, 0.9, 0.5, 1, 0.7, 0.45, 0.8, 0.35];
              return u.g(hs.map(function (h, i) { return u.rect(-1 + i * 0.22, -h / 2 * 1.5, 0.14, h * 1.5, 0.07); }));
          }) },
          { label: "Audio player", kw: "music play bar", s: 1.1, build: B(function (u) {
              return u.g([u.rect(-1, -0.45, 2, 0.9, 0.22), u.poly([[-0.8, -0.2], [-0.5, 0], [-0.8, 0.2]], { fill: WHITE }),
                          u.rect(-0.3, -0.04, 1.1, 0.08, 0.04, { fill: WHITE, "fill-opacity": 0.4 }),
                          u.rect(-0.3, -0.04, 0.55, 0.08, 0.04, { fill: WHITE })]);
          }) }
        ];

        const SHEET_ITEMS = [
          { label: "Spreadsheet", kw: "excel grid cells data", build: tableBuild(5, 6, { header: true, headerCol: true, h: 1.7 }) },
          { label: "Data grid", kw: "excel cells", build: tableBuild(4, 4, { header: true, h: 1.5 }) },
          { label: "Calendar", kw: "month days planner", build: tableBuild(7, 5, { header: true, h: 1.5 }) },
          { label: "Checklist", kw: "todo tasks list", build: B(function (u) {
              const k = [u.rect(-0.9, -1, 1.8, 2, 0.1, { fill: WHITE }),
                         u.path([rrPts(-0.9, -1, 1.8, 2, 0.1), rrPts(-0.86, -0.96, 1.72, 1.92, 0.08)])];
              for (let i = 0; i < 4; i++) {
                const y = -0.7 + i * 0.45;
                k.push(u.rect(-0.65, y, 0.24, 0.24, 0.06));
                k.push(u.rect(-0.25, y + 0.07, 0.8, 0.1, 0.05, { fill: SOFT }));
              }
              return u.g(k);
          }) },
          { label: "Notepad", kw: "notes paper lined", build: B(function (u) {
              const k = [u.rect(-0.85, -1, 1.7, 2, 0.08, { fill: WHITE }),
                         u.path([rrPts(-0.85, -1, 1.7, 2, 0.08), rrPts(-0.81, -0.96, 1.62, 1.92, 0.06)]),
                         u.rect(-0.85, -1, 1.7, 0.3, 0.08)];
              for (let i = 0; i < 5; i++) k.push(u.rect(-0.6, -0.4 + i * 0.3, 1.2, 0.06, 0.03, { fill: SOFT }));
              return u.g(k);
          }) },
          { label: "Sticky note", kw: "memo post-it", build: B(function (u) {
              return u.g([u.poly([[-0.9, -0.9], [0.9, -0.9], [0.9, 0.4], [0.4, 0.9], [-0.9, 0.9]], { fill: "#fde68a" }),
                          u.poly([[0.4, 0.9], [0.4, 0.4], [0.9, 0.4]], { fill: "#f59e0b" }),
                          u.rect(-0.6, -0.5, 1, 0.08, 0.04, { fill: "#b45309", "fill-opacity": 0.5 }),
                          u.rect(-0.6, -0.2, 1.2, 0.08, 0.04, { fill: "#b45309", "fill-opacity": 0.5 })]);
          }) }
        ];

        const TABLE_ITEMS = [
          { label: "Table 2×2", kw: "grid rows columns", build: tableBuild(2, 2, { h: 1.2 }) },
          { label: "Table 3×3", kw: "grid rows columns", build: tableBuild(3, 3, { h: 1.5 }) },
          { label: "Table 4×3", kw: "grid rows columns", build: tableBuild(4, 3, { h: 1.3 }) },
          { label: "Header table", kw: "grid title row", build: tableBuild(3, 4, { header: true, h: 1.6 }) },
          { label: "Striped table", kw: "grid zebra rows", build: tableBuild(3, 5, { header: true, stripe: true, h: 1.7 }) },
          { label: "Comparison", kw: "versus pros cons two column", build: tableBuild(2, 5, { header: true, headerCol: true, h: 1.7 }) }
        ];

        const CHART_ITEMS = [
          { label: "Bar chart", kw: "graph statistics data", build: B(function (u) {
              const hs = [0.5, 0.9, 0.65, 1.3, 1.0], k = [u.rect(-1, 0.82, 2, 0.08, 0.02, { fill: SOFT }), u.rect(-1, -0.95, 0.08, 1.77, 0.02, { fill: SOFT })];
              hs.forEach(function (h, i) { k.push(u.rect(-0.78 + i * 0.38, 0.8 - h, 0.26, h, 0.04, i === 3 ? {} : { "fill-opacity": 0.65 })); });
              return u.g(k);
          }) },
          { label: "Line chart", kw: "graph trend data growth", build: B(function (u) {
              const p = [[-0.8, 0.35], [-0.4, -0.1], [0, 0.2], [0.4, -0.5], [0.8, -0.25]];
              const k = [u.rect(-1, 0.82, 2, 0.08, 0.02, { fill: SOFT }), u.rect(-1, -0.95, 0.08, 1.77, 0.02, { fill: SOFT })];
              for (let i = 0; i < p.length - 1; i++) k.push(u.seg(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], 0.09));
              p.forEach(function (q) { k.push(u.circle(q[0], q[1], 0.12)); });
              return u.g(k);
          }) },
          { label: "Pie chart", kw: "graph circle percent", build: B(function (u) {
              function wedge(a0, a1, a) { return u.poly([[0, 0]].concat(arcPts(0, 0, 0.95, a0, a1, 24)), a); }
              const s = -PI / 2;
              return u.g([wedge(s, s + PI * 2 * 0.4), wedge(s + PI * 2 * 0.4, s + PI * 2 * 0.65, { fill: SOFT }),
                          wedge(s + PI * 2 * 0.65, s + PI * 2, { fill: PALE })]);
          }) },
          { label: "Donut chart", kw: "graph ring percent", build: B(function (u) {
              const s = -PI / 2, t = PI * 2;
              return u.g([u.poly(arcBand(0, 0, 0.5, 0.95, s, s + t * 0.45, 24)),
                          u.poly(arcBand(0, 0, 0.5, 0.95, s + t * 0.45, s + t * 0.75, 24), { fill: SOFT }),
                          u.poly(arcBand(0, 0, 0.5, 0.95, s + t * 0.75, s + t, 24), { fill: PALE })]);
          }) },
          { label: "Progress ring", kw: "percent circle goal", build: B(function (u) {
              return u.g([u.poly(arcBand(0, 0, 0.7, 0.95, 0, PI * 2, 48), { fill: PALE }),
                          u.poly(arcBand(0, 0, 0.7, 0.95, -PI / 2, -PI / 2 + PI * 1.5, 36)),
                          u.text("75%", 0, 0.16, 0.45, { fill: NAVY })]);
          }) },
          { label: "Progress bars", kw: "horizontal graph skills", build: B(function (u) {
              const k = [], w = [0.9, 0.6, 0.75, 0.4];
              w.forEach(function (v, i) {
                k.push(u.rect(-1, -0.8 + i * 0.5, 2, 0.26, 0.13, { fill: PALE }));
                k.push(u.rect(-1, -0.8 + i * 0.5, 2 * v, 0.26, 0.13));
              });
              return u.g(k);
          }) }
        ];

        function ringBuild(outer, inner) { return B(function (u) { return u.path([outer, inner]); }); }
        const FRAME_ITEMS = [
          { label: "Square frame", kw: "border outline", build: ringBuild(boxPts(-1, -1, 2, 2), boxPts(-0.92, -0.92, 1.84, 1.84)) },
          { label: "Rounded frame", kw: "border outline", build: ringBuild(rrPts(-1, -1, 2, 2, 0.3), rrPts(-0.92, -0.92, 1.84, 1.84, 0.22)) },
          { label: "Circle frame", kw: "border outline round", build: ringBuild(circPts(0, 0, 1), circPts(0, 0, 0.92)) },
          { label: "Double border", kw: "outline elegant certificate", build: B(function (u) {
              return u.path([boxPts(-1, -1, 2, 2), boxPts(-0.94, -0.94, 1.88, 1.88), boxPts(-0.82, -0.82, 1.64, 1.64), boxPts(-0.76, -0.76, 1.52, 1.52)]);
          }) },
          { label: "Corner brackets", kw: "border viewfinder", build: B(function (u) {
              const k = [];
              [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (s) {
                k.push(u.poly([[s[0], s[1]], [s[0] * 0.4, s[1]], [s[0] * 0.4, s[1] * 0.88], [s[0] * 0.88, s[1] * 0.88],
                               [s[0] * 0.88, s[1] * 0.4], [s[0], s[1] * 0.4]]));
              });
              return u.g(k);
          }) },
          { label: "Polaroid", kw: "photo picture instant", build: B(function (u) {
              return u.path([rrPts(-0.85, -1, 1.7, 2, 0.05), boxPts(-0.7, -0.85, 1.4, 1.4)]);
          }) },
          { label: "Phone frame", kw: "mobile device screen", build: B(function (u) {
              return u.path([rrPts(-0.55, -1, 1.1, 2, 0.22), rrPts(-0.47, -0.82, 0.94, 1.64, 0.08), rrPts(-0.15, -0.9, 0.3, 0.05, 0.025)]);
          }) },
          { label: "Browser window", kw: "web screen desktop", s: 1.1, build: B(function (u) {
              return u.g([u.path([rrPts(-1, -0.7, 2, 1.4, 0.08), boxPts(-0.94, -0.42, 1.88, 1.06)]),
                          u.circle(-0.82, -0.56, 0.05, { fill: WHITE }), u.circle(-0.68, -0.56, 0.05, { fill: WHITE }),
                          u.circle(-0.54, -0.56, 0.05, { fill: WHITE })]);
          }) }
        ];

        /* =====================================================
           NEW: more icons, free media sites, photo frames
           ===================================================== */
        function polar(r, a) { return [r * Math.cos(a), r * Math.sin(a)]; }
        const GEAR_PTS = (function () {
          const n = 8, st = PI * 2 / n, p = [];
          for (let i = 0; i < n; i++) {
            [[0.7, -0.32], [1, -0.17], [1, 0.17], [0.7, 0.32]].forEach(function (q) { p.push(polar(q[0], i * st + q[1] * st)); });
          }
          return p;
        })();
        function ovalPts(rx, ry) { return arcPts(0, 0, 1, 0, PI * 2, 40).map(function (p) { return [p[0] * rx, p[1] * ry]; }); }

        const NEW_ICONS = [
          { label: "Gear", kw: "settings cog tool", build: B(function (u) { return u.path([GEAR_PTS, circPts(0, 0, 0.34)]); }) },
          { label: "Calendar", kw: "date schedule event day", build: B(function (u) {
              const k = [u.path([rrPts(-0.9, -0.8, 1.8, 1.75, 0.12), boxPts(-0.75, -0.4, 1.5, 1.2)]), u.rect(-0.56, -1, 0.17, 0.4, 0.05), u.rect(0.39, -1, 0.17, 0.4, 0.05)];
              [[-0.6, -0.25], [-0.1, -0.25], [0.4, -0.25], [-0.6, 0.3], [-0.1, 0.3]].forEach(function (p) { k.push(u.rect(p[0], p[1], 0.28, 0.28, 0.04)); });
              return u.g(k);
          }) },
          { label: "User profile", kw: "person avatar account people", build: B(function (u) {
              return u.g([u.circle(0, -0.4, 0.42), u.poly(arcPts(0, 1, 0.9, PI, PI * 2, 20))]);
          }) },
          { label: "Folder", kw: "directory files", build: B(function (u) {
              return u.poly([[-1, -0.7], [-0.25, -0.7], [0, -0.45], [1, -0.45], [1, 0.75], [-1, 0.75]]);
          }) },
          { label: "Image", kw: "picture photo gallery", build: B(function (u) {
              return u.g([u.path([rrPts(-1, -0.8, 2, 1.6, 0.12), boxPts(-0.85, -0.65, 1.7, 1.3)]), u.circle(0.45, -0.3, 0.17),
                          u.poly([[-0.85, 0.65], [-0.3, -0.1], [0.1, 0.4], [0.35, 0.1], [0.85, 0.65]])]);
          }) },
          { label: "Play", kw: "video start media", build: B(function (u) {
              return u.path([circPts(0, 0, 1), [[-0.3, -0.5], [0.55, 0], [-0.3, 0.5]]]);
          }) },
          { label: "Music note", kw: "song audio sound", build: B(function (u) {
              return u.g([u.circle(-0.45, 0.6, 0.32), u.circle(0.5, 0.4, 0.32),
                          u.poly([[-0.17, 0.6], [-0.17, -0.7], [0.82, -0.95], [0.82, 0.4], [0.68, 0.4], [0.68, -0.7], [-0.03, -0.52], [-0.03, 0.6]])]);
          }) },
          { label: "Home", kw: "house building", build: B(function (u) {
              return u.path([[[0, -1], [1, -0.1], [0.75, -0.1], [0.75, 0.9], [-0.75, 0.9], [-0.75, -0.1], [-1, -0.1]], boxPts(-0.2, 0.25, 0.4, 0.65)]);
          }) },
          { label: "Mail", kw: "email message envelope", build: B(function (u) {
              return u.g([u.rect(-1, -0.65, 2, 1.3, 0.1), u.poly([[-0.9, -0.55], [0, 0.15], [0.9, -0.55], [0.9, -0.4], [0, 0.3], [-0.9, -0.4]], { fill: WHITE })]);
          }) },
          { label: "Bell", kw: "notification alert", build: B(function (u) {
              return u.g([u.poly(arcPts(0, -0.1, 0.7, PI, PI * 2, 16).concat([[0.7, 0.45], [0.95, 0.65], [-0.95, 0.65], [-0.7, 0.45]])), u.circle(0, 0.85, 0.18)]);
          }) },
          { label: "Camera", kw: "photo picture", build: B(function (u) {
              return u.g([u.rect(-1, -0.5, 2, 1.3, 0.15), u.poly([[-0.4, -0.5], [-0.25, -0.8], [0.25, -0.8], [0.4, -0.5]]),
                          u.circle(0, 0.15, 0.4, { fill: WHITE }), u.circle(0, 0.15, 0.22)]);
          }) },
          { label: "Lock", kw: "secure password", build: B(function (u) {
              return u.g([u.path([arcBand(0, -0.25, 0.35, 0.6, PI, PI * 2, 16)]), u.rect(-0.6, -0.25, 0.25, 0.4), u.rect(0.35, -0.25, 0.25, 0.4),
                          u.rect(-0.85, 0, 1.7, 1, 0.12), u.circle(0, 0.4, 0.15, { fill: WHITE })]);
          }) },
          { label: "Search", kw: "magnifier find zoom", build: B(function (u) {
              return u.g([u.path([circPts(-0.2, -0.2, 0.7), circPts(-0.2, -0.2, 0.5)]), u.seg(0.3, 0.3, 0.9, 0.9, 0.28)]);
          }) },
          { label: "Globe", kw: "world earth internet", build: B(function (u) {
              return u.g([u.path([circPts(0, 0, 1), circPts(0, 0, 0.88)]), u.path([ovalPts(0.42, 0.88), ovalPts(0.32, 0.8)]),
                          u.rect(-0.9, -0.05, 1.8, 0.1), u.rect(-0.05, -0.9, 0.1, 1.8)]);
          }) },
          { label: "Book", kw: "read study school", build: B(function (u) {
              return u.g([u.poly([[-1, -0.7], [-0.05, -0.5], [-0.05, 0.8], [-1, 0.6]]), u.poly([[1, -0.7], [0.05, -0.5], [0.05, 0.8], [1, 0.6]])]);
          }) },
          { label: "Light bulb", kw: "idea tip", build: B(function (u) {
              return u.g([u.circle(0, -0.3, 0.65), u.rect(-0.3, 0.25, 0.6, 0.5, 0.08), u.rect(-0.22, 0.8, 0.44, 0.14, 0.07)]);
          }) },
          { label: "Trophy", kw: "award winner prize", build: B(function (u) {
              return u.g([u.poly([[-0.6, -0.85], [0.6, -0.85], [0.5, 0.1], [0.2, 0.4], [-0.2, 0.4], [-0.5, 0.1]]), u.rect(-0.1, 0.4, 0.2, 0.3),
                          u.rect(-0.55, 0.7, 1.1, 0.2, 0.05), u.path([arcBand(-0.62, -0.4, 0.22, 0.38, PI / 2, PI * 1.5, 10)]),
                          u.path([arcBand(0.62, -0.4, 0.22, 0.38, -PI / 2, PI / 2, 10)])]);
          }) },
          { label: "Rocket", kw: "launch space startup", build: B(function (u) {
              return u.g([u.poly([[0, -1], [0.4, -0.35], [0.4, 0.45], [-0.4, 0.45], [-0.4, -0.35]]), u.poly([[-0.4, 0.1], [-0.8, 0.65], [-0.4, 0.45]]),
                          u.poly([[0.4, 0.1], [0.8, 0.65], [0.4, 0.45]]), u.circle(0, -0.2, 0.18, { fill: WHITE }), u.poly([[-0.2, 0.5], [0.2, 0.5], [0, 0.95]])]);
          }) },
          { label: "Flag", kw: "goal banner", build: B(function (u) {
              return u.g([u.rect(-0.8, -0.95, 0.15, 1.95), u.poly([[-0.65, -0.9], [0.9, -0.9], [0.5, -0.45], [0.9, 0], [-0.65, 0]])]);
          }) },
          { label: "Shopping cart", kw: "shop buy store", build: B(function (u) {
              return u.g([u.poly([[-1, -0.85], [-0.55, -0.85], [-0.35, 0.1], [0.75, 0.1], [0.95, -0.45], [-0.5, -0.45]]), u.circle(-0.25, 0.6, 0.15), u.circle(0.6, 0.6, 0.15)]);
          }) },
          { label: "Clock", kw: "time watch", build: B(function (u) {
              return u.g([u.path([circPts(0, 0, 1), circPts(0, 0, 0.86)]), u.rect(-0.05, -0.6, 0.1, 0.65), u.rect(-0.05, -0.05, 0.5, 0.1)]);
          }) },
          { label: "Phone", kw: "mobile device call", build: B(function (u) {
              return u.g([u.path([rrPts(-0.5, -1, 1, 2, 0.15), boxPts(-0.4, -0.78, 0.8, 1.4)]), u.circle(0, 0.8, 0.07, { fill: WHITE })]);
          }) },
          { label: "Smile", kw: "emoji happy face", build: B(function (u) {
              return u.path([circPts(0, 0, 1), circPts(-0.35, -0.25, 0.13), circPts(0.35, -0.25, 0.13), arcBand(0, 0.05, 0.45, 0.62, 0.2 * PI, 0.8 * PI, 14)]);
          }) },
          { label: "Check circle", kw: "done success tick", build: B(function (u) {
              return u.path([circPts(0, 0, 1), [[-0.55, 0], [-0.4, -0.15], [-0.12, 0.13], [0.45, -0.4], [0.6, -0.25], [-0.12, 0.43]]]);
          }) },
          { label: "Target", kw: "bullseye goal aim", build: B(function (u) {
              return u.path([circPts(0, 0, 1), circPts(0, 0, 0.8), circPts(0, 0, 0.6), circPts(0, 0, 0.4), circPts(0, 0, 0.2)]);
          }) }
        ];

        /* ---------- free media websites ---------- */
        const SITE = {
          pexels:   { name: "Pexels",             url: "https://www.pexels.com/" },
          unsplash: { name: "Unsplash",           url: "https://unsplash.com/" },
          pexvideo: { name: "Pexels Videos",      url: "https://www.pexels.com/videos/" },
          iconify:  { name: "Iconify / Flaticon", url: "https://www.flaticon.com/authors/iconify" },
          giphy:    { name: "GIPHY",              url: "https://giphy.com/" }
        };

        /* ---------- built-in sample items (drawn here, so they work offline and export cleanly) ---------- */
        function uri(svg) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); }
        const NS_ATTR = ' xmlns="http://www.w3.org/2000/svg"';
        function scene(c, h) {
          return uri('<svg' + NS_ATTR + ' viewBox="0 0 800 ' + (h || 520) + '" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs>' +
            '<rect width="800" height="520" fill="url(#g)"/><circle cx="' + c[6] + '" cy="' + c[7] + '" r="' + c[8] + '" fill="' + c[3] + '"/>' +
            '<path d="M0 380L160 230 300 350 470 190 640 340 800 260V520H0Z" fill="' + c[4] + '"/><path d="M0 450L200 330 380 430 560 320 800 440V520H0Z" fill="' + c[5] + '"/></svg>');
        }
        const SCENES = [
          ["Mountain lake", "#9fd3ff", "#e8f6ff", "#fff3b0", "#5b7fa8", "#274a78", 610, 120, 60],
          ["Sunset hills", "#ff9a62", "#ffd9a0", "#fff0c2", "#b2506b", "#4a2c5a", 250, 170, 70],
          ["Blue hour", "#10224f", "#3b5fb0", "#e8eeff", "#25427a", "#0f1f45", 620, 110, 40],
          ["Green valley", "#8fd0ff", "#d9f2ff", "#fff7c0", "#4fa36a", "#25663f", 180, 110, 55],
          ["Desert dunes", "#ffcf8a", "#ffe9bf", "#fff6d6", "#d9914f", "#a95f2c", 640, 130, 65],
          ["Snowy peaks", "#b9d8ff", "#f2f8ff", "#ffffff", "#8aa6c9", "#5b7597", 400, 100, 45],
          ["Lavender dusk", "#6a4cc7", "#f2a7d5", "#ffe6a8", "#5a3f9c", "#2f2266", 300, 190, 60],
          ["Tropical coast", "#58d0e8", "#d6f7ff", "#fff39a", "#2fa37a", "#13694f", 560, 120, 55]
        ];
        const PHOTO_SAMPLES = SCENES.map(function (c) { return { name: c[0], url: scene(c), w: 800, h: 520 }; });
        const VIDEO_SAMPLES = SCENES.slice(0, 6).map(function (c) { return { name: c[0] + " clip", poster: scene(c, 520) }; });
        const PLACEHOLDER = scene(SCENES[0]);

        function gifArt(inner) { return uri('<svg' + NS_ATTR + ' viewBox="0 0 200 200"><rect width="200" height="200" rx="28" fill="#eaf2ff"/>' + inner + '</svg>'); }
        function polyStr(list, k) { return list.map(function (p) { return (p[0] * k).toFixed(1) + "," + (p[1] * k).toFixed(1); }).join(" "); }
        const GIF_SAMPLES = [
          { name: "Bouncing ball", url: gifArt('<ellipse cx="100" cy="172" rx="34" ry="7" fill="#0b2a5b" opacity=".18"/><circle cx="100" cy="60" r="28" fill="#2f7bff"><animate attributeName="cy" values="60;140;60" dur="1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1"/></circle>') },
          { name: "Beating heart", url: gifArt('<path transform="translate(100 105)" d="M0 45C-80 -10 -55 -65 0 -30C55 -65 80 -10 0 45Z" fill="#ff4d7a"><animateTransform attributeName="transform" type="scale" values="1;1.2;1" dur=".9s" additive="sum" repeatCount="indefinite"/></path>') },
          { name: "Spinning star", url: gifArt('<polygon transform="translate(100 100)" points="' + polyStr(starShape(5, 0.45), 70) + '" fill="#ffc83d"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="3s" additive="sum" repeatCount="indefinite"/></polygon>') },
          { name: "Loading dots", url: gifArt([50, 100, 150].map(function (x, i) { return '<circle cx="' + x + '" cy="100" r="14" fill="#1d5fd6"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" begin="' + (i * 0.2) + 's" repeatCount="indefinite"/></circle>'; }).join("")) },
          { name: "Twinkle", url: gifArt('<polygon transform="translate(100 100)" points="' + polyStr(sparklePts(0, 0, 1), 62) + '" fill="#7aa7f0"><animateTransform attributeName="transform" type="scale" values=".6;1.1;.6" dur="1.4s" additive="sum" repeatCount="indefinite"/></polygon>') },
          { name: "Pulse ring", url: gifArt('<circle cx="100" cy="100" r="20" fill="#2f7bff"/><circle cx="100" cy="100" r="20" fill="none" stroke="#2f7bff" stroke-width="6"><animate attributeName="r" values="20;80" dur="1.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.4s" repeatCount="indefinite"/></circle>') }
        ];

        function bgArt(c1, c2, over) {
          return uri('<svg' + NS_ATTR + ' viewBox="0 0 800 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
            '<pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse">' + (over || "") + '</pattern></defs><rect width="800" height="800" fill="url(#g)"/><rect width="800" height="800" fill="url(#p)"/></svg>');
        }
        const DOT = '<circle cx="20" cy="20" r="4" fill="#fff" opacity=".4"/>';
        const GRID = '<path d="M40 0H0V40" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>';
        const STRIPE = '<path d="M-10 50L50 -10" stroke="#fff" stroke-width="10" opacity=".25"/>';
        const BG_SAMPLES = [
          { name: "Ocean", url: bgArt("#0b2a5b", "#2f7bff", "") }, { name: "Sky dots", url: bgArt("#2f7bff", "#8ec5ff", DOT) },
          { name: "Blue grid", url: bgArt("#1d5fd6", "#0b2a5b", GRID) }, { name: "Stripes", url: bgArt("#e8f1ff", "#bfdcff", STRIPE) },
          { name: "Sunrise", url: bgArt("#ff9a62", "#ffd9a0", DOT) }, { name: "Lavender", url: bgArt("#6a4cc7", "#f2a7d5", "") },
          { name: "Mint", url: bgArt("#34d399", "#bbf7d0", GRID) }, { name: "Night", url: bgArt("#0f172a", "#334155", DOT) }
        ];

        /* ---------- helpers that put media on the canvas ---------- */
        let placedN = 0, idSeq = 0;
        function uid(p) { return p + Date.now().toString(36) + (idSeq++); }

        function placeImageUrl(url, nw, nh, at) {
          const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
          const ratio = nw && nh ? nw / nh : 1;
          let w = m * 0.55, h = w / ratio;
          if (h > H * 0.6) { h = H * 0.6; w = h * ratio; }
          if (w > W * 0.9) { w = W * 0.9; h = w / ratio; }
          const off = (placedN++ % 5) * m * 0.03;
          const cx = at ? at.x : W / 2 + off, cy = at ? at.y : H / 2 + off;
          const node = svgEl("image", { href: url, x: Math.round(cx - w / 2), y: Math.round(cy - h / 2), width: Math.round(w), height: Math.round(h), class: "canvas-item" });
          canvas.insertBefore(node, selectionBox);
          select(node);
          return node;
        }

        function placeVideoCard(name, poster) {
          const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
          const w = Math.min(W * 0.7, m * 0.8), h = w * 9 / 16, off = (placedN++ % 5) * m * 0.03;
          const x = (W - w) / 2 + off, y = (H - h) / 2 + off, id = uid("rv");
          const g = svgEl("g", { class: "canvas-item", "data-video": name || "video" });
          const defs = svgEl("defs"), cp = svgEl("clipPath", { id: id });
          cp.appendChild(svgEl("rect", { x: x, y: y, width: w, height: h, rx: h * 0.06 }));
          defs.appendChild(cp);
          g.appendChild(defs);
          g.appendChild(svgEl("rect", { x: x, y: y, width: w, height: h, rx: h * 0.06, fill: "#0b2a5b" }));
          g.appendChild(svgEl("image", { href: poster, x: x, y: y, width: w, height: h, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#" + id + ")" }));
          const bar = h * 0.045, r = h * 0.16, cx = x + w / 2, cy = y + h / 2;
          g.appendChild(svgEl("rect", { x: x + w * 0.04, y: y + h - bar * 3, width: w * 0.92, height: bar, rx: bar / 2, fill: "#ffffff", "fill-opacity": 0.4 }));
          g.appendChild(svgEl("rect", { x: x + w * 0.04, y: y + h - bar * 3, width: w * 0.32, height: bar, rx: bar / 2, fill: "#ffffff" }));
          g.appendChild(svgEl("circle", { cx: cx, cy: cy, r: r, fill: "#0b2a5b", "fill-opacity": 0.72 }));
          g.appendChild(svgEl("polygon", { points: (cx - r * 0.3) + "," + (cy - r * 0.45) + " " + (cx + r * 0.5) + "," + cy + " " + (cx - r * 0.3) + "," + (cy + r * 0.45), fill: "#ffffff" }));
          canvas.insertBefore(g, selectionBox);
          select(g);
        }
        window.addEventListener("rear-place-video", function (e) { if (e.detail) placeVideoCard(e.detail.name, e.detail.poster); });

        // the canvas background as a picture: a pattern fill on the existing background rectangle
        function setBgImage(url) {
          let defs = document.getElementById("rear-bg-defs");
          if (!defs) { defs = svgEl("defs", { id: "rear-bg-defs" }); canvas.insertBefore(defs, canvas.firstChild); }
          let pat = document.getElementById("rear-bg-img");
          if (!pat) { pat = svgEl("pattern", { id: "rear-bg-img", patternUnits: "userSpaceOnUse" }); pat.appendChild(svgEl("image", { preserveAspectRatio: "xMidYMid slice" })); defs.appendChild(pat); }
          const im = pat.firstChild;
          pat.setAttribute("width", currentSize.width); pat.setAttribute("height", currentSize.height);
          im.setAttribute("width", currentSize.width); im.setAttribute("height", currentSize.height);
          im.setAttribute("href", url);
          canvasBg.setAttribute("fill", "url(#rear-bg-img)");
        }
        new MutationObserver(function () {
          const pat = document.getElementById("rear-bg-img");
          if (!pat) return;
          const w = canvasBg.getAttribute("width"), h = canvasBg.getAttribute("height");
          [pat, pat.firstChild].forEach(function (n) { n.setAttribute("width", w); n.setAttribute("height", h); });
        }).observe(canvasBg, { attributes: true, attributeFilter: ["width", "height"] });

        /* ---------- photo frames (clipPath + image; drop a picture on one to fill it) ---------- */
        const FRAMES = {
          circle:  { label: "Circle",         pts: circPts(0, 0, 1) },
          rounded: { label: "Rounded square", pts: rrPts(-1, -1, 2, 2, 0.28) },
          arch:    { label: "Arch",           pts: arcPts(0, -0.1, 0.9, PI, PI * 2, 24).concat([[0.9, 1], [-0.9, 1]]) },
          star:    { label: "Star",           pts: starShape(5, 0.5) },
          hexagon: { label: "Hexagon",        pts: regular(6, PI / 6) },
          polaroid:{ label: "Polaroid",       pts: boxPts(-0.78, -0.84, 1.56, 1.4), card: [-0.9, -1, 1.8, 2.1] }
        };

        function frameParts(kind, cx, cy, r, href, id) {
          const f = FRAMES[kind], u = U(cx, cy, r), g = svgEl("g");
          const defs = svgEl("defs"), cp = svgEl("clipPath", { id: id });
          cp.appendChild(u.poly(f.pts));
          defs.appendChild(cp);
          g.appendChild(defs);
          if (f.card) g.appendChild(u.rect(f.card[0], f.card[1], f.card[2], f.card[3], 0.04, { fill: "#ffffff", stroke: "#dbe8ff", "stroke-width": r * 0.01 }));
          const xs = f.pts.map(function (p) { return p[0]; }), ys = f.pts.map(function (p) { return p[1]; });
          const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
          g.appendChild(svgEl("image", {
            href: href, x: cx + x0 * r, y: cy + y0 * r, width: (x1 - x0) * r, height: (y1 - y0) * r,
            preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#" + id + ")", "data-frame-img": "1"
          }));
          return g;
        }

        function addFrame(kind) {
          const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
          const off = (placedN++ % 5) * m * 0.03;
          const g = frameParts(kind, W / 2 + off, H / 2 + off, m * 0.22, PLACEHOLDER, uid("rf"));
          g.setAttribute("class", "canvas-item");
          g.setAttribute("data-frame", kind);
          canvas.insertBefore(g, selectionBox);
          select(g);
        }

        function fillFrame(g, url) {
          const im = g.querySelector("image[data-frame-img]");
          if (!im) return;
          im.setAttribute("href", url);
          g.setAttribute("data-filled", "1");
          select(g);
        }

        // copies of a frame or video card must not share one clipPath id
        new MutationObserver(function (list) {
          list.forEach(function (m) {
            m.addedNodes.forEach(function (n) {
              if (n.nodeType !== 1 || !n.matches || !n.matches("g[data-frame], g[data-video]")) return;
              const cp = n.querySelector("clipPath");
              if (!cp || canvas.querySelectorAll('[id="' + cp.id + '"]').length < 2) return;
              const nid = cp.id + "c" + (idSeq++);
              cp.id = nid;
              n.querySelectorAll("[clip-path]").forEach(function (i) { i.setAttribute("clip-path", "url(#" + nid + ")"); });
            });
          });
        }).observe(canvas, { childList: true });

        /* drag a picture (from the drawers, or a file from your computer) onto the canvas */
        (function initDrop() {
          const stage = document.getElementById("canvas-zoom-wrap") || canvas;
          let hot = null;
          function frameAt(e) {
            const list = document.elementsFromPoint(e.clientX, e.clientY);
            for (let i = 0; i < list.length; i++) {
              const g = list[i].closest && list[i].closest("g[data-frame]");
              if (g && canvas.contains(g)) return g;
            }
            return null;
          }
          function wants(e) {
            const t = e.dataTransfer && Array.from(e.dataTransfer.types || []);
            return !!t && (t.indexOf("application/x-rear-image") !== -1 || t.indexOf("Files") !== -1);
          }
          function mark(g) {
            if (hot === g) return;
            if (hot) hot.classList.remove("is-drop-hot");
            hot = g;
            if (hot) hot.classList.add("is-drop-hot");
          }
          stage.addEventListener("dragover", function (e) {
            if (!wants(e)) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = "copy";
            mark(frameAt(e));
          });
          stage.addEventListener("dragleave", function (e) { if (!stage.contains(e.relatedTarget)) mark(null); });
          stage.addEventListener("drop", function (e) {
            if (!wants(e)) return;
            e.preventDefault();
            const g = frameAt(e);
            mark(null);
            const pt = (function () { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * currentSize.width, y: (e.clientY - r.top) / r.height * currentSize.height }; })();
            function use(url, nw, nh) { if (g) fillFrame(g, url); else placeImageUrl(url, nw, nh, pt); }
            const drag = window.__rearDrag;
            if (drag && drag.url) { use(drag.url, drag.w, drag.h); window.__rearDrag = null; return; }
            const file = Array.from(e.dataTransfer.files || []).filter(function (f) { return f.type && f.type.indexOf("image/") === 0; })[0];
            if (!file) return;
            const rd = new FileReader();
            rd.onload = function () {
              const im = new Image();
              im.onload = function () { use(rd.result, im.naturalWidth, im.naturalHeight); };
              im.src = rd.result;
            };
            rd.readAsDataURL(file);
          });
        })();

        /* ---------- how each media category fills the drawer ---------- */
        const myUploads = [];
        window.addEventListener("rear-upload-added", function (e) {
          if (!e.detail) return;
          myUploads.unshift(e.detail);
          if (openCat && openCat.render) openCategory(openCat);
        });

        function browseBar(box, sites) {
          const bar = el("div", "el-browse");
          const main = el("a", "el-browse-btn", "Browse for more");
          main.href = sites[0].url; main.target = "_blank"; main.rel = "noopener noreferrer";
          bar.appendChild(main);
          const list = el("div", "el-site-links");
          sites.forEach(function (s) {
            const a = el("a", "el-site-link", s.name);
            a.href = s.url; a.target = "_blank"; a.rel = "noopener noreferrer";
            list.appendChild(a);
          });
          bar.appendChild(list);
          bar.appendChild(el("p", "el-browse-tip", "Copy or download from the site, then use Upload to add it here."));
          box.appendChild(bar);
        }
        function uploadBtn(box, label) {
          const b = el("button", "el-upload-btn", label);
          b.type = "button";
          b.addEventListener("click", function () {
            showDrawerView("uploads");
            const input = document.getElementById("upload-image-input");
            if (input) input.click();
          });
          box.appendChild(b);
        }
        function sub(box, text) { box.appendChild(el("h3", "el-media-sub", text)); }
        function mediaGrid(box) { const g = el("div", "el-media-grid"); box.appendChild(g); return g; }
        function mediaTile(name, thumb, onClick, drag, badge) {
          const b = el("button", "el-media-tile");
          b.type = "button"; b.title = name;
          b.setAttribute("aria-label", "Add " + name + " to the canvas");
          const img = document.createElement("img");
          img.src = thumb; img.alt = ""; img.draggable = false;
          b.appendChild(img);
          if (badge) b.appendChild(el("span", "el-media-badge", badge));
          b.appendChild(el("span", "el-media-cap", name));
          b.addEventListener("click", onClick);
          if (drag) {
            b.draggable = true;
            b.addEventListener("dragstart", function (e) {
              window.__rearDrag = drag;
              e.dataTransfer.setData("application/x-rear-image", "1");
              e.dataTransfer.effectAllowed = "copy";
            });
            b.addEventListener("dragend", function () { window.__rearDrag = null; });
          }
          return b;
        }
        function uploadsOf(video) {
          return myUploads.filter(function (u) { return u.kind === "images" && !!u.video === video; });
        }

        const MEDIA = {
          photos: function (box) {
            browseBar(box, [SITE.pexels, SITE.unsplash]);
            uploadBtn(box, "Upload a photo");
            const mine = uploadsOf(false);
            if (mine.length) {
              sub(box, "Your uploads");
              const g = mediaGrid(box);
              mine.forEach(function (u) {
                g.appendChild(mediaTile(u.name, u.url, function () { placeImageUrl(u.url, u.nw, u.nh); }, { url: u.url, w: u.nw, h: u.nh }));
              });
            }
            sub(box, "Sample photos");
            box.appendChild(el("p", "placeholder-note", "Click to add, or drag one onto a frame."));
            const g = mediaGrid(box);
            PHOTO_SAMPLES.forEach(function (p) {
              g.appendChild(mediaTile(p.name, p.url, function () { placeImageUrl(p.url, p.w, p.h); }, { url: p.url, w: p.w, h: p.h }));
            });
          },
          videos: function (box) {
            browseBar(box, [SITE.pexvideo]);
            uploadBtn(box, "Upload a video");
            const mine = uploadsOf(true);
            if (mine.length) {
              sub(box, "Your videos");
              const g = mediaGrid(box);
              mine.forEach(function (u) { g.appendChild(mediaTile(u.name, u.poster, function () { placeVideoCard(u.name, u.poster); }, null, "\u25B6")); });
            }
            sub(box, "Sample videos");
            box.appendChild(el("p", "placeholder-note", "Adds a video preview card to your design."));
            const g = mediaGrid(box);
            VIDEO_SAMPLES.forEach(function (v) { g.appendChild(mediaTile(v.name, v.poster, function () { placeVideoCard(v.name, v.poster); }, null, "\u25B6")); });
          },
          gifs: function (box) {
            browseBar(box, [SITE.giphy]);
            uploadBtn(box, "Upload a GIF");
            sub(box, "Animated samples");
            const g = mediaGrid(box);
            GIF_SAMPLES.forEach(function (x) { g.appendChild(mediaTile(x.name, x.url, function () { placeImageUrl(x.url, 1, 1); }, { url: x.url, w: 1, h: 1 })); });
          },
          icons: function (box) {
            browseBar(box, [SITE.iconify]);
            uploadBtn(box, "Upload an icon");
            sub(box, "Icons you can recolor");
            const g = el("div", "el-item-grid");
            box.appendChild(g);
            fillGrid(g, NEW_ICONS);
          },
          backgrounds: function (box) {
            browseBar(box, [SITE.pexels, SITE.unsplash]);
            const own = el("button", "el-upload-btn", "Upload a background");
            own.type = "button";
            const pick = document.createElement("input");
            pick.type = "file"; pick.accept = "image/*"; pick.hidden = true;
            pick.addEventListener("change", function () {
              const f = pick.files && pick.files[0];
              pick.value = "";
              if (!f) return;
              const rd = new FileReader();
              rd.onload = function () { setBgImage(rd.result); };
              rd.readAsDataURL(f);
            });
            own.addEventListener("click", function () { pick.click(); });
            box.appendChild(own); box.appendChild(pick);
            const clear = el("button", "el-upload-btn is-quiet", "Back to color background");
            clear.type = "button";
            clear.addEventListener("click", function () { colorInput.dispatchEvent(new Event("input", { bubbles: true })); });
            box.appendChild(clear);
            sub(box, "Backgrounds");
            const g = mediaGrid(box);
            BG_SAMPLES.forEach(function (b) { g.appendChild(mediaTile(b.name, b.url, function () { setBgImage(b.url); })); });
          },
          frames: function (box) {
            sub(box, "Photo frames");
            box.appendChild(el("p", "placeholder-note", "Click a frame to add it, then drag a photo onto it."));
            const g = el("div", "el-media-grid frame-grid");
            box.appendChild(g);
            Object.keys(FRAMES).forEach(function (kind) {
              const b = el("button", "el-media-tile frame-tile");
              b.type = "button"; b.title = FRAMES[kind].label;
              b.setAttribute("aria-label", "Add " + FRAMES[kind].label + " photo frame");
              const svg = svgEl("svg", { viewBox: "-1.1 -1.1 2.2 2.2", "aria-hidden": "true" });
              svg.appendChild(frameParts(kind, 0, 0, 1, PLACEHOLDER, uid("pv")));
              b.appendChild(svg);
              b.appendChild(el("span", "el-media-cap", FRAMES[kind].label));
              b.addEventListener("click", function () { addFrame(kind); });
              g.appendChild(b);
            });
            sub(box, "Outline frames");
            const o = el("div", "el-item-grid");
            box.appendChild(o);
            fillGrid(o, FRAME_ITEMS);
          }
        };

        /* ---------- CATEGORIES (exact labels from the screenshot) ---------- */
        const ICON = function (inner) {
          return '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
        };
        const CATEGORIES = [
          { id: "shapes", label: "Shapes", c1: "#1d5fd6", c2: "#38bdf8",
            glyph: ICON('<circle cx="8" cy="9" r="4" fill="#fff" stroke="none"/><rect x="12" y="11" width="9" height="9" rx="2" fill="#fff" fill-opacity=".85" stroke="none"/><path d="M4 20l4.5-7 4.5 7z" fill="#fff" fill-opacity=".7" stroke="none"/>'),
            items: shapeItems("shapes").concat(SHAPES_EXTRA) },
          { id: "graphics", label: "Graphics", c1: "#f59e0b", c2: "#ea580c",
            glyph: ICON('<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" fill="#fff" stroke="none"/>'),
            items: shapeItems("icons").concat(GRAPHICS_EXTRA, NEW_ICONS) },
          { id: "tables", label: "Tables", c1: "#0d9488", c2: "#38bdf8",
            glyph: ICON('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/>'),
            items: [
              {label:"2 × 2 Table",kw:"table grid",onAdd:function(){addEditableTable(2,2,false);}},
              {label:"3 × 3 Table",kw:"table grid",onAdd:function(){addEditableTable(3,3,false);}},
              {label:"4 × 3 Table",kw:"table grid",onAdd:function(){addEditableTable(4,3,false);}},
              {label:"Header Table",kw:"table header",onAdd:function(){addEditableTable(4,3,true);}}
            ] },
          { id: "charts", label: "Graphs / Charts", c1: "#7c3aed", c2: "#2563eb",
            glyph: ICON('<path d="M4 20V4M4 20h17M8 16v-5h3v5M14 16V7h3v9"/>'),
            items: [
              {label:"Bar Chart",kw:"graph column data",onAdd:function(){addEditableChart('bar');}},
              {label:"Line Chart",kw:"graph trend data",onAdd:function(){addEditableChart('line');}},
              {label:"Pie Chart",kw:"graph proportion",onAdd:function(){addEditableChart('pie');}},
              {label:"Donut Chart",kw:"graph ring proportion",onAdd:function(){addEditableChart('donut');}}
            ] },
          { id: "photos", label: "Photos", c1: "#0284c7", c2: "#6366f1",
            glyph: ICON('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6" fill="#fff"/><path d="M4 18l5-5 4 4 3-3 4 4"/>'),
            items: [], render: MEDIA.photos },
          { id: "videos", label: "Videos", c1: "#7c3aed", c2: "#2f7bff",
            glyph: ICON('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z" fill="#fff"/>'),
            items: [], render: MEDIA.videos },
          { id: "3d", label: "3D", c1: "#4f46e5", c2: "#06b6d4",
            glyph: ICON('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>'),
            items: D3_ITEMS },
          { id: "forms", label: "Forms", c1: "#0d9488", c2: "#2563eb",
            glyph: ICON('<rect x="3" y="7" width="18" height="10" rx="5"/><circle cx="16" cy="12" r="2.6" fill="#fff"/>'),
            items: FORM_ITEMS },
          { id: "animations", label: "Animations", c1: "#facc15", c2: "#f59e0b",
            glyph: ICON('<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r=".9" fill="#fff"/><circle cx="15" cy="10" r=".9" fill="#fff"/><path d="M8 14c1 2.4 7 2.4 8 0"/>'),
            items: ANIM_ITEMS },
          { id: "audio", label: "Audio", c1: "#f43f5e", c2: "#fb923c",
            glyph: ICON('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="#fff"/><circle cx="16.5" cy="16" r="2.5" fill="#fff"/>'),
            items: AUDIO_ITEMS },
          { id: "sheets", label: "Sheets", c1: "#2563eb", c2: "#60a5fa",
            glyph: ICON('<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 9h16M4 15h16M10 9v12"/>'),
            items: SHEET_ITEMS },
          { id: "tables", label: "Tables", c1: "#f97316", c2: "#fbbf24",
            glyph: ICON('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M9 10v9M15 10v9"/>'),
            items: TABLE_ITEMS },
          { id: "charts", label: "Charts", c1: "#6366f1", c2: "#a78bfa",
            glyph: ICON('<path d="M6 20v-8M12 20V5M18 20v-6" stroke-width="3.2"/>'),
            items: CHART_ITEMS },
          { id: "frames", label: "Frames", c1: "#0d9488", c2: "#34d399",
            glyph: ICON('<rect x="3" y="3" width="18" height="18" rx="4"/><rect x="8" y="8" width="8" height="8" rx="1.5"/>'),
            items: [], render: MEDIA.frames },
          { id: "gifs", label: "GIFs", c1: "#ec4899", c2: "#8b5cf6",
            glyph: ICON('<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M8 10.5H6.5v3H8M10.5 10v4M13 14v-4h2M13 12h1.5"/>'),
            items: [], render: MEDIA.gifs },
          { id: "icons", label: "Icons", c1: "#0ea5e9", c2: "#2563eb",
            glyph: ICON('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>'),
            items: [], render: MEDIA.icons },
          { id: "backgrounds", label: "Backgrounds", c1: "#6366f1", c2: "#22d3ee",
            glyph: ICON('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 15l5-4 5 4 3-2 5 4"/>'),
            items: [], render: MEDIA.backgrounds }
        ];

        /* ---------- put an item on the canvas ---------- */
        function addElement(item) {
          if (item.onAdd) { item.onAdd(); return; }
          if (item.shapeKey) { addShape(item.shapeKey); return; }   // your original shape code
          const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
          const count = canvas.querySelectorAll(".canvas-item").length;
          const off = ((count % 5) - 2) * m * 0.05;
          const node = item.build(W / 2 + off, H / 2 + off, m * 0.16 * (item.s || 1));
          node.setAttribute("class", "canvas-item");
          if (!node.getAttribute("fill")) node.setAttribute("fill", "#2f7bff");
          canvas.insertBefore(node, selectionBox);
          select(node);
        }

        function makeItemTile(item) {
          const btn = el("button", "el-item");
          btn.type = "button";
          btn.title = item.label;
          btn.setAttribute("aria-label", "Add " + item.label);
          const svg = svgEl("svg", { viewBox: "-11.5 -11.5 23 23", fill: "currentColor", "aria-hidden": "true" });
          svg.appendChild(item.shapeKey ? shapeNode(SHAPES[item.shapeKey], 0, 0, 10, {}) : item.build(0, 0, 10));
          btn.appendChild(svg);
          btn.appendChild(el("span", "el-item-label", item.label));
          btn.addEventListener("click", function () { addElement(item); });
          return btn;
        }

        function fillGrid(box, items) {
          box.innerHTML = "";
          items.forEach(function (it) { box.appendChild(makeItemTile(it)); });
        }

        /* ---------- category cards ---------- */
        let openCat = null;
        CATEGORIES.forEach(function (c) {
          const btn = el("button", "el-cat-card");
          btn.type = "button";
          btn.setAttribute("aria-label", "Open " + c.label);
          const sticker = el("span", "el-sticker");
          sticker.style.setProperty("--c1", c.c1);
          sticker.style.setProperty("--c2", c.c2);
          const face = el("span", "el-sticker-face");
          face.innerHTML = c.glyph;
          sticker.appendChild(face);
          btn.appendChild(sticker);
          btn.appendChild(el("span", "el-cat-name", c.label));
          btn.addEventListener("click", function () { openCategory(c); });
          c.card = btn;
          grid.appendChild(btn);
        });

        function openCategory(c) {
          openCat = c;
          detailTitle.textContent = c.label;
          itemGrid.className = c.render ? "el-media-wrap" : "el-item-grid";
          if (c.render) { itemGrid.innerHTML = ""; c.render(itemGrid); } else fillGrid(itemGrid, c.items);
          render();
          detailBox.scrollIntoView({ block: "nearest" });
        }

        backBtn.addEventListener("click", function () {
          openCat = null;
          render();
        });

        /* ---------- live search + view switching ---------- */
        function render() {
          const q = searchInput.value.trim().toLowerCase();
          if (q) {
            let catHits = 0;
            CATEGORIES.forEach(function (c) {
              const hit = c.label.toLowerCase().indexOf(q) !== -1;
              c.card.hidden = !hit;
              if (hit) catHits++;
            });
            const items = [];
            CATEGORIES.forEach(function (c) {
              c.items.forEach(function (it) {
                const hay = (it.label + " " + (it.kw || "") + " " + c.label).toLowerCase();
                if (hay.indexOf(q) !== -1) items.push(it);
              });
            });
            homeBox.hidden = catHits === 0;
            detailBox.hidden = true;
            resultsBox.hidden = items.length === 0;
            if (items.length) fillGrid(resultsGrid, items);
            emptyMsg.hidden = catHits > 0 || items.length > 0;
            return;
          }
          CATEGORIES.forEach(function (c) { c.card.hidden = false; });
          resultsBox.hidden = true;
          emptyMsg.hidden = true;
          homeBox.hidden = !!openCat;
          detailBox.hidden = !openCat;
        }

        searchInput.addEventListener("input", render);
        render();
      })();

      // ---------- Templates panel: Recently used, Suggested, More templates ----------
      const tplBox = document.getElementById("drawer-tpl-sections");
      const tplSearch = document.getElementById("drawer-tpl-search");
      const drawerEl = document.getElementById("editor-drawer");
      const MAIN_SIZES = ["poster", "slide", "square", "story", "certificate"];
      const CHUNK = 20;
      let activeTplChip = "all";
      let moreObserver = null;
      let recentSection = null;

      // Two columns; each new card goes into the shorter column, so cards of different shapes pack neatly.
      function makeMasonry() {
        const wrap = el("div", "tpl-masonry");
        const cols = [el("div", "tpl-col"), el("div", "tpl-col")];
        const heights = [0, 0];
        cols.forEach(function (c) { wrap.appendChild(c); });
        wrap.addCard = function (card, t) {
          const p = findPreset(t.size);
          const i = heights[0] <= heights[1] ? 0 : 1;
          cols[i].appendChild(card);
          heights[i] += p.height / p.width + 0.1;
        };
        return wrap;
      }

      function makeTplCard(t, prefix) {
        const p = findPreset(t.size);
        const card = el("button", "drawer-tpl-card");
        card.type = "button";
        card.title = t.name + " \u00B7 " + p.name;
        card.setAttribute("aria-label", "Use template " + t.name);
        card.innerHTML = templateSVG(t, prefix);
        card.appendChild(el("span", "drawer-tpl-name", t.name));
        card.addEventListener("click", function () { loadTemplate(t); });
        return card;
      }

      function sectionHead(title, extra) {
        const head = el("div", "tpl-section-head");
        head.appendChild(el("h2", "drawer-heading", title));
        if (extra) head.appendChild(extra);
        return head;
      }

      function buildRecentSection() {
        const ids = getRecentIds().slice(0, 6);
        if (!ids.length) return null;
        const sec = el("section", "tpl-section tpl-recent");
        const clear = el("button", "tpl-clear-btn", "Clear");
        clear.type = "button";
        clear.addEventListener("click", function () {
          saveRecentIds([]);
          refreshRecent();
        });
        sec.appendChild(sectionHead("Recently used", clear));
        const grid = makeMasonry();
        ids.forEach(function (id) {
          const t = ALL_TEMPLATES.find(function (x) { return x.id === id; });
          if (t) grid.addCard(makeTplCard(t, "r-"), t);
        });
        sec.appendChild(grid);
        return sec;
      }

      // Only the "Recently used" block is rebuilt when you pick a template, so the rest does not jump around.
      function refreshRecent() {
        if (!tplBox || isFiltering()) return;
        const fresh = buildRecentSection();
        if (recentSection) recentSection.remove();
        recentSection = fresh;
        if (fresh) tplBox.insertBefore(fresh, tplBox.firstChild);
      }

      function suggestedFor(recentIds) {
        const recentSet = {};
        recentIds.forEach(function (id) { recentSet[id] = true; });
        const recentSizes = {};
        recentIds.forEach(function (id) {
          const t = ALL_TEMPLATES.find(function (x) { return x.id === id; });
          if (t) recentSizes[t.size] = true;
        });
        const lastT = recentIds.length ? ALL_TEMPLATES.find(function (x) { return x.id === recentIds[0]; }) : null;
        const here = PRESETS.find(function (p) {
          return p.width === currentSize.width && p.height === currentSize.height;
        });
        const baseSize = lastT ? lastT.size : here ? here.id : DEFAULT_PRESET_ID;

        return ALL_TEMPLATES
          .map(function (t, i) {
            let score = 0;
            if (t.size === baseSize) score += 3;
            if (recentSizes[t.size]) score += 1;
            if (t.hot) score += 1;
            return { t: t, score: score, i: i };
          })
          .filter(function (x) { return !recentSet[x.t.id]; })
          .sort(function (a, b) { return b.score - a.score || a.i - b.i; })
          .slice(0, 6)
          .map(function (x) { return x.t; });
      }

      function isFiltering() {
        return activeTplChip !== "all" || (tplSearch && tplSearch.value.trim() !== "");
      }

      function matchesFilter(t) {
        const q = (tplSearch ? tplSearch.value : "").trim().toLowerCase();
        const p = findPreset(t.size);
        const chipOk = activeTplChip === "all" ||
          (activeTplChip === "other" ? MAIN_SIZES.indexOf(t.size) === -1 : t.size === activeTplChip);
        const qOk = !q || (t.name + " " + p.name + " " + t.size + " " + p.width + " " + p.height).toLowerCase().includes(q);
        return chipOk && qOk;
      }

      // Adds templates a few at a time while you scroll, so the panel opens fast.
      function fillLazily(grid, list, prefix) {
        let shown = 0;
        const sentinel = el("div", "tpl-sentinel");
        function addMore() {
          list.slice(shown, shown + CHUNK).forEach(function (t) { grid.addCard(makeTplCard(t, prefix), t); });
          shown += CHUNK;
          if (shown >= list.length) {
            if (moreObserver) moreObserver.disconnect();
            sentinel.remove();
          }
        }
        grid.parentNode.appendChild(sentinel);
        addMore();
        if (shown < list.length) {
          if ("IntersectionObserver" in window) {
            moreObserver = new IntersectionObserver(function (entries) {
              if (entries[0].isIntersecting) addMore();
            }, { root: drawerEl, rootMargin: "300px" });
            moreObserver.observe(sentinel);
          } else {
            while (shown < list.length) addMore();
          }
        }
      }

      function renderTemplatePanel() {
        if (!tplBox) return;
        if (moreObserver) { moreObserver.disconnect(); moreObserver = null; }
        tplBox.innerHTML = "";
        recentSection = null;

        if (isFiltering()) {
          const results = ALL_TEMPLATES.filter(matchesFilter);
          const sec = el("section", "tpl-section");
          sec.appendChild(sectionHead(results.length ? "Results (" + results.length + ")" : "No templates found"));
          if (!results.length) {
            sec.appendChild(el("p", "placeholder-note", "Try \"poster\", \"slide\" or \"school\"."));
          } else {
            const grid = makeMasonry();
            sec.appendChild(grid);
            tplBox.appendChild(sec);
            fillLazily(grid, results, "x-");
            return;
          }
          tplBox.appendChild(sec);
          return;
        }

        // 1. Recently used (templates you opened from the homepage or picked here)
        recentSection = buildRecentSection();
        if (recentSection) tplBox.appendChild(recentSection);

        // 2. Suggested templates
        const recentIds = getRecentIds().slice(0, 6);
        const suggested = suggestedFor(recentIds);
        const sugSec = el("section", "tpl-section");
        sugSec.appendChild(sectionHead("Suggested templates"));
        const sugGrid = makeMasonry();
        suggested.forEach(function (t) { sugGrid.addCard(makeTplCard(t, "s-"), t); });
        sugSec.appendChild(sugGrid);
        tplBox.appendChild(sugSec);

        // 3. More templates (everything else, scroll to load)
        const used = {};
        recentIds.concat(suggested.map(function (t) { return t.id; })).forEach(function (id) { used[id] = true; });
        const rest = ALL_TEMPLATES.filter(function (t) { return !used[t.id]; });
        const moreSec = el("section", "tpl-section");
        moreSec.appendChild(sectionHead("More templates"));
        const moreGrid = makeMasonry();
        moreSec.appendChild(moreGrid);
        tplBox.appendChild(moreSec);
        fillLazily(moreGrid, rest, "m-");
      }

      renderTemplatePanel();

      document.querySelectorAll("[data-tpl-chip]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          activeTplChip = chip.dataset.tplChip;
          document.querySelectorAll("[data-tpl-chip]").forEach(function (c) {
            c.classList.toggle("is-active", c === chip);
          });
          if (drawerEl) drawerEl.scrollTop = 0;
          renderTemplatePanel();
        });
      });
      tplSearch?.addEventListener("input", function () {
        if (drawerEl) drawerEl.scrollTop = 0;
        renderTemplatePanel();
      });
      window.addEventListener("rear-template-used", refreshRecent);

      /* =======================================================
         PROJECTS DRAWER: search, workspace selector, All / Designs / Folders
         tabs and a 2-column grid of design cards. Clicking a card sets the
         canvas size, background and starter layout with your own
         applySize(), applyBackground(), clearCanvasItems() and
         drawTemplateElement().
         ======================================================= */
      const STUDIO_PROJECTS = [
        { id: "untitled", title: "Untitled Design", sub: "Presentation", kind: "Presentation",
          w: 1280, h: 720, bg: "#ffffff", els: [] },
        { id: "public-price", title: "Public Price Transparency", sub: "3456 x 4608 px", kind: "Poster",
          w: 3456, h: 4608, bg: "#fdf3e3",
          els: [
            { k: "r", x: 0, y: 0, w: 1, h: .2, f: "#b45309" },
            { k: "t", x: .07, y: .09, s: .07, f: "#ffffff", v: "PUBLIC PRICE" },
            { k: "t", x: .07, y: .16, s: .07, f: "#fde68a", v: "TRANSPARENCY" },
            { k: "r", x: .07, y: .27, w: .41, h: .2, f: "#fde68a", rx: .02 },
            { k: "r", x: .52, y: .27, w: .41, h: .2, f: "#fed7aa", rx: .02 },
            { k: "t", x: .1, y: .35, s: .035, f: "#7c2d12", v: "Know the cost" },
            { k: "t", x: .55, y: .35, s: .035, f: "#7c2d12", v: "Compare prices" },
            { k: "r", x: .07, y: .53, w: .86, h: .3, f: "#ffffff", rx: .02 },
            { k: "t", x: .1, y: .62, s: .03, f: "#7c2d12", v: "Clear prices for every service", b: 0 },
            { k: "c", x: .88, y: .94, r: .06, f: "#b45309", o: .25 }
          ] },
        { id: "blue-white", title: "Blue and White Modern Poster", sub: "A1 (Portrait)", kind: "A1 poster",
          w: 1684, h: 2384, bg: "#ffffff",
          els: [
            { k: "r", x: 0, y: 0, w: 1, h: .34, f: "#1d5fd6" },
            { k: "c", x: .86, y: .1, r: .2, f: "#ffffff", o: .12 },
            { k: "c", x: .1, y: .34, r: .08, f: "#ffc83d" },
            { k: "t", x: .08, y: .16, s: .1, f: "#ffffff", v: "MODERN" },
            { k: "t", x: .08, y: .24, s: .045, f: "#dbe8ff", v: "Blue and white layout", b: 0 },
            { k: "r", x: .08, y: .45, w: .84, h: .012, f: "#1d5fd6" },
            { k: "t", x: .08, y: .55, s: .05, f: "#0b2a5b", v: "Key ideas" },
            { k: "r", x: .08, y: .6, w: .84, h: .1, f: "#e8f1ff", rx: .01 },
            { k: "r", x: .08, y: .74, w: .84, h: .1, f: "#e8f1ff", rx: .01 },
            { k: "r", x: .08, y: .88, w: .84, h: .08, f: "#e8f1ff", rx: .01 }
          ] },
        { id: "cream-green", title: "Cream Green Vintage Presentation", sub: "Presentation", kind: "Presentation",
          w: 1280, h: 720, bg: "#f4ead0",
          els: [
            { k: "c", x: .08, y: .12, r: .12, f: "#7a9a5b", o: .55 },
            { k: "c", x: .93, y: .88, r: .16, f: "#7a9a5b", o: .45 },
            { k: "s", x: .9, y: .15, r: .05, f: "#c2410c", o: .8 },
            { k: "t", x: .5, y: .42, s: .085, a: "m", f: "#c2410c", v: "ASSURANCE" },
            { k: "t", x: .5, y: .55, s: .035, a: "m", f: "#5b6b3a", v: "ON" },
            { k: "t", x: .5, y: .7, s: .085, a: "m", f: "#c2410c", v: "SALVATION" }
          ] },
        { id: "science-fair", title: "Science Fair Poster", sub: "Poster", kind: "Poster",
          w: 1200, h: 1600, bg: ["#0b2a5b", "#2f7bff"],
          els: [
            { k: "c", x: .8, y: .18, r: .22, f: "#ffc83d", o: .9 },
            { k: "s", x: .8, y: .18, r: .12, f: "#ffffff" },
            { k: "t", x: .1, y: .6, s: .11, f: "#ffffff", v: "SCIENCE" },
            { k: "t", x: .1, y: .7, s: .11, f: "#ffc83d", v: "FAIR" },
            { k: "t", x: .1, y: .84, s: .04, f: "#dbe8ff", v: "Friday at the school gym", b: 0 }
          ] },
        { id: "daily-quote", title: "Daily Quote", sub: "Instagram Post", kind: "Instagram post",
          w: 1080, h: 1080, bg: "#ffc83d",
          els: [
            { k: "c", x: .85, y: .15, r: .28, f: "#1d5fd6" },
            { k: "t", x: .1, y: .5, s: .1, f: "#0b2a5b", v: "Dream big," },
            { k: "t", x: .1, y: .64, s: .1, f: "#0b2a5b", v: "start small." },
            { k: "t", x: .1, y: .88, s: .04, f: "#0b2a5b", v: "@yourclub", b: 0 }
          ] },
        { id: "class-report", title: "Class Report Cover", sub: "A4 (Portrait)", kind: "A4 document",
          w: 794, h: 1123, bg: "#f3f7ff",
          els: [
            { k: "r", x: 0, y: 0, w: 1, h: .3, f: "#1d5fd6" },
            { k: "t", x: .08, y: .17, s: .1, f: "#ffffff", v: "Class" },
            { k: "t", x: .08, y: .25, s: .1, f: "#ffc83d", v: "Report" },
            { k: "c", x: .85, y: .78, r: .2, f: "#1d5fd6", o: .12 },
            { k: "r", x: .08, y: .5, w: .5, h: .012, f: "#1d5fd6" },
            { k: "t", x: .08, y: .6, s: .045, f: "#0b2a5b", v: "Subject: Science" },
            { k: "t", x: .08, y: .67, s: .035, f: "#4f5f7d", v: "Name, class and date", b: 0 }
          ] },
        { id: "thank-you", title: "Thank You Slide", sub: "Presentation", kind: "Presentation",
          w: 1920, h: 1080, bg: ["#1d5fd6", "#0b2a5b"],
          els: [
            { k: "c", x: .15, y: .3, r: .3, f: "#ffffff", o: .08 },
            { k: "s", x: .85, y: .7, r: .1, f: "#ffc83d" },
            { k: "t", x: .5, y: .5, s: .09, a: "m", f: "#ffffff", v: "Thank you" },
            { k: "t", x: .5, y: .62, s: .03, a: "m", f: "#dbe8ff", v: "Questions?", b: 0 }
          ] }
      ];

      const STUDIO_FOLDERS = [
        { id: "school", name: "School projects", ids: ["public-price", "cream-green", "class-report", "science-fair"] },
        { id: "social", name: "Social posts", ids: ["daily-quote", "blue-white"] },
        { id: "decks", name: "Presentations", ids: ["untitled", "cream-green", "thank-you"] }
      ];

      const FOLDER_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true"><path class="back" d="M6 14a4 4 0 0 1 4-4h14l6 6h24a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z"/><path class="front" d="M6 24a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z"/></svg>';

      function studioProject(id) {
        return STUDIO_PROJECTS.find(function (p) { return p.id === id; });
      }

      // small picture of a design (uses your templateSVG; w/h replace the preset size)
      function studioArt(p, prefix) {
        return templateSVG({ id: p.id, name: p.title, w: p.w, h: p.h, bg: p.bg, els: p.els }, prefix);
      }

      (function initProjectsDrawer() {
        const list = byId("drawer-project-list");
        const folderGrid = byId("pj-folder-grid");
        const search = byId("drawer-project-search");
        if (!list || !folderGrid || !search) return;

        const designsSec = byId("pj-designs");
        const foldersSec = byId("pj-folders");
        const seeAll = byId("pj-see-all");
        const emptyNote = byId("pj-empty");
        const trail = byId("pj-trail");
        const trailName = byId("pj-trail-name");
        const wsBtn = byId("pj-workspace-btn");
        const wsMenu = byId("pj-workspace-menu");
        const wsLabel = byId("pj-workspace-label");
        const tabs = Array.from(document.querySelectorAll("[data-proj-tab]"));
        const PREVIEW_LIMIT = 4;
        const RECENT_KEY = "rear-recent-projects";

        let tab = "all", scope = "all", folder = null, showAll = false, currentId = null, sortMode = "modified";

        function loadRecent() {
          try {
            return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]").filter(function (id) { return !!studioProject(id); });
          } catch (e) { return []; }
        }
        function pushRecent(id) {
          try {
            localStorage.setItem(RECENT_KEY, JSON.stringify([id].concat(loadRecent().filter(function (x) { return x !== id; })).slice(0, 8)));
          } catch (e) {}
        }

        // put one design on the canvas: size, background and starter layout
        function openProject(p) {
          applySize(p.w, p.h, p.kind);

          if (Array.isArray(p.bg)) {
            background.mode = "gradient";
            background.color = p.bg[0];
            background.color2 = p.bg[1];
            background.direction = "diagonal";
          } else {
            background.mode = "solid";
            background.color = p.bg;
          }
          colorInput.value = background.color;
          color2Input.value = background.color2;
          directionInput.value = background.direction;
          applyBackground();

          pattern.type = "none";
          renderPattern();

          clearCanvasItems();
          p.els.forEach(function (e) { drawTemplateElement(e, p.w, p.h); });

          const titleInput = byId("design-title-input");
          if (titleInput) titleInput.value = p.title;

          currentId = p.id;
          pushRecent(p.id);
          render();

          // on phones the canvas sits below the panel, so bring it into view
          if (window.matchMedia("(max-width: 900px)").matches) {
            const stage = document.querySelector(".stage-area");
            if (stage && stage.scrollIntoView) stage.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }

        function designCard(p) {
          const b = el("button", "pj-card" + (p.id === currentId ? " is-current" : ""));
          b.type = "button";
          b.dataset.id = p.id;
          b.setAttribute("aria-label", "Open " + p.title + ", " + p.sub);
          const thumb = el("span", "pj-thumb");
          thumb.innerHTML = studioArt(p, "pj-");
          const t = el("span", "pj-card-title", p.title);
          t.title = p.title;
          b.appendChild(thumb);
          b.appendChild(t);
          b.appendChild(el("span", "pj-card-sub", p.sub));
          b.addEventListener("click", function () { openProject(p); });
          return b;
        }

        function folderCard(f) {
          const b = el("button", "pj-card");
          b.type = "button";
          const thumb = el("span", "pj-thumb");
          thumb.innerHTML = '<span class="pj-folder-art">' + FOLDER_SVG + "</span>";
          const t = el("span", "pj-card-title", f.name);
          t.title = f.name;
          b.appendChild(thumb);
          b.appendChild(t);
          b.appendChild(el("span", "pj-card-sub", f.ids.length + (f.ids.length === 1 ? " design" : " designs")));
          b.addEventListener("click", function () {
            folder = f;
            search.value = "";
            render();
          });
          return b;
        }

        function matches(p, q) {
          return !q || (p.title + " " + p.sub + " " + p.kind).toLowerCase().indexOf(q) !== -1;
        }

        function render() {
          const q = search.value.trim().toLowerCase();
          const inFolder = !!folder;

          let designs = inFolder ? folder.ids.map(studioProject) : STUDIO_PROJECTS.slice();
          if (scope === "recent") {
            const pool = designs;
            designs = loadRecent().map(studioProject).filter(function (p) { return pool.indexOf(p) !== -1; });
          }
          designs = designs.filter(function (p) { return matches(p, q); });
          designs.sort(function(a,b){ if(sortMode==="alpha")return a.title.localeCompare(b.title); if(sortMode==="newest")return (b.created||b.updated||0)-(a.created||a.updated||0); return (b.updated||0)-(a.updated||0); });

          const folders = (inFolder || scope === "recent") ? [] : STUDIO_FOLDERS.filter(function (f) {
            return !q || f.name.toLowerCase().indexOf(q) !== -1;
          });

          const wantDesigns = inFolder || tab !== "folders";
          const wantFolders = !inFolder && tab !== "designs";
          const limited = !inFolder && tab === "all" && !q && !showAll && scope === "all";
          const shown = limited ? designs.slice(0, PREVIEW_LIMIT) : designs;

          list.innerHTML = "";
          shown.forEach(function (p) { list.appendChild(designCard(p)); });
          folderGrid.innerHTML = "";
          folders.forEach(function (f) { folderGrid.appendChild(folderCard(f)); });

          seeAll.hidden = !(limited && designs.length > PREVIEW_LIMIT);
          trail.hidden = !inFolder;
          if (inFolder) trailName.textContent = folder.name;
          designsSec.hidden = !(wantDesigns && shown.length);
          foldersSec.hidden = !(wantFolders && folders.length);

          const nothing = designsSec.hidden && foldersSec.hidden;
          emptyNote.hidden = !nothing;
          if (nothing) {
            emptyNote.textContent = (scope === "recent" && !q)
              ? "You haven't opened any designs yet."
              : "No projects match your search.";
          }
        }

        function setTab(name) {
          tab = name;
          folder = null;
          showAll = false;
          tabs.forEach(function (t) {
            const on = t.dataset.projTab === name;
            t.classList.toggle("is-active", on);
            t.setAttribute("aria-selected", String(on));
          });
          render();
        }

        tabs.forEach(function (t) {
          t.addEventListener("click", function () { setTab(t.dataset.projTab); });
        });
        seeAll.addEventListener("click", function () { setTab("designs"); });
        byId("pj-trail-back").addEventListener("click", function () { folder = null; render(); });
        search.addEventListener("input", render);
        const sortSelect=byId("pj-sort"); if(sortSelect) sortSelect.addEventListener("change",function(){sortMode=sortSelect.value;render();});
        const newProject=byId("pj-new-project"); if(newProject) newProject.addEventListener("click",function(){document.dispatchEvent(new CustomEvent("rear-new-blank-project"));});

        // workspace dropdown
        function closeMenu() {
          wsMenu.hidden = true;
          wsBtn.setAttribute("aria-expanded", "false");
        }
        wsBtn.addEventListener("click", function () {
          const open = wsMenu.hidden;
          wsMenu.hidden = !open;
          wsBtn.setAttribute("aria-expanded", String(open));
        });
        wsMenu.querySelectorAll("[data-pj-scope]").forEach(function (opt) {
          opt.addEventListener("click", function () {
            scope = opt.dataset.pjScope;
            folder = null;
            wsLabel.textContent = opt.textContent;
            wsMenu.querySelectorAll("[data-pj-scope]").forEach(function (o) {
              o.setAttribute("aria-selected", String(o === opt));
            });
            closeMenu();
            render();
          });
        });
        document.addEventListener("click", function (e) {
          if (!wsMenu.hidden && !wsMenu.contains(e.target) && !wsBtn.contains(e.target)) closeMenu();
        });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && !wsMenu.hidden) { closeMenu(); wsBtn.focus(); }
        });

        render();
      })();

      /* =======================================================
         TEXT DRAWER: search, text box, default styles, page numbers,
         font combinations and the font library.
         Uses: insertText, addText, addTextBox, startTextEdit, select, selection,
         FONTS, pp, tb, applyTransform, drawSelection, syncPanel.
         ======================================================= */
      (function initTextDrawer() {
        const view = document.querySelector('[data-drawer-view="text"]');
        if (!view) return;
        const searchInput = byId("drawer-text-search");
        const comboGrid = byId("font-combo-grid");
        const fontList = byId("font-family-list");
        const brandList = byId("brand-font-list");
        const brandSection = byId("txt-brand-section");
        const brandNote = byId("txt-brand-note");
        const emptyNote = byId("txt-empty");
        const applyBar = byId("txt-apply-bar");
        let textMode = "insert";

        function fontValue(label) {
          const f = FONTS.find(function (x) { return x.label === label; });
          return f ? f.value : FONTS[0].value;
        }

        const COMBOS = [
          { name: "Modern Bold",       head: ["Montserrat", 800],       sub: ["Poppins", 400],       line: "Clean and confident" },
          { name: "Elegant Serif",     head: ["Playfair Display", 700], sub: ["Lora", 400],          line: "Timeless and refined" },
          { name: "Script Signature",  head: ["Pacifico", 400],         sub: ["Raleway", 400],       line: "Add a personal touch" },
          { name: "Tech Mono",         head: ["Space Mono", 700],       sub: ["Courier New", 400],   line: "console.log(ideas)" },
          { name: "Editorial Classic", head: ["Merriweather", 700],     sub: ["Roboto Slab", 400],   line: "Stories worth reading" },
          { name: "Minimal Sans",      head: ["Raleway", 600],          sub: ["Montserrat", 400],    line: "Simple, calm, clear" },
          { name: "Retro Display",     head: ["Bebas Neue", 400],       sub: ["Oswald", 400],        line: "Big. Loud. Memorable." },
          { name: "Handwritten Note",  head: ["Dancing Script", 700],   sub: ["Lora", 400, "italic"], line: "A little note for you" },
          { name: "Poster Impact",     head: ["Impact", 400],           sub: ["Oswald", 400],        line: "Make it unmissable" },
          { name: "Clean Geometric",   head: ["Poppins", 700],          sub: ["Poppins", 400],       line: "Rounded and friendly" },
          { name: "Luxury Title",      head: ["Cinzel", 700],           sub: ["Playfair Display", 400], line: "Quietly premium" },
          { name: "Playful Cursive",   head: ["Lobster", 400],          sub: ["Dancing Script", 400], line: "Fun with every word" }
        ];

        /* ---- what a click does: apply to the selected text, or insert new text ---- */
        function applyTargets() {
          if (textMode !== "apply") return [];
          return selection.filter(function (n) { return n.isConnected && isText(n) && !isLocked(n); });
        }

        function restyle(targets, spec) {
          targets.forEach(function (n) {
            n.setAttribute("font-family", spec.family);
            if (spec.weight) n.setAttribute("font-weight", spec.weight);
            if (spec.style) n.setAttribute("font-style", spec.style === "italic" ? "italic" : "normal");
            applyTransform(n);
          });
          drawSelection();
          syncPanel();
          whenFontReady(spec.family, spec.weight, spec.style, function () {
            targets.forEach(function (n) { if (n.isConnected) applyTransform(n); });
            drawSelection();
          });
        }

        function useCombo(c) {
          const family = fontValue(c.head[0]);
          const targets = applyTargets();
          if (targets.length) { restyle(targets, { family: family, weight: c.head[1], style: "normal" }); return; }
          const main = insertText({ text: c.name, family: family, weight: c.head[1], scale: 0.075 });
          insertText({
            text: c.line, family: fontValue(c.sub[0]), weight: c.sub[1], style: c.sub[2], scale: 0.04,
            x: num(main.getAttribute("x"), currentSize.width / 2),
            y: num(main.getAttribute("y"), 0) + currentSize.height * 0.09
          });
          select(main);
          startTextEdit(main, true);
        }

        function useFont(f) {
          const targets = applyTargets();
          if (targets.length) { restyle(targets, { family: f.value }); return; }
          const node = insertText({ text: "Your text here", family: f.value, weight: 400, scale: 0.06 });
          select(node);
          startTextEdit(node, true);
        }

        /* ---- cards ---- */
        function makeComboCard(c) {
          const b = el("button", "font-combo-card");
          b.type = "button";
          b.dataset.search = (c.name + " " + c.head[0] + " " + c.sub[0] + " " + c.line + " font combination pair").toLowerCase();
          const t = el("span", "fc-title", c.name);
          t.style.fontFamily = fontValue(c.head[0]);
          t.style.fontWeight = c.head[1];
          const s = el("span", "fc-sub", c.line);
          s.style.fontFamily = fontValue(c.sub[0]);
          s.style.fontWeight = c.sub[1];
          if (c.sub[2]) s.style.fontStyle = c.sub[2];
          b.appendChild(t);
          b.appendChild(s);
          b.appendChild(el("span", "fc-meta", c.head[0] + " + " + c.sub[0]));
          b.addEventListener("click", function () { useCombo(c); });
          return b;
        }

        function makeFontRow(f) {
          const b = el("button", "font-row");
          b.type = "button";
          b.dataset.search = (f.label + " " + (f.kind || "") + " font family").toLowerCase();
          const n = el("span", "font-row-name", f.label);
          n.style.fontFamily = f.value;
          b.appendChild(n);
          b.appendChild(el("span", "font-row-kind", f.kind || ""));
          b.addEventListener("click", function () { useFont(f); });
          return b;
        }

        COMBOS.forEach(function (c) { comboGrid.appendChild(makeComboCard(c)); });
        FONTS.forEach(function (f) { fontList.appendChild(makeFontRow(f)); });

        /* ---- search: filters text styles, combinations and fonts as you type ---- */
        function runSearch() {
          const words = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
          view.querySelectorAll("[data-search]").forEach(function (n) {
            n.hidden = words.length > 0 && !words.every(function (w) { return n.dataset.search.indexOf(w) !== -1; });
          });
          let any = false;
          view.querySelectorAll("[data-txt-section]").forEach(function (sec) {
            const visible = Array.prototype.some.call(sec.querySelectorAll("[data-search]"), function (n) { return !n.hidden; });
            sec.hidden = !visible;
            if (visible) any = true;
          });
          emptyNote.hidden = any;
        }
        searchInput.addEventListener("input", runSearch);

        /* ---- insert new / apply to selected text ---- */
        function paintMode() {
          applyBar.querySelectorAll("[data-txt-mode]").forEach(function (b) {
            b.classList.toggle("is-active", b.dataset.txtMode === textMode);
          });
        }
        applyBar.querySelectorAll("[data-txt-mode]").forEach(function (b) {
          b.addEventListener("click", function () { textMode = b.dataset.txtMode; paintMode(); });
        });
        document.addEventListener("rear-selection", function () {
          applyBar.hidden = !selection.some(function (n) { return isText(n) && !isLocked(n); });
        });

        /* ---- main buttons ---- */
        byId("btn-add-text-box").addEventListener("click", addTextBox);

        const MAGIC = [
          "Big ideas start here", "Learn. Create. Share.", "Make today count", "Welcome to our project",
          "Think bold. Design bolder.", "Made by students, for students", "Keep it simple. Make it shine.",
          "Facts, findings and the future", "Join us this Friday", "Thank you for listening!"
        ];
        let magicIndex = Math.floor(Math.random() * MAGIC.length);
        byId("btn-magic-write").addEventListener("click", function () {
          magicIndex = (magicIndex + 1) % MAGIC.length;
          const node = insertText({ text: MAGIC[magicIndex], family: fontValue("Poppins"), weight: 700, scale: 0.07 });
          select(node);
          startTextEdit(node, true);
        });

        byId("btn-add-pagenum").addEventListener("click", function () {
          const active = document.querySelector(".page-thumb.is-active .page-thumb-num");
          const label = active ? active.textContent.trim() : "1";
          const node = insertText({ text: label || "1", anchor: "end", y: currentSize.height * 0.94, scale: 0.035, weight: 700 });
          select(node);
        });

        /* ---- brand fonts: upload your own .ttf / .otf / .woff / .woff2 ---- */
        const brandBtn = byId("btn-brand-fonts");
        const brandInput = byId("brand-font-input");

        function brandMessage(text) {
          brandNote.textContent = text;
          brandNote.hidden = false;
        }

        function registerFont(f) {
          FONTS.push(f);
          pp.font.appendChild(new Option(f.label, f.value));
          if (tb.font) tb.font.appendChild(new Option(f.label, f.value));
          brandList.appendChild(makeFontRow(f));
          brandSection.hidden = false;
          runSearch();
        }

        brandBtn.addEventListener("click", function () { brandInput.click(); });
        brandInput.addEventListener("change", function () {
          Array.prototype.forEach.call(brandInput.files, function (file) {
            if (!/\.(ttf|otf|woff2?)$/i.test(file.name)) { brandMessage("Use a .ttf, .otf, .woff or .woff2 font file."); return; }
            const name = file.name.replace(/\.[^.]+$/, "").replace(/[_'"-]+/g, " ").trim() || "Brand font";
            if (FONTS.some(function (f) { return f.label.toLowerCase() === name.toLowerCase(); })) {
              brandMessage(name + " is already in your fonts.");
              return;
            }
            const reader = new FileReader();
            reader.onload = function () {
              const face = new FontFace(name, "url(" + reader.result + ")");
              face.load().then(function (loaded) {
                document.fonts.add(loaded);
                registerFont({ label: name, value: "'" + name + "', sans-serif", kind: "Brand font", brand: reader.result });
                brandMessage("Added " + name + " to your brand fonts.");
              }, function () { brandMessage("Could not read " + file.name + "."); });
            };
            reader.readAsDataURL(file);
          });
          brandInput.value = "";
        });
      })();

      /* =======================================================
         UPLOADS DRAWER: upload files, record yourself, Images / Designs /
         Folders / Files tabs, search and click-to-place.
         Uses: svgEl, canvas, selectionBox, select, currentSize,
         STUDIO_PROJECTS, studioArt, templateSVG, el, byId.
         ======================================================= */
      (function initUploadsDrawer() {
        const input = byId("upload-image-input");
        const grid = byId("uploaded-media-grid");
        const search = byId("drawer-upload-search");
        if (!input || !grid || !search) return;

        const uploadBtn = byId("up-upload-btn");
        const moreBtn = byId("up-more-btn");
        const moreMenu = byId("up-more-menu");
        const banner = byId("up-banner");
        const emptyNote = byId("up-empty");
        const statusNote = byId("up-status");
        const tabs = Array.from(document.querySelectorAll("[data-upload-tab]"));

        const items = [];            // newest first: { kind: "images" | "files", name, ext, url, poster, nw, nh, tags, btn }
        let tab = "images", bannerDismissed = false, placedCount = 0, statusTimer = 0;

        function say(msg) {
          statusNote.textContent = msg;
          statusNote.hidden = false;
          clearTimeout(statusTimer);
          statusTimer = setTimeout(function () { statusNote.hidden = true; }, 5000);
        }

        /* ---------- putting things on the canvas ---------- */
        function nextOffset() {
          const m = Math.min(currentSize.width, currentSize.height);
          return (placedCount++ % 5) * m * 0.03;
        }

        function placeImage(url, nw, nh) {
          const W = currentSize.width, H = currentSize.height;
          const ratio = nw && nh ? nw / nh : 1;
          let w = W * 0.5, h = w / ratio;
          if (h > H * 0.5) { h = H * 0.5; w = h * ratio; }
          const off = nextOffset();
          const node = svgEl("image", {
            href: url,
            x: Math.round((W - w) / 2 + off),
            y: Math.round((H - h) / 2 + off),
            width: Math.round(w),
            height: Math.round(h),
            class: "canvas-item"
          });
          canvas.insertBefore(node, selectionBox);
          select(node);
        }

        function shorten(text, max) {
          return text.length > max ? text.slice(0, Math.max(1, max - 1)) + "\u2026" : text;
        }

        // a file card: blue extension tile + the file name
        function placeFileBadge(name, ext) {
          const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
          const bw = m * 0.5, bh = m * 0.15, off = nextOffset();
          const x = (W - bw) / 2 + off, y = (H - bh) / 2 + off;
          const font = "system-ui, -apple-system, Arial, sans-serif";
          const g = svgEl("g", { class: "canvas-item", "data-shape": "file-badge" });
          g.appendChild(svgEl("rect", { x: x, y: y, width: bw, height: bh, rx: bh * 0.14, fill: "#e8f1ff", stroke: "#1d5fd6", "stroke-width": Math.max(2, m * 0.003) }));
          g.appendChild(svgEl("rect", { x: x + bh * 0.14, y: y + bh * 0.14, width: bh * 0.72, height: bh * 0.72, rx: bh * 0.1, fill: "#1d5fd6" }));
          const extText = svgEl("text", { x: x + bh * 0.5, y: y + bh * 0.58, "text-anchor": "middle", "font-size": bh * 0.24, "font-weight": 800, fill: "#ffffff", "font-family": font });
          extText.textContent = (ext || "file").toUpperCase().slice(0, 4);
          g.appendChild(extText);
          const fs = bh * 0.2;
          const maxChars = Math.max(6, Math.floor((bw - bh * 1.1) / (fs * 0.58)));
          const nameText = svgEl("text", { x: x + bh * 1.0, y: y + bh * 0.57, "font-size": fs, "font-weight": 700, fill: "#0b2a5b", "font-family": font });
          nameText.textContent = shorten(name, maxChars);
          g.appendChild(nameText);
          canvas.insertBefore(g, selectionBox);
          select(g);
        }

        function placeItem(it) {
          if (it.pdf) { window.dispatchEvent(new CustomEvent("rear-open-pdf", { detail: it })); return; }
          if (it.video) { window.dispatchEvent(new CustomEvent("rear-place-video", { detail: { name: it.name, poster: it.poster } })); return; }
          if (it.kind === "images" || it.poster) placeImage(it.poster || it.url, it.nw, it.nh);
          else placeFileBadge(it.name, it.ext);
        }

        function placeDesign(p) {
          const svg = studioArt(p, "ins" + Date.now() + "-");
          placeImage("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg), p.w, p.h);
        }

        /* ---------- search tags (name, type and, for pictures, the main colour) ---------- */
        function colorWord(r, g, b) {
          const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
          if (mx < 55) return "black";
          if (mn > 215) return "white";
          if (d < 28) return "gray grey";
          let h;
          if (mx === r) h = ((g - b) / d + 6) % 6;
          else if (mx === g) h = (b - r) / d + 2;
          else h = (r - g) / d + 4;
          h *= 60;
          if (h < 15 || h >= 345) return "red";
          if (h < 40) return "orange";
          if (h < 65) return "yellow";
          if (h < 160) return "green";
          if (h < 200) return "teal cyan";
          if (h < 255) return "blue";
          if (h < 290) return "purple";
          return "pink";
        }

        function imageColor(img) {
          try {
            const c = document.createElement("canvas");
            c.width = c.height = 16;
            const cx = c.getContext("2d");
            cx.drawImage(img, 0, 0, 16, 16);
            const d = cx.getImageData(0, 0, 16, 16).data;
            let r = 0, g = 0, b = 0, n = 0;
            for (let i = 0; i < d.length; i += 4) {
              if (d[i + 3] < 20) continue;
              r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
            }
            return n ? colorWord(r / n, g / n, b / n) : "";
          } catch (e) { return ""; }
        }

        /* ---------- thumbnails ---------- */
        function makeThumb(it) {
          const b = el("button", "up-thumb");
          b.type = "button";
          b.title = it.name;
          b.setAttribute("aria-label", "Add " + it.name + " to the canvas");
          if (it.kind === "images" || it.poster) {
            const img = document.createElement("img");
            img.src = it.poster || it.url;
            img.alt = "";
            b.appendChild(img);
            if (it.poster) b.appendChild(el("span", "up-play", "\u25B6"));
          } else {
            const card = el("span", "up-file-card");
            if (it.thumb) { const pic = el("img", "up-pdf-thumb"); pic.alt = ""; pic.src = it.thumb; card.appendChild(pic); }
            card.appendChild(el("span", "up-file-ext", (it.ext || "file").toUpperCase().slice(0, 4)));
            card.appendChild(el("span", "up-file-name", it.name));
            if (it.pdf) card.appendChild(el("span", "up-pdf-count", it.pdf.pages + (it.pdf.pages === 1 ? " slide" : " slides")));
            b.appendChild(card);
          }
          b.addEventListener("click", function () { placeItem(it); });
          if (it.kind === "images" && !it.video) {          // drag a picture onto a photo frame
            b.draggable = true;
            b.addEventListener("dragstart", function (e) {
              window.__rearDrag = { url: it.url, w: it.nw, h: it.nh };
              e.dataTransfer.setData("application/x-rear-image", "1");
              e.dataTransfer.effectAllowed = "copy";
            });
            b.addEventListener("dragend", function () { window.__rearDrag = null; });
          }
          return b;
        }

        function addItem(it) {
          it.btn = makeThumb(it);
          items.unshift(it);
          window.dispatchEvent(new CustomEvent("rear-upload-added", { detail: it }));
          render();
        }

        window.__rearUploads = {
          say: say, addItem: addItem, refresh: function () { render(); },
          hasPdf: function (id) { return items.some(function (i) { return i.pdf && i.pdf.id === id; }); }
        };

        function matchesQuery(text, q) {
          return !q || text.toLowerCase().indexOf(q) !== -1;
        }

        function folderTile(name, count, target) {
          const b = el("button", "up-thumb up-folder");
          b.type = "button";
          b.innerHTML = FOLDER_SVG;
          b.appendChild(el("strong", "", name));
          b.appendChild(el("span", "", count + (count === 1 ? " item" : " items")));
          b.addEventListener("click", function () { setTab(target); });
          return b;
        }

        function render() {
          const q = search.value.trim().toLowerCase();
          grid.innerHTML = "";
          grid.classList.toggle("is-folders", tab === "folders");
          banner.hidden = bannerDismissed || tab !== "images";
          let shown = 0;

          if (tab === "images" || tab === "files") {
            items.forEach(function (it) {
              if (it.kind !== tab || !matchesQuery(it.tags, q)) return;
              grid.appendChild(it.btn);
              shown++;
            });
          } else if (tab === "designs") {
            STUDIO_PROJECTS.forEach(function (p) {
              if (!matchesQuery(p.title + " " + p.sub + " " + p.kind + " design", q)) return;
              const b = el("button", "up-thumb");
              b.type = "button";
              b.title = p.title;
              b.setAttribute("aria-label", "Add " + p.title + " to the canvas");
              b.innerHTML = studioArt(p, "up-");
              b.appendChild(el("span", "up-thumb-cap", p.title));
              b.addEventListener("click", function () { placeDesign(p); });
              grid.appendChild(b);
              shown++;
            });
          } else {
            const nImg = items.filter(function (i) { return i.kind === "images"; }).length;
            const nFile = items.length - nImg;
            [["Images", nImg, "images"], ["Designs", STUDIO_PROJECTS.length, "designs"], ["Files", nFile, "files"]].forEach(function (f) {
              if (!matchesQuery(f[0] + " folder", q)) return;
              grid.appendChild(folderTile(f[0], f[1], f[2]));
              shown++;
            });
          }

          emptyNote.hidden = shown > 0;
          if (!shown) {
            if (q) emptyNote.textContent = "Nothing matches \u201C" + search.value.trim() + "\u201D.";
            else if (tab === "files") emptyNote.textContent = "No files yet. Use Upload files to add PDFs, documents and more.";
            else emptyNote.textContent = "No images yet. Use Upload files to add pictures.";
          }
        }

        function setTab(name) {
          tab = name;
          tabs.forEach(function (t) {
            const on = t.dataset.uploadTab === name;
            t.classList.toggle("is-active", on);
            t.setAttribute("aria-selected", String(on));
          });
          render();
        }

        tabs.forEach(function (t) {
          t.addEventListener("click", function () { setTab(t.dataset.uploadTab); });
        });
        search.addEventListener("input", render);

        /* ---------- Upload files ---------- */
        function extOf(name) {
          const m = /\.([a-z0-9]+)$/i.exec(name);
          return m ? m[1].toLowerCase() : "";
        }

        function readVideo(file) {
          const v = document.createElement("video");
          const src = URL.createObjectURL(file);
          let done = false;
          v.muted = true; v.preload = "auto"; v.playsInline = true;
          function finish() {
            if (done) return;
            done = true;
            const w = v.videoWidth || 640, h = v.videoHeight || 360;
            const c = document.createElement("canvas");
            c.width = Math.min(w, 640); c.height = Math.round(c.width * h / w);
            let poster = null;
            try { c.getContext("2d").drawImage(v, 0, 0, c.width, c.height); poster = c.toDataURL("image/jpeg", 0.8); } catch (e) {}
            URL.revokeObjectURL(src);
            if (!poster) { say("Could not make a preview from " + file.name + "."); return; }
            const it = { kind: "images", video: true, name: file.name, ext: extOf(file.name), url: poster, poster: poster, nw: 16, nh: 9, tags: file.name + " video clip movie" };
            addItem(it);
            placeItem(it);
          }
          v.onloadeddata = function () { try { v.currentTime = Math.min(0.5, (v.duration || 1) / 2); } catch (e) { finish(); } };
          v.onseeked = finish;
          v.onerror = function () { URL.revokeObjectURL(src); say(file.name + " is not a video the browser can play."); };
          v.src = src;
        }

        function readFile(file) {
          if (extOf(file.name) === "pdf" || file.type === "application/pdf") {
            window.dispatchEvent(new CustomEvent("rear-import-pdf", { detail: { file: file } }));
            return;
          }
          if (file.type && file.type.indexOf("video/") === 0) { readVideo(file); return; }
          const isImage = (file.type && file.type.indexOf("image/") === 0) || extOf(file.name) === "svg";
          const ext = extOf(file.name);
          const base = file.name + " " + ext + " ";

          if (!isImage) {
            const it = { kind: "files", name: file.name, ext: ext, tags: base + "file document" };
            addItem(it);
            placeItem(it);
            return;
          }

          const reader = new FileReader();
          reader.onerror = function () { say("Could not read " + file.name + "."); };
          reader.onload = function (ev) {
            const url = ev.target && ev.target.result;
            if (!url) return;
            const img = new Image();
            img.onload = function () {
              const it = {
                kind: "images", name: file.name, ext: ext, url: url,
                nw: img.naturalWidth, nh: img.naturalHeight,
                tags: base + "image picture photo " + imageColor(img)
              };
              addItem(it);
              placeItem(it);
            };
            img.onerror = function () { say(file.name + " is not a picture the browser can show."); };
            img.src = url;
          };
          reader.readAsDataURL(file);
        }

        uploadBtn.addEventListener("click", function () { input.click(); });

        input.addEventListener("change", function () {
          const files = Array.from(input.files || []);
          input.value = "";                      // lets you pick the same file again later
          if (!files.length) return;
          const hasImage = files.some(function (f) { return (f.type && (f.type.indexOf("image/") === 0 || f.type.indexOf("video/") === 0)) || extOf(f.name) === "svg"; });
          search.value = "";
          setTab(hasImage ? "images" : "files");
          files.forEach(readFile);
        });

        /* ---------- "..." menu and the banner ---------- */
        function closeMore() {
          moreMenu.hidden = true;
          moreBtn.setAttribute("aria-expanded", "false");
        }
        moreBtn.addEventListener("click", function () {
          const open = moreMenu.hidden;
          moreMenu.hidden = !open;
          moreBtn.setAttribute("aria-expanded", String(open));
        });
        document.addEventListener("click", function (e) {
          if (!moreMenu.hidden && !moreMenu.contains(e.target) && !moreBtn.contains(e.target)) closeMore();
        });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && !moreMenu.hidden) { closeMore(); moreBtn.focus(); }
        });
        byId("up-menu-clear").addEventListener("click", function () {
          items.length = 0;
          closeMore();
          render();
          say("Uploads cleared. Anything already on the canvas stays there.");
        });
        byId("up-menu-banner").addEventListener("click", function () {
          bannerDismissed = false;
          closeMore();
          setTab("images");
        });
        byId("up-banner-close").addEventListener("click", function () {
          bannerDismissed = true;
          render();
        });

        /* ---------- Record yourself ---------- */
        const recBtn = byId("up-record-btn");
        const recBox = byId("up-record-box");
        const recVideo = byId("up-record-video");
        const recGo = byId("up-record-toggle");
        const recCancel = byId("up-record-cancel");
        let stream = null, recorder = null, chunks = [], recCount = 0;

        function stopStream() {
          if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
          stream = null;
          recVideo.srcObject = null;
        }

        function closeRecorder() {
          if (recorder && recorder.state !== "inactive") {
            recorder.onstop = null;
            try { recorder.stop(); } catch (e) {}
          }
          recorder = null;
          stopStream();
          recBox.hidden = true;
          recBtn.setAttribute("aria-expanded", "false");
          recGo.textContent = "Start recording";
          recGo.classList.remove("is-recording");
        }

        function finishRecording() {
          // the preview is still playing here, so grab one frame to use as the picture
          const c = document.createElement("canvas");
          c.width = recVideo.videoWidth || 640;
          c.height = recVideo.videoHeight || 480;
          let poster = "";
          try {
            const cx = c.getContext("2d");
            cx.translate(c.width, 0);
            cx.scale(-1, 1);
            cx.drawImage(recVideo, 0, 0, c.width, c.height);
            poster = c.toDataURL("image/jpeg", 0.85);
          } catch (e) {}
          const type = (recorder && recorder.mimeType) || "video/webm";
          const blob = new Blob(chunks, { type: type });
          const ext = type.indexOf("mp4") !== -1 ? "mp4" : "webm";
          const name = "recording-" + (++recCount) + "." + ext;
          closeRecorder();
          const it = {
            kind: "files", name: name, ext: ext, url: URL.createObjectURL(blob), poster: poster,
            nw: c.width, nh: c.height, tags: name + " " + ext + " recording video camera"
          };
          if (!poster) delete it.poster;
          addItem(it);
          setTab("files");
          placeItem(it);
        }

        recBtn.addEventListener("click", async function () {
          if (!recBox.hidden) { closeRecorder(); return; }
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
            say("Recording is not supported in this browser. Use Upload files instead.");
            return;
          }
          try {
            try { stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true }); }
            catch (e) { stream = await navigator.mediaDevices.getUserMedia({ video: true }); }
          } catch (err) {
            say("Could not open the camera. Check the browser's camera permission and try again.");
            return;
          }
          recVideo.srcObject = stream;
          recVideo.play().catch(function () {});
          recBox.hidden = false;
          recBtn.setAttribute("aria-expanded", "true");
        });

        recGo.addEventListener("click", function () {
          if (!stream) return;
          if (!recorder || recorder.state === "inactive") {
            chunks = [];
            try { recorder = new MediaRecorder(stream); }
            catch (e) { say("This browser cannot record from the camera."); closeRecorder(); return; }
            recorder.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
            recorder.onstop = finishRecording;
            recorder.start();
            recGo.textContent = "Stop and add";
            recGo.classList.add("is-recording");
          } else {
            recorder.stop();
          }
        });
        recCancel.addEventListener("click", closeRecorder);

        // leaving the Uploads panel switches the camera off
        window.addEventListener("rear-rail-change", function (e) {
          if (e.detail && e.detail.view !== "uploads") { closeRecorder(); closeMore(); }
        });

        render();
      })();

      /* =======================================================
         TOOLS FLOATING DOCK: Select, Draw, Shapes, Line, Sticky note,
         Text, Signature, Table. Select / Draw / Signature are modes that
         change how the canvas reacts to the pointer; the other five put
         something on the canvas straight away.
         Uses: svgEl, svgPoint, canvas, selectionBox, select, addShape,
         addTextBox, insertText, startTextEdit, currentSize.
         ======================================================= */
      (function initToolsDock() {
        const dock = byId("tools-dock");
        if (!dock) return;
        const buttons = Array.from(dock.querySelectorAll("[data-dock-tool]"));
        const SHAPE_CYCLE = ["rectangle", "circle", "triangle", "star", "heart", "hexagon"];
        const INK = {
          draw:      { color: "#1d5fd6", width: 0.008,  min: 4 },
          signature: { color: "#0b2a5b", width: 0.0035, min: 2.5 }
        };
        let mode = "select", shapeTurn = 0;
        let stroke = null;                       // the stroke being drawn right now
        let sigGroup = null, sigTime = 0;        // strokes of one signature are kept together

        function setActive(name) {
          buttons.forEach(function (b) {
            const on = b.dataset.dockTool === name;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-pressed", String(on));
          });
        }

        function setMode(next) {
          mode = next;
          const drawing = mode === "draw" || mode === "signature";
          document.body.classList.toggle("tool-draw", drawing);
          if (drawing) select(null);             // no handles in the way while drawing
          if (!drawing) { stroke = null; sigGroup = null; }
        }

        /* ---------- freehand drawing ---------- */
        function r1(v) { return Math.round(v * 10) / 10; }

        function pathData(pts) {
          if (pts.length === 1) return "M" + pts[0].x + " " + pts[0].y + " l0.01 0";
          let d = "M" + pts[0].x + " " + pts[0].y;
          for (let i = 1; i < pts.length - 1; i++) {
            const mx = r1((pts[i].x + pts[i + 1].x) / 2), my = r1((pts[i].y + pts[i + 1].y) / 2);
            d += " Q" + pts[i].x + " " + pts[i].y + " " + mx + " " + my;
          }
          const last = pts[pts.length - 1];
          return d + " L" + last.x + " " + last.y;
        }

        canvas.addEventListener("pointerdown", function (e) {
          if ((mode !== "draw" && mode !== "signature") || e.button > 0) return;
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();

          const cfg = INK[mode];
          const m = Math.min(currentSize.width, currentSize.height);
          const sw = Math.max(cfg.min, r1(m * cfg.width));
          const paint = { fill: "none", stroke: cfg.color, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round" };
          const path = svgEl("path", mode === "signature" ? { fill: "none" } : paint);
          let host;

          if (mode === "signature") {
            const reuse = sigGroup && sigGroup.isConnected && canvas.lastElementChild === sigGroup && Date.now() - sigTime < 1500;
            if (reuse) {
              host = sigGroup;
            } else {
              host = svgEl("g", Object.assign({ class: "canvas-item", "data-shape": "signature" }, paint));
              canvas.insertBefore(host, selectionBox);
              sigGroup = host;
            }
            host.appendChild(path);
          } else {
            path.setAttribute("class", "canvas-item");
            path.setAttribute("data-shape", "drawing");
            canvas.insertBefore(path, selectionBox);
          }

          const p = svgPoint(e);
          stroke = { path: path, pts: [{ x: r1(p.x), y: r1(p.y) }], id: e.pointerId };
          path.setAttribute("d", pathData(stroke.pts));
          try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        }, true);

        canvas.addEventListener("pointermove", function (e) {
          if (!stroke || e.pointerId !== stroke.id) return;
          const p = svgPoint(e), last = stroke.pts[stroke.pts.length - 1];
          if (Math.hypot(p.x - last.x, p.y - last.y) < 2) return;
          stroke.pts.push({ x: r1(p.x), y: r1(p.y) });
          stroke.path.setAttribute("d", pathData(stroke.pts));
        });

        function endStroke(e) {
          if (!stroke || e.pointerId !== stroke.id) return;
          try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
          if (mode === "signature") sigTime = Date.now();
          stroke = null;
        }
        canvas.addEventListener("pointerup", endStroke);
        canvas.addEventListener("pointercancel", endStroke);

        /* ---------- things that are placed straight away ---------- */
        function spot() {
          const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
          const count = canvas.querySelectorAll(".canvas-item").length;
          const step = ((count % 5) - 2) * m * 0.04;
          return { W: W, H: H, m: m, cx: W / 2 + step, cy: H / 2 + step };
        }

        function addLine() {
          const s = spot(), len = s.m * 0.4, th = Math.max(6, Math.round(s.m * 0.008));
          const node = svgEl("rect", {
            x: s.cx - len / 2, y: s.cy - th / 2, width: len, height: th, rx: th / 2,
            fill: "#0b2a5b", class: "canvas-item", "data-shape": "line"
          });
          canvas.insertBefore(node, selectionBox);
          select(node);
        }

        function addSticky() {
          const s = spot(), size = s.m * 0.28;
          const note = svgEl("rect", {
            x: s.cx - size / 2, y: s.cy - size / 2, width: size, height: size, rx: size * 0.03,
            fill: "#ffe27a", class: "canvas-item", "data-shape": "sticky"
          });
          canvas.insertBefore(note, selectionBox);
          const txt = insertText({ text: "Write a note", scale: 0.032, weight: 600, color: "#5b4300", anchor: "middle", x: s.cx, y: s.cy + s.m * 0.012 });
          select(txt);
          startTextEdit(txt, true);
        }

        function addTable() {
          const s = spot(), cols = 3, rows = 3, cw = s.m * 0.2, rh = s.m * 0.1;
          const x0 = s.cx - cols * cw / 2, y0 = s.cy - rows * rh / 2;
          const g = svgEl("g", {
            class: "canvas-item", "data-shape": "table",
            fill: "#ffffff", stroke: "#1d5fd6", "stroke-width": Math.max(2, Math.round(s.m * 0.004))
          });
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              g.appendChild(svgEl("rect", { x: x0 + c * cw, y: y0 + r * rh, width: cw, height: rh }));
            }
          }
          canvas.insertBefore(g, selectionBox);
          select(g);
        }

        const ACTIONS = {
          shapes: function () { addShape(SHAPE_CYCLE[shapeTurn++ % SHAPE_CYCLE.length]); },
          line: addLine,
          sticky: addSticky,
          text: addTextBox,
          table: addTable
        };

        buttons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            const name = btn.dataset.dockTool;
            setActive(name);
            setMode(name === "draw" || name === "signature" ? name : "select");
            if (ACTIONS[name]) ACTIONS[name]();
          });
        });

        function backToSelect() {
          setMode("select");
          setActive("select");
        }

        byId("close-tools-view").addEventListener("click", function () {
          showDrawerView(lastNonToolsView);
        });

        // leaving the Tools tab always puts the canvas back into normal select-and-move mode
        window.addEventListener("rear-rail-change", function (e) {
          if (e.detail && e.detail.view !== "tools") backToSelect();
        });

        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && (mode === "draw" || mode === "signature")) backToSelect();
        });
      })();

      /* =========================================================
         PAGES (live thumbnails), ACCOUNT SAVING, SHARE + ROLES
         Every page keeps its own size, background, pattern and items.
         The page on the canvas is copied into pages[] (snapshotCurrent)
         before you leave it, and drawn back by loadPage().
         ========================================================= */
      const pageStrip = document.querySelector(".page-strip");
      const addPageBtn = document.getElementById("add-page-btn");
      const pageCountReadout = document.getElementById("page-count-readout");
      const titleInput = byId("design-title-input");
      const saveStatus = byId("save-status");
      const bodyEl = document.body;
      const Auth = window.REARAuth;

      const DIRS = { diagonal: [0, 0, 1, 1], vertical: [0, 0, 0, 1], horizontal: [0, 0, 1, 0] };
      let pages = [];
      let pageIndex = 0;
      let suppressChange = 0;     // above 0 while the app itself is redrawing the canvas
      let thumbTimer = null;
      const ctx = { projectId: "", mode: "owner", noSave: false, dirty: false, shareKey: "", ownerName: "" };

      function newId(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
      function isReadOnly() { return ctx.mode === "viewer" || ctx.mode === "commenter"; }

      function makeBlankPage(size) {
        const s = size || currentSize;
        return {
          id: newId("pg"),
          size: { width: s.width, height: s.height, name: s.name || "Custom" },
          bg: { mode: "solid", color: "#ffffff", color2: "#2f7bff", direction: "diagonal" },
          pat: { type: "none", color: "#0b2a5b", opacity: 0.3 },
          items: "", filters: "", thumb: "", transition: "none"
        };
      }

      function layerNodes() {
        return Array.prototype.slice.call(canvas.querySelectorAll(":scope > :not(#canvas-defs):not(#canvas-bg):not(#canvas-pattern):not(#selection-box)"));
      }

      function snapshotCurrent() {
        const p = pages[pageIndex];
        if (!p) return;
        p.size = { width: currentSize.width, height: currentSize.height, name: currentSize.name || "Custom" };
        p.bg = Object.assign({}, background);
        p.pat = Object.assign({}, pattern);
        p.items = layerNodes().map(function (n) { return n.outerHTML; }).join("").replace(/visibility:\s*hidden;?/g, "");
        p.filters = Array.prototype.map.call(canvasDefs.querySelectorAll("filter[id^='shadow-']"), function (f) { return f.outerHTML; }).join("");
      }

      function parseInto(html, target, before) {
        if (!html) return;
        const tmp = document.createElementNS(SVG_NS, "svg");
        tmp.innerHTML = html;
        while (tmp.firstChild) target.insertBefore(tmp.firstChild, before || null);
      }

      function loadPage(p) {
        suppressChange++;
        select(null);
        clearCanvasItems();
        applySize(p.size.width, p.size.height, p.size.name || "Custom");
        Object.assign(background, p.bg);
        Object.assign(pattern, p.pat);
        colorInput.value = background.color;
        color2Input.value = background.color2;
        directionInput.value = background.direction;
        patternColorInput.value = pattern.color;
        opacityInput.value = Math.round(pattern.opacity * 100);
        applyBackground();
        renderPattern();
        parseInto(p.filters, canvasDefs, null);
        parseInto(p.items, canvas, selectionBox || null);
        refreshSelection();
        setTimeout(function () { suppressChange = Math.max(0, suppressChange - 1); }, 0);
      }

      /* ----- thumbnails: a tiny picture of the page, built from the saved page data ----- */
      function composePageSvgString(p, fit) {
        const W = p.size.width, H = p.size.height;
        let defs = p.filters || "", fill = p.bg.color, overlay = "";
        if (p.bg.mode === "gradient") {
          const d = DIRS[p.bg.direction] || DIRS.diagonal;
          defs += '<linearGradient id="tg" x1="' + d[0] + '" y1="' + d[1] + '" x2="' + d[2] + '" y2="' + d[3] + '">' +
                  '<stop offset="0" stop-color="' + p.bg.color + '"/><stop offset="1" stop-color="' + p.bg.color2 + '"/></linearGradient>';
          fill = "url(#tg)";
        }
        if (p.pat.type !== "none") {
          const tile = Math.max(8, Math.round(Math.min(W, H) / 16)), c = p.pat.color;
          let shape = "", extra = "";
          if (p.pat.type === "dots") shape = '<circle cx="' + tile / 2 + '" cy="' + tile / 2 + '" r="' + tile / 9 + '" fill="' + c + '"/>';
          else if (p.pat.type === "grid") shape = '<path d="M' + tile + ' 0H0V' + tile + '" fill="none" stroke="' + c + '" stroke-width="' + Math.max(1, tile / 25) + '"/>';
          else { extra = ' patternTransform="rotate(45)"'; shape = '<rect width="' + tile / 4 + '" height="' + tile + '" fill="' + c + '"/>'; }
          defs += '<pattern id="tp" width="' + tile + '" height="' + tile + '" patternUnits="userSpaceOnUse"' + extra + '>' + shape + '</pattern>';
          overlay = '<rect width="' + W + '" height="' + H + '" fill="url(#tp)" opacity="' + p.pat.opacity + '"/>';
        }
        const svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("viewBox", "0 0 " + W + " " + H);
        if (fit) {                       // thumbnails + Present mode: the whole design always fits its frame
          svg.setAttribute("width", "100%");
          svg.setAttribute("height", "100%");
          svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        } else {                         // exports keep the real pixel size
          svg.setAttribute("width", W);
          svg.setAttribute("height", H);
        }
        svg.innerHTML = "<defs>" + defs + '</defs><rect width="' + W + '" height="' + H + '" fill="' + fill + '"/>' + overlay + (p.items || "");
        svg.setAttribute("xmlns", SVG_NS);
        return new XMLSerializer().serializeToString(svg);
      }

      function composePageSvg(p) {
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(composePageSvgString(p, true));
      }

      /* every page as an SVG string: used by the exporter (PNG, PDF, PPTX, DOCX, SVG) */
      window.__rearPages = {
        all: function () {
          snapshotCurrent();
          return pages.map(function (p) { return { width: p.size.width, height: p.size.height, svg: composePageSvgString(p) }; });
        },
        title: function () { return (titleInput && titleInput.value) || "rear-studio-design"; }
      };

      function makeThumb(p) {
        try { p.thumb = composePageSvg(p); } catch (e) { p.thumb = ""; }
        return p.thumb;
      }

      /* thumbnail frame = the page's own ratio: fixed height (56px), width follows the ratio
         (clamped), and the height is re-derived when the width is clamped so it never stretches */
      const THUMB_H = 56, THUMB_MIN_W = 32, THUMB_MAX_W = 112;
      function thumbBox(p, scale) {
        const k = scale || 1;
        const ratio = p.size.width / p.size.height;
        const w = Math.min(THUMB_MAX_W * k, Math.max(THUMB_MIN_W * k, THUMB_H * k * ratio));
        return { w: Math.round(w), h: Math.round(w / ratio) };
      }
      function sizeThumb(node, p, scale) {
        const b = thumbBox(p, scale);
        node.style.width = b.w + "px";
        node.style.height = b.h + "px";
        node.style.aspectRatio = p.size.width + " / " + p.size.height;
      }

      function paintThumb(i) {
        const btn = pageStrip.querySelector('.page-thumb[data-page="' + i + '"]');
        if (!btn || !pages[i]) return;
        sizeThumb(btn, pages[i]);
        const img = btn.querySelector("img");
        if (img) img.src = pages[i].thumb || "";
      }

      /* ----- the strip: thumbnail + number badge + active border ----- */
      function updateReadout() {
        if (pageCountReadout) pageCountReadout.textContent = (pageIndex + 1) + " / " + pages.length;
      }

      function renderPageStrip() {
        pageStrip.querySelectorAll(".page-card").forEach(function (n) { n.remove(); });
        pages.forEach(function (p, i) {
          if (!p.thumb) makeThumb(p);
          const active = i === pageIndex;
          const card = el("div", "page-card");
          const btn = el("button", "page-thumb" + (active ? " is-active" : ""));
          btn.type = "button";
          btn.dataset.page = String(i);
          sizeThumb(btn, p);
          btn.setAttribute("aria-label", "Go to page " + (i + 1) + " of " + pages.length);
          if (active) btn.setAttribute("aria-current", "true");
          const img = el("img", "page-thumb-img");
          img.alt = "";
          img.draggable = false;
          img.src = p.thumb || "";
          btn.appendChild(img);
          btn.appendChild(el("span", "page-thumb-num", String(i + 1)));
          btn.addEventListener("click", function () { goToPage(i); });
          card.appendChild(btn);
          if (pages.length > 1 && !isReadOnly()) {
            const del = el("button", "page-del", "\u00D7");
            del.type = "button";
            del.title = "Delete page " + (i + 1);
            del.setAttribute("aria-label", "Delete page " + (i + 1));
            del.addEventListener("click", function (e) { e.stopPropagation(); deletePage(i); });
            card.appendChild(del);
          }
          pageStrip.insertBefore(card, addPageBtn);
        });
        updateReadout();
        syncAnimPanel();
        const act = pageStrip.querySelector(".page-thumb.is-active");
        if (act && act.scrollIntoView) act.scrollIntoView({ block: "nearest", inline: "nearest" });
      }

      function goToPage(i) {
        if (i === pageIndex || !pages[i]) return;
        snapshotCurrent();
        makeThumb(pages[pageIndex]);
        pageIndex = i;
        loadPage(pages[i]);
        renderPageStrip();
        refreshComments();
      }

      function addPage() {
        if (isReadOnly()) return;
        snapshotCurrent();
        makeThumb(pages[pageIndex]);
        pages.push(makeBlankPage());
        pageIndex = pages.length - 1;
        loadPage(pages[pageIndex]);
        makeThumb(pages[pageIndex]);
        renderPageStrip();
        markDirty();
      }

      function deletePage(i) {
        if (pages.length < 2 || isReadOnly()) return;
        if (!window.confirm("Delete page " + (i + 1) + "? This cannot be undone.")) return;
        snapshotCurrent();
        pages.splice(i, 1);
        pageIndex = Math.min(pageIndex > i ? pageIndex - 1 : pageIndex, pages.length - 1);
        loadPage(pages[pageIndex]);
        renderPageStrip();
        markDirty();
      }

      if (addPageBtn && pageStrip) addPageBtn.addEventListener("click", addPage);

      /* ----- keep the current page's thumbnail live ----- */
      function onCanvasChanged() {
        if (suppressChange) return;
        markDirty();
        clearTimeout(thumbTimer);
        thumbTimer = setTimeout(function () {
          snapshotCurrent();
          makeThumb(pages[pageIndex]);
          paintThumb(pageIndex);
        }, 120);
      }
      if (window.MutationObserver) {
        new MutationObserver(function (records) {
          const real = records.some(function (r) {
            return !(r.target === canvas && (r.attributeName === "style" || r.attributeName === "class"));
          });
          if (real) onCanvasChanged();
        }).observe(canvas, { childList: true, subtree: true, attributes: true, characterData: true });
      }
      titleInput.addEventListener("input", function () { if (!isReadOnly()) markDirty(); });

      /* =========================================================
         ANIMATE (10 slide transitions) + PRESENT MODE
         The chosen transition lives on each page object as page.transition.
         ========================================================= */
      const TRANSITIONS = {
        "none":        { label: "None" },
        "fade":        { label: "Fade In",          ms: 600, easing: "ease-out",
                         frames: [{ opacity: 0 }, { opacity: 1 }] },
        "slide-right": { label: "Slide from Right", ms: 550, easing: "cubic-bezier(.22,.8,.3,1)",
                         frames: [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }] },
        "slide-left":  { label: "Slide from Left",  ms: 550, easing: "cubic-bezier(.22,.8,.3,1)",
                         frames: [{ transform: "translateX(-100%)" }, { transform: "translateX(0)" }] },
        "slide-up":    { label: "Slide Up",         ms: 550, easing: "cubic-bezier(.22,.8,.3,1)",
                         frames: [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }] },
        "zoom-in":     { label: "Zoom In",          ms: 550, easing: "ease-out",
                         frames: [{ transform: "scale(.4)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }] },
        "zoom-out":    { label: "Zoom Out",         ms: 550, easing: "ease-out",
                         frames: [{ transform: "scale(1.8)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }] },
        "pop":         { label: "Pop / Bounce",     ms: 750, easing: "ease-out",
                         frames: [{ transform: "scale(.3)", opacity: 0, offset: 0 },
                                  { transform: "scale(1.1)", opacity: 1, offset: 0.55 },
                                  { transform: "scale(.95)", opacity: 1, offset: 0.78 },
                                  { transform: "scale(1)", opacity: 1, offset: 1 }] },
        "flip":        { label: "Flip Horizontal",  ms: 700, easing: "ease-out",
                         frames: [{ transform: "perspective(1200px) rotateY(-90deg)", opacity: 0 },
                                  { transform: "perspective(1200px) rotateY(0deg)", opacity: 1 }] },
        "wipe":        { label: "Wipe / Reveal",    ms: 700, easing: "ease-in-out",
                         frames: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }] }
      };

      function slideTransition(p) { return p && TRANSITIONS[p.transition] ? p.transition : "none"; }

      /* plays a transition on any element (Web Animations API, so it cleans itself up) */
      function playTransition(node, id, force) {
        const t = TRANSITIONS[id];
        if (!node || !t || !t.frames || !node.animate) return null;
        if (!force && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
        if (node._rearAnim) node._rearAnim.cancel();
        node._rearAnim = node.animate(t.frames, { duration: t.ms, easing: t.easing, fill: "backwards" });
        return node._rearAnim;
      }

      /* ----- Animate panel (top bar tab "Animate") ----- */
      const animCards = Array.prototype.slice.call(document.querySelectorAll("[data-anim]"));
      const animStatus = document.getElementById("anim-status");
      let animChoice = "none";

      function paintAnimChoice() {
        animCards.forEach(function (c) {
          const on = c.dataset.anim === animChoice;
          c.classList.toggle("is-active", on);
          c.setAttribute("aria-checked", String(on));
        });
      }
      function animSay(msg) { if (animStatus) animStatus.textContent = msg || ""; }

      /* when the active page changes, the panel shows that slide's own transition */
      function syncAnimPanel() {
        if (!animCards.length || !pages[pageIndex]) return;
        animChoice = slideTransition(pages[pageIndex]);
        paintAnimChoice();
        animSay("Slide " + (pageIndex + 1) + " uses: " + TRANSITIONS[animChoice].label + ".");
      }

      function applyTransition(scope) {
        if (isReadOnly() || !pages.length) return;
        if (scope === "all") {
          pages.forEach(function (p) { p.transition = animChoice; });
          animSay("\u201C" + TRANSITIONS[animChoice].label + "\u201D applied to all " + pages.length + (pages.length === 1 ? " slide." : " slides."));
        } else {
          pages[pageIndex].transition = animChoice;
          animSay("\u201C" + TRANSITIONS[animChoice].label + "\u201D applied to slide " + (pageIndex + 1) + " only.");
        }
        markDirty();
      }

      function previewTransition() {
        if (animChoice === "none") { animSay("None: the slide simply appears, with no animation."); return; }
        const scroller = document.querySelector(".stage-scroll");
        const wrap = document.getElementById("canvas-zoom-wrap");
        const anim = playTransition(canvas, animChoice, true);   // animates the canvas picture only
        if (!anim) return;
        if (scroller) scroller.classList.add("is-previewing");   // clips slides that enter from the edge
        if (wrap) wrap.classList.add("is-previewing");           // hides the selection handles while it plays
        const done = function () {
          if (scroller) scroller.classList.remove("is-previewing");
          if (wrap) wrap.classList.remove("is-previewing");
        };
        anim.onfinish = done;
        anim.oncancel = done;
      }

      animCards.forEach(function (c) {
        c.addEventListener("click", function () { animChoice = c.dataset.anim; paintAnimChoice(); });
      });
      (function () {
        const prev = document.getElementById("anim-preview");
        const one = document.getElementById("anim-apply-this");
        const all = document.getElementById("anim-apply-all");
        if (prev) prev.addEventListener("click", previewTransition);
        if (one) one.addEventListener("click", function () { applyTransition("this"); });
        if (all) all.addEventListener("click", function () { applyTransition("all"); });
      })();

      /* ----- Present mode: full-screen overlay with slide navigation ----- */
      (function initPresent() {
        const overlay = document.getElementById("present-overlay");
        const stage = document.getElementById("present-stage");
        const slide = document.getElementById("present-slide");
        const bar = document.getElementById("present-bar");
        const indicator = document.getElementById("present-indicator");
        const strip = document.getElementById("present-strip");
        const prevBtn = document.getElementById("present-prev");
        const nextBtn = document.getElementById("present-next");
        const exitBtn = document.getElementById("present-exit");
        if (!overlay || !stage || !slide || !bar) return;

        let isOpen = false, idx = 0, idleTimer = null;

        function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
        function enterFs() {
          const req = overlay.requestFullscreen || overlay.webkitRequestFullscreen;
          if (!req) return;                                  // no Fullscreen API: the overlay still covers the page
          try {
            const r = req.call(overlay);
            if (r && r.catch) r.catch(function () {});       // blocked: stay in the full-window overlay
          } catch (e) { /* same fallback */ }
        }
        function leaveFs() {
          if (!fsElement()) return;
          const out = document.exitFullscreen || document.webkitExitFullscreen;
          try { const r = out.call(document); if (r && r.catch) r.catch(function () {}); } catch (e) { /* ignore */ }
        }

        /* the page as an inline SVG, ids renamed so they cannot clash with the editor canvas */
        function slideMarkup(p) {
          return composePageSvgString(p, true)
            .replace(/id="tg"/g, 'id="pv-tg"').replace(/url\(#tg\)/g, "url(#pv-tg)")
            .replace(/id="tp"/g, 'id="pv-tp"').replace(/url\(#tp\)/g, "url(#pv-tp)");
        }

        function fitSlide() {
          const p = pages[idx];
          if (!p) return;
          const k = Math.min(stage.clientWidth / p.size.width, stage.clientHeight / p.size.height);
          slide.style.width = Math.max(1, Math.floor(p.size.width * k)) + "px";
          slide.style.height = Math.max(1, Math.floor(p.size.height * k)) + "px";
        }

        function updateUi() {
          indicator.textContent = "Slide " + (idx + 1) + " of " + pages.length;
          prevBtn.disabled = idx <= 0;
          nextBtn.disabled = idx >= pages.length - 1;
          strip.querySelectorAll(".present-thumb").forEach(function (b, i) {
            const on = i === idx;
            b.classList.toggle("is-active", on);
            if (on) { b.setAttribute("aria-current", "true"); if (b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "nearest" }); }
            else b.removeAttribute("aria-current");
          });
        }

        function show(i, animate) {
          if (!pages[i]) return;
          idx = i;
          slide.innerHTML = slideMarkup(pages[i]);
          fitSlide();
          updateUi();
          wake();
          if (animate) playTransition(slide, slideTransition(pages[i]));
        }
        function next() { if (idx < pages.length - 1) show(idx + 1, true); }
        function prev() { if (idx > 0) show(idx - 1, true); }

        function buildStrip() {
          strip.innerHTML = "";
          pages.forEach(function (p, i) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "present-thumb";
            b.title = "Slide " + (i + 1);
            b.setAttribute("aria-label", "Go to slide " + (i + 1));
            sizeThumb(b, p, 44 / THUMB_H);                   // same ratio rule as the bottom strip, smaller
            const img = document.createElement("img");
            img.alt = "";
            img.draggable = false;
            img.src = p.thumb || makeThumb(p);
            b.appendChild(img);
            b.addEventListener("click", function () { show(i, true); });
            strip.appendChild(b);
          });
        }

        function open() {
          if (isOpen || !pages.length) return;
          snapshotCurrent();                                 // pick up the latest edits on the canvas
          makeThumb(pages[pageIndex]);
          idx = pageIndex;
          isOpen = true;
          document.body.classList.add("is-presenting");
          overlay.hidden = false;
          enterFs();
          buildStrip();
          show(idx, true);
          stage.focus({ preventScroll: true });
        }

        function close() {
          if (!isOpen) return;
          isOpen = false;
          clearTimeout(idleTimer);
          overlay.hidden = true;
          overlay.classList.remove("is-idle");
          document.body.classList.remove("is-presenting");
          slide.innerHTML = "";
          leaveFs();
        }

        /* controls fade away after a moment without mouse movement */
        function wake() {
          overlay.classList.remove("is-idle");
          clearTimeout(idleTimer);
          idleTimer = setTimeout(function () {
            if (isOpen && !bar.matches(":hover")) overlay.classList.add("is-idle");
          }, 2800);
        }

        prevBtn.addEventListener("click", prev);
        nextBtn.addEventListener("click", next);
        exitBtn.addEventListener("click", close);
        stage.addEventListener("click", function (e) {
          if (e.clientX < stage.clientWidth * 0.3) prev(); else next();
        });
        overlay.addEventListener("mousemove", wake);
        overlay.addEventListener("touchstart", wake, { passive: true });

        /* keyboard: captured first so the editor's own shortcuts (Delete, arrows...) never fire while presenting */
        window.addEventListener("keydown", function (e) {
          if (!isOpen) return;
          const k = e.key;
          let handled = true;
          if (k === "ArrowRight" || k === "PageDown" || k === " " || k === "Spacebar") next();
          else if (k === "ArrowLeft" || k === "PageUp") prev();
          else if (k === "Home") show(0, true);
          else if (k === "End") show(pages.length - 1, true);
          else if (k === "Escape") close();
          else handled = false;
          if (handled) e.preventDefault();
          e.stopPropagation();
          wake();
        }, true);
        window.addEventListener("keyup", function (e) {       // stops Space from also "clicking" a focused button
          if (isOpen && e.key === " ") e.preventDefault();
        }, true);

        /* leaving full screen with the browser's own Esc closes the presentation too */
        function onFsChange() { if (isOpen && !fsElement()) close(); else if (isOpen) fitSlide(); }
        document.addEventListener("fullscreenchange", onFsChange);
        document.addEventListener("webkitfullscreenchange", onFsChange);
        window.addEventListener("resize", function () { if (isOpen) fitSlide(); });

        ["btn-present", "anim-present-btn"].forEach(function (id) {
          const b = document.getElementById(id);
          if (b) b.addEventListener("click", open);
        });
      })();

      /* ----- the design as one object (used for saving and for share links) ----- */
      function collectProject(forShare) {
        snapshotCurrent();
        makeThumb(pages[pageIndex]);
        return {
          id: ctx.projectId,
          title: titleInput.value || "Untitled design",
          updated: Date.now(),
          index: pageIndex,
          pages: pages.map(function (p) {
            return { id: p.id, size: p.size, bg: p.bg, pat: p.pat, items: p.items, filters: p.filters, transition: p.transition || "none", thumb: forShare ? "" : p.thumb, pdfId: p.pdfId, pdfName: p.pdfName, pdfPage: p.pdfPage };
          })
        };
      }

      function loadProject(data) {
        suppressChange++;
        pages = (data.pages || []).map(function (p) {
          const blank = makeBlankPage();
          return Object.assign(blank, p, { thumb: "" });
        });
        if (!pages.length) pages = [makeBlankPage()];
        pageIndex = Math.min(Math.max(0, data.index || 0), pages.length - 1);
        ctx.projectId = data.id || newId("pr");
        titleInput.value = data.title || "Untitled design";
        loadPage(pages[pageIndex]);
        renderPageStrip();
        restorePdfEntries();
        setTimeout(function () { suppressChange = Math.max(0, suppressChange - 1); setClean(); }, 0);
      }

      function newBlankDesign() {
        const first = makeBlankPage({ width: 1280, height: 720, name: "Presentation Slide" });
        loadProject({ id: newId("pr"), title: "Untitled design \u2013 Presentation", index: 0, pages: [first] });
        ctx.mode = "owner"; ctx.noSave = false;
        setMode("owner");
      }
      document.addEventListener("rear-new-blank-project", newBlankDesign);

      /* ----- saving under the signed-in account ----- */
      function setStatus(text, kind) {
        if (!saveStatus) return;
        saveStatus.textContent = text;
        saveStatus.dataset.kind = kind || "";
      }
      function currentUser() { return Auth.current(); }

      function describeStatus() {
        if (ctx.noSave) { setStatus(isReadOnly() ? "View only" : "Shared copy \u2013 not saved", "info"); return; }
        if (!currentUser()) { setStatus(ctx.dirty ? "Not saved \u2013 log in to keep it" : "Log in to save", ctx.dirty ? "warn" : "info"); return; }
        setStatus(ctx.dirty ? "Unsaved changes\u2026" : "All changes saved", ctx.dirty ? "warn" : "ok");
      }

      function setClean() { ctx.dirty = false; describeStatus(); }

      let autosaveTimer = null;
      function markDirty() {
        if (ctx.noSave || isReadOnly()) return;
        ctx.dirty = true;
        describeStatus();
        if (currentUser()) {
          clearTimeout(autosaveTimer);
          autosaveTimer = setTimeout(saveNow, 1200);
        }
      }

      function saveNow() {
        clearTimeout(autosaveTimer);
        const user = currentUser();
        if (!user || ctx.noSave || isReadOnly()) return false;
        const project = collectProject(false);
        project.owner = user.id;
        project.ownerName = user.username;
        const first = project.pages[0];
        project.cover = first && first.thumb && first.thumb.length < 60000 ? first.thumb : "";
        project.pages.forEach(function (p) { p.thumb = ""; });
        const list = Auth.getProjects(user.id).filter(function (p) { return p.id !== project.id; });
        list.unshift(project);
        if (!Auth.setProjects(user.id, list)) {
          setStatus("Could not save \u2013 browser storage is full", "error");
          return false;
        }
        ctx.dirty = false;
        describeStatus();
        renderSaved();
        return true;
      }

      byId("btn-save").addEventListener("click", function () {
        if (!currentUser()) { Auth.openModal("login", "Log in or sign up to save your design to your account."); return; }
        if (saveNow()) setStatus("Saved just now", "ok");
      });

      // a Log Out must never throw work away
      Auth.setBeforeLogOut(function () {
        if (!ctx.dirty || ctx.noSave) return true;
        return askUnsaved();
      });

      function askUnsaved() {
        return new Promise(function (resolve) {
          const box = byId("unsaved-modal");
          box.hidden = false;
          function done(answer) {
            box.hidden = true;
            byId("unsaved-save").onclick = byId("unsaved-discard").onclick = byId("unsaved-cancel").onclick = null;
            resolve(answer);
          }
          byId("unsaved-save").onclick = function () { done(saveNow() !== false); };
          byId("unsaved-discard").onclick = function () { done(true); };
          byId("unsaved-cancel").onclick = function () { done(false); };
        });
      }

      Auth.onChange(function (user) {
        if (!user) {
          // logged out: clear the previous person's work off the screen
          clearTimeout(autosaveTimer);
          if (!ctx.noSave) newBlankDesign();
        } else if (!ctx.noSave && ctx.dirty) {
          saveNow();            // keep the work you did as a guest
        }
        describeStatus();
        renderSaved();
      });

      window.addEventListener("beforeunload", function (e) {
        if (ctx.leaving || ctx.noSave || isReadOnly() || !ctx.dirty) return;
        if (currentUser() && saveNow()) return;       // saved in time, nothing to warn about
        e.preventDefault();
        e.returnValue = "";
      });
      document.addEventListener("visibilitychange", function () {
        if (document.hidden && ctx.dirty && currentUser()) saveNow();
      });

      /* ----- Projects panel: saved designs + designs shared with you ----- */
      const savedSec = byId("pj-saved"), savedGrid = byId("pj-saved-grid");
      const sharedSec = byId("pj-shared"), sharedGrid = byId("pj-shared-grid");
      const loginNote = byId("pj-login-note"), projSearch = byId("drawer-project-search");

      function timeAgo(t) {
        const m = Math.round((Date.now() - t) / 60000);
        if (m < 1) return "just now";
        if (m < 60) return m + " min ago";
        if (m < 1440) return Math.round(m / 60) + " h ago";
        return new Date(t).toLocaleDateString();
      }

      function projectCard(p, role, onOpen, onDelete) {
        const wrap = el("div", "pj-saved-item");
        const b = el("button", "pj-card" + (p.id === ctx.projectId ? " is-current" : ""));
        b.type = "button";
        b.setAttribute("aria-label", "Open " + p.title);
        const thumb = el("span", "pj-thumb");
        if (p.cover) { const im = el("img", "pj-cover"); im.alt = ""; im.src = p.cover; thumb.appendChild(im); }
        else thumb.appendChild(el("span", "pj-nocover", "\u25A6"));
        b.appendChild(thumb);
        const t = el("span", "pj-card-title", p.title);
        t.title = p.title;
        b.appendChild(t);
        const n = (p.pages || []).length;
        b.appendChild(el("span", "pj-card-sub", (role ? role.charAt(0).toUpperCase() + role.slice(1) + " \u00B7 " + (p.ownerName || "owner") : n + (n === 1 ? " page" : " pages") + " \u00B7 " + timeAgo(p.updated))));
        b.addEventListener("click", onOpen);
        wrap.appendChild(b);
        if (onDelete) {
          const x = el("button", "pj-del", "\u00D7");
          x.type = "button";
          x.title = "Delete this saved design";
          x.setAttribute("aria-label", "Delete " + p.title);
          x.addEventListener("click", onDelete);
          wrap.appendChild(x);
          if (!role) {
            const actions=el("div","pj-card-actions");
            const duplicate=el("button","pj-card-action","Duplicate"); duplicate.type="button";
            duplicate.addEventListener("click",function(e){e.stopPropagation();const user=currentUser();if(!user)return;const list=Auth.getProjects(user.id);const copy=JSON.parse(JSON.stringify(p));copy.id=newId("pr");copy.title=(p.title||"Design")+" copy";copy.updated=Date.now();list.unshift(copy);Auth.setProjects(user.id,list);renderSaved();});
            const rename=el("button","pj-card-action","Rename"); rename.type="button";
            rename.addEventListener("click",function(e){e.stopPropagation();const title=window.prompt("Rename design",p.title||"Design");if(!title||!title.trim())return;const user=currentUser();if(!user)return;const list=Auth.getProjects(user.id).map(function(item){if(item.id===p.id){item.title=title.trim();item.updated=Date.now();}return item;});Auth.setProjects(user.id,list);renderSaved();});
            actions.appendChild(duplicate);actions.appendChild(rename);wrap.appendChild(actions);
          }
        }
        return wrap;
      }

      function sharesForUser(user) {
        if (!user) return [];
        const mine = [user.email.toLowerCase(), user.username.toLowerCase()];
        return Auth.readJSON("rear-shares", []).filter(function (s) { return mine.indexOf(s.invitee) !== -1 && s.owner !== user.id; });
      }

      function renderSaved() {
        if (!savedSec) return;
        const user = currentUser();
        const q = projSearch ? projSearch.value.trim().toLowerCase() : "";
        loginNote.hidden = !!user;
        savedGrid.innerHTML = "";
        sharedGrid.innerHTML = "";
        const mine = user ? Auth.getProjects(user.id).filter(function (p) { return !q || p.title.toLowerCase().indexOf(q) !== -1; }) : [];
        savedSec.hidden = !user;
        byId("pj-saved-empty").hidden = !user || mine.length > 0;
        mine.forEach(function (p) {
          savedGrid.appendChild(projectCard(p, "", function () { openOwn(p); }, function () {
            if (!window.confirm("Delete \"" + p.title + "\" from your account?")) return;
            Auth.setProjects(user.id, Auth.getProjects(user.id).filter(function (x) { return x.id !== p.id; }));
            renderSaved();
          }));
        });
        let sharedCount = 0;
        sharesForUser(user).forEach(function (s) {
          const owner = Auth.getProjects(s.owner).filter(function (p) { return p.id === s.pid; })[0];
          if (!owner || (q && owner.title.toLowerCase().indexOf(q) === -1)) return;
          sharedCount++;
          sharedGrid.appendChild(projectCard(owner, s.role, function () { openShared(owner, s.role); }, null));
        });
        sharedSec.hidden = !sharedCount;
      }

      function openOwn(p) {
        const go = function () {
          ctx.noSave = false;
          loadProject(JSON.parse(JSON.stringify(p)));
          setMode("owner");
          renderSaved();
        };
        if (ctx.dirty && !ctx.noSave && currentUser()) saveNow();
        else if (ctx.dirty && !ctx.noSave && !window.confirm("Open this design? Your current unsaved design will be replaced.")) return;
        go();
      }

      if (projSearch) projSearch.addEventListener("input", renderSaved);
      byId("pj-login-btn").addEventListener("click", function () { Auth.openModal("login", "Log in to see the designs saved to your account."); });
      window.addEventListener("rear-rail-change", function (e) { if (e.detail && e.detail.view === "projects") renderSaved(); });

      /* ----- permission modes: owner, editor, commenter, viewer ----- */
      const ROLE_TEXT = {
        viewer: "can only view this design",
        commenter: "can view the design and leave comments",
        editor: "can edit slides and elements"
      };
      const banner = byId("shared-banner");

      function setMode(role) {
        ctx.mode = role;
        ["viewer", "commenter", "editor"].forEach(function (r) { bodyEl.classList.toggle("mode-" + r, r === role); });
        bodyEl.classList.toggle("is-shared", role !== "owner");
        bodyEl.classList.toggle("is-readonly", isReadOnly());
        bodyEl.classList.toggle("has-banner", role !== "owner");
        titleInput.readOnly = isReadOnly();
        banner.hidden = role === "owner";
        if (role !== "owner") {
          byId("shared-banner-text").textContent = "Shared design" + (ctx.ownerName ? " from " + ctx.ownerName : "") + ": you " + ROLE_TEXT[role] + ".";
        }
        byId("shared-banner-copy").hidden = role !== "editor";
        select(null);
        renderPageStrip();
        refreshComments();
        describeStatus();
      }

      byId("shared-banner-exit").addEventListener("click", function () {
        if (location.hash) history.replaceState(null, "", location.pathname + location.search);
        ctx.noSave = false;
        newBlankDesign();
      });
      byId("shared-banner-copy").addEventListener("click", function () {
        const user = currentUser();
        if (!user) { Auth.openModal("login", "Log in to save a copy of this design to your account."); return; }
        ctx.noSave = false;
        ctx.projectId = newId("pr");
        titleInput.value = (titleInput.value || "Design") + " (copy)";
        ctx.shareKey = "";
        setMode("owner");
        ctx.dirty = true;
        saveNow();
      });

      function openShared(data, role) {
        ctx.noSave = true;
        ctx.ownerName = data.ownerName || data.owner || "";
        ctx.shareKey = data.id || "";
        loadProject(JSON.parse(JSON.stringify(data)));
        ctx.projectId = data.id || ctx.projectId;
        setMode(role);
      }

      // read-only modes: block the keyboard shortcuts, paste and drops that could change the design
      function guardKeys(e) {
        if (!isReadOnly()) return;
        const a = e.target;
        if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT" || a.isContentEditable)) return;
        const k = e.key;
        if (e.ctrlKey || e.metaKey || k === "Delete" || k === "Backspace" || k === "Enter") {
          if (!(e.ctrlKey || e.metaKey) || /^[acdvxzy]$/i.test(k)) e.stopImmediatePropagation();
        }
      }
      window.addEventListener("keydown", guardKeys, true);
      ["paste", "drop"].forEach(function (name) {
        window.addEventListener(name, function (e) {
          if (!isReadOnly()) return;
          const a = e.target;
          if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA")) return;
          e.preventDefault();
          e.stopImmediatePropagation();
        }, true);
      });

      /* ----- comments (Commenter, Editor and owner can write; Viewer can read) ----- */
      const cPanel = byId("comments-panel"), cList = byId("comments-list"), cText = byId("comment-text");
      const cAuthor = byId("comment-author"), cAdd = byId("comment-add"), cNote = byId("comments-note"), cCount = byId("comments-count");

      function commentsKey() { return "rear-comments:" + (ctx.shareKey || ctx.projectId); }
      function readComments() { return Auth.readJSON(commentsKey(), []); }

      function refreshComments() {
        if (!cList) return;
        const list = readComments();
        cCount.textContent = list.length ? "(" + list.length + ")" : "";
        cList.innerHTML = "";
        if (!list.length) cList.appendChild(el("li", "comment-empty", "No comments yet."));
        list.forEach(function (c) {
          const li = el("li", "comment-item");
          li.appendChild(el("strong", "", c.author + " "));
          li.appendChild(el("span", "comment-meta", "\u00B7 page " + c.page + " \u00B7 " + timeAgo(c.at)));
          li.appendChild(el("p", "comment-body", c.text));
          cList.appendChild(li);
        });
        const canWrite = ctx.mode !== "viewer";
        cText.disabled = !canWrite;
        cAdd.disabled = !canWrite;
        cAuthor.disabled = !canWrite;
        cNote.textContent = canWrite
          ? "Comments are saved in this browser. Use Copy comments to send them to the owner."
          : "Viewers can read comments but cannot add them.";
        const user = currentUser();
        if (user && !cAuthor.dataset.touched) cAuthor.value = user.username;
      }

      cAuthor.addEventListener("input", function () { cAuthor.dataset.touched = "1"; });
      byId("btn-comments").addEventListener("click", function () { cPanel.hidden = !cPanel.hidden; if (!cPanel.hidden) refreshComments(); });
      byId("comments-close").addEventListener("click", function () { cPanel.hidden = true; });
      cAdd.addEventListener("click", function () {
        const text = cText.value.trim();
        if (!text || ctx.mode === "viewer") return;
        const list = readComments();
        list.push({ id: newId("c"), author: cAuthor.value.trim() || "Guest", text: text, page: pageIndex + 1, at: Date.now() });
        if (Auth.writeJSON(commentsKey(), list)) { cText.value = ""; refreshComments(); }
      });
      byId("comments-copy").addEventListener("click", function () {
        const txt = readComments().map(function (c) { return c.author + " (page " + c.page + "): " + c.text; }).join("\n") || "No comments yet.";
        copyText(txt, byId("comments-copy"), "Copy comments");
      });

      /* ----- share link: design + access level packed into the #hash ----- */
      function b64urlEncode(bytes) {
        let bin = "";
        for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      }
      function b64urlDecode(str) {
        const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        return out;
      }
      function pipe(bytes, stream) {
        return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function (b) { return new Uint8Array(b); });
      }
      function encodeDesign(obj) {
        const bytes = new TextEncoder().encode(JSON.stringify(obj));
        if (window.CompressionStream) {
          return pipe(bytes, new CompressionStream("deflate-raw")).then(function (z) { return "z" + b64urlEncode(z); }, function () { return "p" + b64urlEncode(bytes); });
        }
        return Promise.resolve("p" + b64urlEncode(bytes));
      }
      function decodeDesign(str) {
        const kind = str.charAt(0), raw = b64urlDecode(str.slice(1));
        if (kind === "z") {
          if (!window.DecompressionStream) return Promise.reject(new Error("unsupported"));
          return pipe(raw, new DecompressionStream("deflate-raw")).then(function (b) { return JSON.parse(new TextDecoder().decode(b)); });
        }
        return Promise.resolve(JSON.parse(new TextDecoder().decode(raw)));
      }

      const SHARE_RE = /^#share=(viewer|commenter|editor)\.([zp][A-Za-z0-9_-]+)$/;
      let encodedCache = "";

      function baseUrl() { return location.href.split("#")[0].split("?")[0]; }

      const shareModal = byId("share-modal"), linkInput = byId("share-link"), linkRole = byId("link-role");
      const linkNote = byId("link-note"), copyBtn = byId("copy-link-btn");

      function refreshLink() {
        linkInput.value = "Building link\u2026";
        copyBtn.disabled = true;
        const data = collectProject(true);
        data.ownerName = (currentUser() && currentUser().username) || ctx.ownerName || "Guest";
        encodeDesign(data).then(function (code) {
          encodedCache = code;
          linkInput.value = baseUrl() + "#share=" + linkRole.value + "." + code;
          copyBtn.disabled = false;
          linkNote.textContent = linkInput.value.length > 60000
            ? "This link is very long because of large images. Some apps may cut it off. Smaller images make shorter links."
            : "Anyone with this link " + ROLE_TEXT[linkRole.value] + ". The design is stored inside the link itself.";
        });
      }

      function copyText(text, button, resetLabel) {
        function ok() { button.textContent = "Copied!"; setTimeout(function () { button.textContent = resetLabel; }, 1600); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(ok, fallback);
        } else fallback();
        function fallback() {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); ok(); } catch (e) { button.textContent = "Press Ctrl+C"; }
          ta.remove();
        }
      }

      /* invitations: remembered on this device, shown to that person under Projects > Shared with you */
      const inviteForm = byId("invite-form"), inviteInput = byId("invite-input"), inviteRole = byId("invite-role");
      const inviteMsg = byId("invite-msg"), inviteList = byId("invite-list");

      function readShares() { return Auth.readJSON("rear-shares", []); }
      function sharesOfProject() { return readShares().filter(function (s) { return s.pid === ctx.projectId; }); }

      function renderInvites() {
        inviteList.innerHTML = "";
        sharesOfProject().forEach(function (s) {
          const li = el("li", "invite-item");
          li.appendChild(el("span", "invite-name", s.invitee));
          const sel = el("select", "invite-role-pick");
          ["viewer", "commenter", "editor"].forEach(function (r) {
            const o = el("option", "", r.charAt(0).toUpperCase() + r.slice(1));
            o.value = r;
            o.selected = r === s.role;
            sel.appendChild(o);
          });
          sel.setAttribute("aria-label", "Role for " + s.invitee);
          sel.addEventListener("change", function () {
            const all = readShares();
            all.forEach(function (x) { if (x.pid === s.pid && x.invitee === s.invitee) x.role = sel.value; });
            Auth.writeJSON("rear-shares", all);
          });
          const rm = el("button", "invite-remove", "\u00D7");
          rm.type = "button";
          rm.setAttribute("aria-label", "Remove " + s.invitee);
          rm.addEventListener("click", function () {
            Auth.writeJSON("rear-shares", readShares().filter(function (x) { return !(x.pid === s.pid && x.invitee === s.invitee); }));
            renderInvites();
          });
          li.appendChild(sel);
          li.appendChild(rm);
          inviteList.appendChild(li);
        });
      }

      function inviteError(text) { inviteMsg.textContent = text; inviteMsg.dataset.kind = "error"; inviteMsg.hidden = false; }

      inviteForm.addEventListener("submit", function (e) {
        e.preventDefault();
        inviteMsg.hidden = true;
        const who = inviteInput.value.trim();
        const user = currentUser();
        if (!who) { inviteError("Type an email or username to invite."); return; }
        if (who.indexOf("@") !== -1 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(who)) { inviteError("That email does not look right."); return; }
        if (!user) { Auth.openModal("login", "Log in to invite people by name. You can still copy the share link."); return; }
        if (who.toLowerCase() === user.email.toLowerCase() || who.toLowerCase() === user.username.toLowerCase()) { inviteError("That is you. Invite someone else."); return; }
        if (!saveNow()) { inviteError("Save your design first, then invite people."); return; }
        const all = readShares();
        const found = all.filter(function (s) { return s.pid === ctx.projectId && s.invitee === who.toLowerCase(); })[0];
        if (found) found.role = inviteRole.value;
        else all.push({ pid: ctx.projectId, owner: user.id, invitee: who.toLowerCase(), role: inviteRole.value, at: Date.now() });
        Auth.writeJSON("rear-shares", all);
        inviteInput.value = "";
        renderInvites();
        const known = Auth.allUsers().some(function (u) { return u.email.toLowerCase() === who.toLowerCase() || u.username.toLowerCase() === who.toLowerCase(); });
        inviteMsg.textContent = known
          ? who + " can now open it from Projects > Shared with you."
          : who + " has no account on this device yet. Send them the link below instead.";
        inviteMsg.dataset.kind = "ok";
        inviteMsg.hidden = false;
      });

      function openShare() {
        inviteMsg.hidden = true;
        byId("share-owner-note").hidden = !isReadOnly();
        const owner = !isReadOnly();
        byId("invite-section").hidden = !owner;
        const rank = { viewer: 0, commenter: 1, editor: 2, owner: 3 };
        Array.prototype.forEach.call(linkRole.options, function (o) { o.disabled = rank[o.value] > rank[ctx.mode]; });
        if (linkRole.selectedOptions[0] && linkRole.selectedOptions[0].disabled) linkRole.value = ctx.mode;
        renderInvites();
        shareModal.hidden = false;
        refreshLink();
      }
      function closeShare() { shareModal.hidden = true; }

      byId("btn-share").addEventListener("click", openShare);
      byId("share-close").addEventListener("click", closeShare);
      shareModal.addEventListener("pointerdown", function (e) { if (e.target === shareModal) closeShare(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !shareModal.hidden) closeShare(); });
      linkRole.addEventListener("change", function () {
        if (encodedCache) { linkInput.value = baseUrl() + "#share=" + linkRole.value + "." + encodedCache; linkNote.textContent = "Anyone with this link " + ROLE_TEXT[linkRole.value] + ". The design is stored inside the link itself."; }
      });
      copyBtn.addEventListener("click", function () { copyText(linkInput.value, copyBtn, "Copy Link"); });
      linkInput.addEventListener("focus", function () { linkInput.select(); });
      byId("share-download").addEventListener("click", function () { closeShare(); byId("btn-export").click(); });

      /* ----- opening a shared link ----- */
      function openFromHash() {
        const m = SHARE_RE.exec(location.hash);
        if (!m) return false;
        decodeDesign(m[2]).then(function (data) {
          if (!data || !Array.isArray(data.pages)) throw new Error("bad");
          openShared(data, m[1]);
        }).catch(function () {
          banner.hidden = false;
          bodyEl.classList.add("has-banner");
          byId("shared-banner-text").textContent = "This share link looks incomplete or damaged, so the design could not be opened.";
          byId("shared-banner-copy").hidden = true;
        });
        return true;
      }
      window.addEventListener("hashchange", openFromHash);

      /* ----- Home icon: straight back to index.html, without losing work ----- */
      const homeLink = byId("home-link");
      const leaveModal = byId("leave-modal");
      function goHome() { ctx.leaving = true; location.href = homeLink.getAttribute("href"); }
      homeLink.addEventListener("click", function (e) {
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;   // let "open in new tab" work normally
        if (ctx.noSave || isReadOnly() || !ctx.dirty) return;                               // nothing to lose: plain link
        e.preventDefault();
        if (currentUser()) {
          if (saveNow()) { goHome(); return; }
          if (window.confirm("Your design could not be saved because browser storage is full. Leave anyway?")) goHome();
          return;
        }
        leaveModal.hidden = false;
      });
      byId("leave-stay").addEventListener("click", function () { leaveModal.hidden = true; });
      byId("leave-go").addEventListener("click", function () { leaveModal.hidden = true; goHome(); });
      byId("leave-login").addEventListener("click", function () {
        leaveModal.hidden = true;
        Auth.openModal("login", "Log in or sign up and your design will be saved to your account.");
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !leaveModal.hidden) leaveModal.hidden = true; });

      /* ----- after logging out: a clean way back to the homepage ----- */
      const logoutToast = byId("logout-toast");
      let toastTimer = null;
      function showLogoutToast() {
        logoutToast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { logoutToast.hidden = true; }, 15000);
      }
      byId("logout-toast-stay").addEventListener("click", function () { logoutToast.hidden = true; });
      Auth.onChange(function (user) { if (user) logoutToast.hidden = true; else if (!ctx.noSave) showLogoutToast(); });

      /* =========================================================
         PDF IMPORT (Uploads panel)
         One PDF page becomes one slide. Each slide gets:
           - editable TEXT lines (font, size, colour read from the PDF)
           - editable SHAPES (solid rectangles and rules, recolourable)
           - editable IMAGES (pictures, cropped from the page)
           - one "Page artwork" picture with the rest (curves, circles, lines)
         pdf.js is loaded only when you upload a PDF (lib/pdf.min.js if you
         copied it next to the site, otherwise from cdnjs).
         ========================================================= */
      const PDFJS_SOURCES = [
        { lib: "lib/pdf.min.js", worker: "lib/pdf.worker.min.js" },
        { lib: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", worker: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js" }
      ];
      const PDF_MAX_PAGES = 60;
      let pdfjsPromise = null;
      let pdfBusy = false;

      function uploadsSay(msg) {
        if (window.__rearUploads) window.__rearUploads.say(msg);
      }

      function loadPdfJs() {
        if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
        if (pdfjsPromise) return pdfjsPromise;
        pdfjsPromise = new Promise(function (resolve, reject) {
          let i = 0;
          (function next() {
            if (i >= PDFJS_SOURCES.length) { pdfjsPromise = null; reject(new Error("pdfjs-unavailable")); return; }
            const src = PDFJS_SOURCES[i++];
            const s = document.createElement("script");
            s.src = src.lib;
            s.onload = function () {
              if (window.pdfjsLib) { window.pdfjsLib.GlobalWorkerOptions.workerSrc = src.worker; resolve(window.pdfjsLib); }
              else { s.remove(); next(); }
            };
            s.onerror = function () { s.remove(); next(); };
            document.head.appendChild(s);
          })();
        });
        return pdfjsPromise;
      }

      function toHex(r, g, b) {
        return "#" + [r, g, b].map(function (v) { return ("0" + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2); }).join("");
      }
      function colorDist(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]); }

      // the most common colour in a list of [r, g, b] samples
      function modeColor(list) {
        if (!list.length) return [255, 255, 255];
        const counts = {};
        let best = null, bestN = 0;
        list.forEach(function (c) {
          const k = (c[0] >> 3) + "," + (c[1] >> 3) + "," + (c[2] >> 3);
          const e = counts[k] || (counts[k] = { n: 0, c: c });
          e.n++;
          if (e.n > bestN) { bestN = e.n; best = e.c; }
        });
        return best;
      }

      function fontFromPdf(realName, genericFamily) {
        const clean = String(realName || "").replace(/^[A-Z]{6}\+/, "");
        const flat = clean.toLowerCase().replace(/[\s_\-,]/g, "");
        let family = null;
        FONTS.forEach(function (f) {
          if (family || f.brand) return;
          const label = f.label.toLowerCase().replace(/\s/g, "");
          if (label.length > 4 && flat.indexOf(label) !== -1) family = f.value;
        });
        if (!family) {
          if (/courier|mono|consolas|menlo/.test(flat) || genericFamily === "monospace") family = "'Courier New', Courier, monospace";
          else if (/times|georgia|garamond|palatino|cambria|serif|minion|book/.test(flat) && !/sans/.test(flat)) family = /georgia/.test(flat) ? "Georgia, 'Times New Roman', serif" : "'Times New Roman', Times, serif";
          else if (genericFamily === "serif" && !/arial|helvet|calibri|verdana|segoe|sans/.test(flat)) family = "'Times New Roman', Times, serif";
          else family = "Arial, Helvetica, sans-serif";
        }
        let weight = 400;
        if (/black|heavy|extrabold|ultrabold/.test(flat)) weight = 800;
        else if (/bold/.test(flat) && !/semibold|demibold/.test(flat)) weight = 700;
        else if (/semibold|demibold|medium/.test(flat)) weight = /medium/.test(flat) && !/semi|demi/.test(flat) ? 500 : 600;
        return { family: family, weight: weight, italic: /italic|oblique/.test(flat) };
      }

      // Turn one PDF page into one slide (page object, ready for pages[]).
      function convertPdfPage(pdf, pageNo, meta) {
        const lib = window.pdfjsLib;
        let page, cv, cx, vp, W, H, cw, ch, ux, uy;
        return pdf.getPage(pageNo).then(function (p) {
          page = p;
          const base = page.getViewport({ scale: 1 });
          const S = Math.min(96 / 72, 2000 / Math.max(base.width, base.height));      // PDF points -> slide pixels
          const q = Math.min(2, Math.max(1, 1600 / (base.width * S)));                // extra sharpness for the picture layers
          vp = page.getViewport({ scale: S * q });
          W = Math.round(base.width * S);
          H = Math.round(base.height * S);
          cw = Math.max(1, Math.round(vp.width));
          ch = Math.max(1, Math.round(vp.height));
          ux = W / cw; uy = H / ch;
          cv = document.createElement("canvas");
          cv.width = cw; cv.height = ch;
          cx = cv.getContext("2d", { willReadFrequently: true });
          cx.fillStyle = "#ffffff";
          cx.fillRect(0, 0, cw, ch);
          return page.render({ canvasContext: cx, viewport: vp }).promise;
        }).then(function () {
          return Promise.all([page.getTextContent(), page.getOperatorList().catch(function () { return null; })]);
        }).then(function (res) {
          const tc = res[0], opl = res[1];
          let data = cx.getImageData(0, 0, cw, ch).data;
          function px(x, y) {
            x = Math.max(0, Math.min(cw - 1, x | 0)); y = Math.max(0, Math.min(ch - 1, y | 0));
            const i = (y * cw + x) * 4;
            return [data[i], data[i + 1], data[i + 2]];
          }

          /* ----- 1. text lines ----- */
          const runs = [];
          tc.items.forEach(function (it) {
            if (!it.str) return;
            const m = lib.Util.transform(vp.transform, it.transform);
            if (Math.abs(m[1]) > 0.1 * Math.abs(m[0]) || Math.abs(m[2]) > 0.1 * Math.abs(m[3])) return;   // rotated or skewed text stays in the artwork
            const size = Math.hypot(m[2], m[3]);
            if (!(size >= 4)) return;
            const style = tc.styles[it.fontName] || {};
            runs.push({ str: it.str, x: m[4], y: m[5], size: size, w: (it.width || 0) * vp.scale, font: it.fontName, generic: style.fontFamily, asc: style.ascent || 0.85, desc: Math.abs(style.descent || 0.2) });
          });
          const lines = [];
          let cur = null;
          runs.forEach(function (r) {
            if (cur && r.font === cur.font && Math.abs(r.y - cur.y) < 0.3 * cur.size && Math.abs(r.size - cur.size) < 0.15 * cur.size) {
              const gap = r.x - (cur.x + cur.w);
              if (gap > -0.5 * cur.size && gap < 2.5 * cur.size) {
                if (gap > 0.18 * cur.size && !/\s$/.test(cur.str) && !/^\s/.test(r.str)) cur.str += " ";
                cur.str += r.str;
                cur.w = r.x + r.w - cur.x;
                return;
              }
            }
            cur = { str: r.str, x: r.x, y: r.y, size: r.size, w: r.w, font: r.font, generic: r.generic, asc: r.asc, desc: r.desc };
            lines.push(cur);
          });
          const textLines = lines.filter(function (l) { return /\S/.test(l.str); });

          textLines.forEach(function (l) {
            l.x0 = Math.floor(l.x - 1); l.x1 = Math.ceil(l.x + l.w + 1);
            l.y0 = Math.floor(l.y - l.asc * l.size); l.y1 = Math.ceil(l.y + l.desc * l.size);
            const ring = [];
            for (let x = l.x0; x <= l.x1; x += 3) { ring.push(px(x, l.y0 - 2)); ring.push(px(x, l.y1 + 2)); }
            for (let y = l.y0; y <= l.y1; y += 3) { ring.push(px(l.x0 - 2, y)); ring.push(px(l.x1 + 2, y)); }
            l.bg = modeColor(ring);
            let max = 0;
            const stepX = Math.max(1, Math.floor((l.x1 - l.x0) / 80)), stepY = Math.max(1, Math.floor((l.y1 - l.y0) / 20));
            for (let y = l.y0; y <= l.y1; y += stepY) for (let x = l.x0; x <= l.x1; x += stepX) max = Math.max(max, colorDist(px(x, y), l.bg));
            if (max < 60) { l.color = (l.bg[0] + l.bg[1] + l.bg[2]) / 3 > 128 ? "#111111" : "#ffffff"; return; }
            let sr = 0, sg = 0, sb = 0, n = 0;
            for (let y = l.y0; y <= l.y1; y += stepY) for (let x = l.x0; x <= l.x1; x += stepX) {
              const c = px(x, y);
              if (colorDist(c, l.bg) >= max * 0.8) { sr += c[0]; sg += c[1]; sb += c[2]; n++; }
            }
            l.color = toHex(sr / n, sg / n, sb / n);
          });
          // wipe the text out of the picture layers, so it is not drawn twice
          textLines.forEach(function (l) {
            cx.fillStyle = toHex(l.bg[0], l.bg[1], l.bg[2]);
            cx.fillRect(l.x0, l.y0, l.x1 - l.x0 + 1, l.y1 - l.y0 + 1);
          });
          data = cx.getImageData(0, 0, cw, ch).data;

          const edge = [];
          for (let x = 0; x < cw; x += 6) { edge.push(px(x, 1)); edge.push(px(x, ch - 2)); }
          for (let y = 0; y < ch; y += 6) { edge.push(px(1, y)); edge.push(px(cw - 2, y)); }
          const pageBg = modeColor(edge);

          /* ----- 2. rectangles and pictures from the drawing instructions ----- */
          const found = [];
          if (opl && lib.OPS) {
            const OPS = lib.OPS, mul = lib.Util.transform;
            let ctm = vp.transform.slice(), pending = null;
            const stack = [];
            const axis = function () { return Math.abs(ctm[1]) < 1e-3 && Math.abs(ctm[2]) < 1e-3; };
            const box = function (pts) {
              let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
              pts.forEach(function (p) {
                const X = ctm[0] * p[0] + ctm[2] * p[1] + ctm[4], Y = ctm[1] * p[0] + ctm[3] * p[1] + ctm[5];
                a = Math.min(a, X); b = Math.min(b, Y); c = Math.max(c, X); d = Math.max(d, Y);
              });
              return { x0: a, y0: b, x1: c, y1: d };
            };
            const rectOf = function (ops, args) {
              if (!axis()) return null;
              if (ops.length === 1 && ops[0] === OPS.rectangle) {
                return box([[args[0], args[1]], [args[0] + args[2], args[1] + args[3]]]);
              }
              const pts = [];
              let k = 0;
              for (let i = 0; i < ops.length; i++) {
                const o = ops[i];
                if (o === OPS.moveTo || o === OPS.lineTo) { pts.push([args[k], args[k + 1]]); k += 2; }
                else if (o === OPS.closePath) { /* nothing to read */ }
                else return null;
              }
              if (pts.length === 5 && pts[0][0] === pts[4][0] && pts[0][1] === pts[4][1]) pts.pop();
              if (pts.length !== 4) return null;
              const xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
              const ok = pts.every(function (p) { return (p[0] === Math.min.apply(null, xs) || p[0] === Math.max.apply(null, xs)) && (p[1] === Math.min.apply(null, ys) || p[1] === Math.max.apply(null, ys)); });
              return ok ? box(pts) : null;
            };
            for (let i = 0; i < opl.fnArray.length; i++) {
              const fn = opl.fnArray[i], a = opl.argsArray[i];
              if (fn === OPS.save) stack.push(ctm.slice());
              else if (fn === OPS.restore) { if (stack.length) ctm = stack.pop(); }
              else if (fn === OPS.transform) ctm = mul(ctm, a);
              else if (fn === OPS.paintFormXObjectBegin) { stack.push(ctm.slice()); if (a && a[0]) ctm = mul(ctm, a[0]); }
              else if (fn === OPS.paintFormXObjectEnd) { if (stack.length) ctm = stack.pop(); }
              else if (fn === OPS.constructPath) pending = rectOf(a[0], a[1]);
              else if (fn === OPS.fill || fn === OPS.eoFill || fn === OPS.fillStroke || fn === OPS.eoFillStroke || fn === OPS.closeFillStroke || fn === OPS.closeEOFillStroke) {
                if (pending) found.push(Object.assign({ kind: "rect" }, pending));
                pending = null;
              }
              else if (fn === OPS.stroke || fn === OPS.closeStroke || fn === OPS.endPath || fn === OPS.clip || fn === OPS.eoClip) pending = null;
              else if ((fn === OPS.paintImageXObject || fn === OPS.paintInlineImageXObject || fn === OPS.paintImageMaskXObject) && axis()) {
                found.push(Object.assign({ kind: "image" }, box([[0, 0], [1, 1]])));
              }
            }
          }

          const shapes = [];
          const seen = {};
          found.slice(0, 400).forEach(function (f) {
            const x0 = Math.max(0, Math.round(f.x0)), y0 = Math.max(0, Math.round(f.y0));
            const x1 = Math.min(cw, Math.round(f.x1)), y1 = Math.min(ch, Math.round(f.y1));
            const w = x1 - x0, h = y1 - y0;
            if (w < 1 || h < 1) return;
            if (w >= cw * 0.95 && h >= ch * 0.95) return;                    // the page background itself
            const key = f.kind + x0 + "," + y0 + "," + x1 + "," + y1;
            if (seen[key]) return;
            seen[key] = true;
            if (f.kind === "rect") {
              const inset = Math.min(2, Math.floor(Math.min(w, h) / 3));
              const cols = [];
              for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
                cols.push(px(x0 + inset + (w - 1 - 2 * inset) * i / 5, y0 + inset + (h - 1 - 2 * inset) * j / 5));
              }
              const mean = [0, 1, 2].map(function (k) { return cols.reduce(function (s, c) { return s + c[k]; }, 0) / cols.length; });
              if (cols.some(function (c) { return colorDist(c, mean) > 30; })) return;      // not one flat colour: leave it in the artwork
              if (colorDist(mean, pageBg) < 12) return;                                     // same as the page, nothing to see
              shapes.push({ kind: "rect", x0: x0, y0: y0, w: w, h: h, fill: toHex(mean[0], mean[1], mean[2]) });
            } else if (w >= 20 && h >= 20) {
              const c = document.createElement("canvas");
              c.width = w; c.height = h;
              c.getContext("2d").drawImage(cv, x0, y0, w, h, 0, 0, w, h);
              let url;
              try { url = w * h < 250000 ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.88); } catch (e) { return; }
              shapes.push({ kind: "image", x0: x0, y0: y0, w: w, h: h, url: url });
            }
          });

          // what the shapes and pictures cover is removed from the artwork layer
          shapes.forEach(function (s) {
            cx.fillStyle = toHex(pageBg[0], pageBg[1], pageBg[2]);
            cx.fillRect(s.x0, s.y0, s.w, s.h);
          });
          data = cx.getImageData(0, 0, cw, ch).data;
          let busy = 0, total = 0;
          for (let i = 0; i < data.length; i += 16) {
            total++;
            if (colorDist([data[i], data[i + 1], data[i + 2]], pageBg) > 24) busy++;
          }

          /* ----- 3. build the slide ----- */
          const holder = document.createElementNS(SVG_NS, "svg");
          if (busy / total > 0.0008) {
            let art;
            try { art = busy / total > 0.35 ? cv.toDataURL("image/jpeg", 0.9) : cv.toDataURL("image/png"); } catch (e) { art = ""; }
            if (art) holder.appendChild(svgEl("image", { href: art, x: 0, y: 0, width: W, height: H, preserveAspectRatio: "none", class: "canvas-item", "data-pdf": "artwork" }));
          }
          shapes.forEach(function (s) {
            const a = { x: +(s.x0 * ux).toFixed(2), y: +(s.y0 * uy).toFixed(2), width: +(s.w * ux).toFixed(2), height: +(s.h * uy).toFixed(2), class: "canvas-item" };
            if (s.kind === "rect") holder.appendChild(svgEl("rect", Object.assign(a, { fill: s.fill, "data-pdf": "shape" })));
            else holder.appendChild(svgEl("image", Object.assign(a, { href: s.url, preserveAspectRatio: "none", "data-pdf": "image" })));
          });
          textLines.forEach(function (l) {
            const f = fontFromPdf(realFontName(page, l.font), l.generic);
            const t = svgEl("text", {
              x: +(l.x * ux).toFixed(2), y: +(l.y * uy).toFixed(2), class: "canvas-item", "data-pdf": "text",
              "font-size": +(l.size * uy).toFixed(2), "font-weight": f.weight, fill: l.color,
              "font-family": f.family, "text-anchor": "start"
            });
            if (f.italic) t.setAttribute("font-style", "italic");
            t.style.whiteSpace = "pre";
            t.textContent = l.str.replace(/\s+$/, "");
            holder.appendChild(t);
          });

          const slide = makeBlankPage({ width: W, height: H, name: "PDF page " + pageNo });
          slide.bg = { mode: "solid", color: toHex(pageBg[0], pageBg[1], pageBg[2]), color2: "#2f7bff", direction: "diagonal" };
          slide.items = Array.prototype.map.call(holder.children, function (n) { return n.outerHTML; }).join("");
          slide.pdfId = meta.id;
          slide.pdfName = meta.name;
          slide.pdfPage = pageNo;
          slide.textCount = textLines.length;
          page.cleanup();
          return slide;
        });
      }

      function realFontName(page, id) {
        try { if (page.commonObjs.has(id)) return page.commonObjs.get(id).name; } catch (e) { /* not loaded */ }
        return id;
      }

      function importPdfFile(file, entry) {
        if (isReadOnly()) { uploadsSay("This shared design is view-only, so PDFs cannot be added."); return; }
        if (pdfBusy) { uploadsSay("Another PDF is still importing. Please wait a moment."); return; }
        pdfBusy = true;
        uploadsSay("Reading " + file.name + "\u2026");
        let imported = [];
        file.arrayBuffer().then(function (buf) {
          return loadPdfJs().then(function (lib) { return lib.getDocument({ data: new Uint8Array(buf) }).promise; });
        }).then(function (pdf) {
          const n = pdf.numPages;
          if (n > PDF_MAX_PAGES) throw new Error("too-many:" + n);
          const meta = { id: newId("pdf"), name: file.name };
          let chain = Promise.resolve();
          for (let i = 1; i <= n; i++) {
            chain = chain.then(function () {
              uploadsSay("Importing " + file.name + ": page " + i + " of " + n + "\u2026");
              return convertPdfPage(pdf, i, meta).then(function (slide) { imported.push(slide); });
            });
          }
          return chain.then(function () { return { meta: meta, n: n }; });
        }).then(function (done) {
          adoptPdfPages(imported, file.name);
          const withText = imported.filter(function (p) { return p.textCount > 0; }).length;
          const cover = imported[0].thumb || makeThumb(imported[0]);
          if (entry) { entry.pdf.id = done.meta.id; entry.pdf.pages = done.n; entry.thumb = cover; entry.file = file; if (window.__rearUploads) window.__rearUploads.refresh(); }
          else if (window.__rearUploads) {
            window.__rearUploads.addItem({ kind: "files", name: file.name, ext: "pdf", tags: file.name + " pdf document slides pages", pdf: { id: done.meta.id, pages: done.n }, thumb: cover, file: file });
          }
          uploadsSay(done.n + (done.n === 1 ? " slide" : " slides") + " created from " + file.name + "." +
            (withText < done.n ? " " + (done.n - withText) + " page(s) had no selectable text (scanned pages stay as pictures)." : ""));
        }).catch(function (err) {
          const name = err && err.name, msg = String(err && err.message || "");
          if (msg === "pdfjs-unavailable") uploadsSay("The PDF reader could not be loaded. Connect to the internet once, or put pdf.min.js and pdf.worker.min.js in a lib folder next to the site.");
          else if (name === "PasswordException") uploadsSay(file.name + " is password protected, so it cannot be imported.");
          else if (name === "InvalidPDFException") uploadsSay(file.name + " is not a valid PDF file.");
          else if (msg.indexOf("too-many:") === 0) uploadsSay("That PDF has " + msg.slice(9) + " pages. The limit is " + PDF_MAX_PAGES + " pages per import.");
          else { uploadsSay("Could not import " + file.name + "."); if (window.console) console.error("PDF import failed:", err); }
        }).then(function () { pdfBusy = false; });
      }

      // new slides join the deck; a brand-new empty deck is replaced so the count is exactly the PDF's page count
      function adoptPdfPages(list, fileName) {
        snapshotCurrent();
        const only = pages[0];
        const emptyDeck = pages.length === 1 && !only.items && only.bg.color.toLowerCase() === "#ffffff" && only.pat.type === "none";
        let first;
        if (emptyDeck) { pages = list; first = 0; }
        else { first = pages.length; pages = pages.concat(list); }
        if (!titleInput.value || /^Untitled design/i.test(titleInput.value)) titleInput.value = fileName.replace(/\.pdf$/i, "");
        pageIndex = first;
        loadPage(pages[pageIndex]);
        pages.forEach(function (p) { if (!p.thumb) makeThumb(p); });
        renderPageStrip();
        markDirty();
      }

      // saved designs remember where their slides came from, so the Uploads list can show them again
      function restorePdfEntries() {
        if (!window.__rearUploads) return;
        const seenIds = {};
        pages.forEach(function (p) {
          if (!p.pdfId || seenIds[p.pdfId]) return;
          seenIds[p.pdfId] = { name: p.pdfName || "PDF", count: 0, first: p };
        });
        pages.forEach(function (p) { if (p.pdfId) seenIds[p.pdfId].count++; });
        Object.keys(seenIds).forEach(function (id) {
          if (window.__rearUploads.hasPdf(id)) return;
          const info = seenIds[id];
          window.__rearUploads.addItem({ kind: "files", name: info.name, ext: "pdf", tags: info.name + " pdf document slides pages", pdf: { id: id, pages: info.count }, thumb: info.first.thumb || makeThumb(info.first) });
        });
      }

      window.addEventListener("rear-import-pdf", function (e) { importPdfFile(e.detail.file, null); });
      window.addEventListener("rear-open-pdf", function (e) {
        const entry = e.detail;
        const idx = pages.findIndex(function (p) { return p.pdfId === entry.pdf.id; });
        if (idx >= 0) { goToPage(idx); uploadsSay("Showing " + entry.name + " (slide " + (idx + 1) + ")."); }
        else if (entry.file) importPdfFile(entry.file, entry);
        else uploadsSay("Those slides are no longer in this design. Upload the PDF again to re-import it.");
      });

      /* ----- start-up ----- */
      pages = [makeBlankPage()];
      pages[0].filters = "";
      ctx.projectId = newId("pr");
      snapshotCurrent();
      makeThumb(pages[0]);
      renderPageStrip();
      setClean();
      renderSaved();
      refreshComments();
      if (!openFromHash() && new URLSearchParams(location.search).get("panel") === "projects") {
        const tab = document.querySelector('.top-tab[data-rail="projects"]');
        if (tab) tab.click();
      }

      // Notes & Timer
      const notesBtn = document.getElementById("toggle-notes-btn");
      const notesBar = document.getElementById("studio-notes-bar");
      if (notesBtn && notesBar) {
        notesBtn.addEventListener("click", function () {
          notesBar.hidden = !notesBar.hidden;
        });
      }

      const timerBtn = document.getElementById("toggle-timer-btn");
      const timerReadout = document.getElementById("studio-timer-readout");
      let timerSeconds = 0, timerRunning = false;
      setInterval(function () {
        if (!timerRunning || !timerReadout) return;
        timerSeconds += 1;
        const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
        const secs = String(timerSeconds % 60).padStart(2, "0");
        timerReadout.textContent = mins + ":" + secs;
      }, 1000);
      if (timerBtn) {
        timerBtn.addEventListener("click", function () {
          timerRunning = !timerRunning;
        });
      }

      // Zoom In (-), Slider, Zoom Out (+)
      const zoomSlider = document.getElementById("zoom-slider");
      const zoomReadout = document.getElementById("zoom-readout");
      const zoomWrap = document.getElementById("canvas-zoom-wrap");
      const zoomInBtn = document.getElementById("zoom-in-btn");
      const zoomOutBtn = document.getElementById("zoom-out-btn");

      let zoomPct = 100;
      function applyZoomLayout() {
        if (!zoomWrap) return;
        const k = zoomPct / 100;
        zoomWrap.style.transform = "scale(" + k + ")";
        // a transform does not change the layout box, so grow/shrink the margins to match
        // (otherwise a zoomed-in canvas is cut off and cannot be scrolled to)
        const mx = (zoomWrap.offsetWidth * (k - 1)) / 2, my = (zoomWrap.offsetHeight * (k - 1)) / 2;
        zoomWrap.style.margin = my + "px " + mx + "px";
      }
      function setZoom(pct) {
        const clamped = Math.max(25, Math.min(150, Math.round(pct)));
        zoomPct = clamped;
        if (zoomSlider) zoomSlider.value = clamped;
        if (zoomReadout) zoomReadout.textContent = clamped + "%";
        applyZoomLayout();
      }
      if (window.ResizeObserver && zoomWrap) new ResizeObserver(applyZoomLayout).observe(zoomWrap);
      window.addEventListener("resize", applyZoomLayout);
      // Ctrl/Cmd + mouse wheel zooms too
      const stageEl = document.querySelector(".stage-scroll");
      if (stageEl) stageEl.addEventListener("wheel", function (e) {
        if (!(e.ctrlKey || e.metaKey)) return;
        e.preventDefault();
        setZoom(zoomPct + (e.deltaY < 0 ? 10 : -10));
      }, { passive: false });

      zoomSlider?.addEventListener("input", function () { setZoom(Number(zoomSlider.value)); });
      zoomInBtn?.addEventListener("click", function () { setZoom(zoomPct + 10); });
      zoomOutBtn?.addEventListener("click", function () { setZoom(zoomPct - 10); });
    }
  }


  /* =======================================================
     2b. THEME (light / dark / system) AND STAR BACKGROUND
     ======================================================= */
  function initTheme() {
    const KEY = "rear-theme";
    const root = document.documentElement;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const OPTIONS = [
      { id: "light",  label: "\u2600 Light", title: "Light mode" },
      { id: "dark",   label: "\u263E Dark",  title: "Dark mode" },
      { id: "system", label: "Auto",         title: "Match my device" }
    ];

    let choice = "system";
    try { choice = localStorage.getItem(KEY) || "system"; } catch (e) {}
    if (!OPTIONS.some(function (o) { return o.id === choice; })) choice = "system";

    const box = el("div", "theme-switch");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Color theme");
    const topbar = document.querySelector(".topbar");
    if (!topbar) box.classList.add("theme-float");

    const buttons = OPTIONS.map(function (o) {
      const b = el("button", "", o.label);
      b.type = "button";
      b.title = o.title;
      b.dataset.theme = o.id;
      b.addEventListener("click", function () {
        choice = o.id;
        try { localStorage.setItem(KEY, choice); } catch (e) {}
        apply();
      });
      box.appendChild(b);
      return b;
    });
    if (document.getElementById("quick-start")) (topbar || document.body).appendChild(box);   // switcher lives on the homepage only

    function apply() {
      const mode = choice === "system" ? (query.matches ? "dark" : "light") : choice;
      root.dataset.mode = mode;
      root.dataset.theme = choice;
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.theme === choice));
      });
      document.dispatchEvent(new CustomEvent("rear-theme"));
    }

    if (query.addEventListener) query.addEventListener("change", apply);
    apply();
  }

  function initStars() {
    const cv = el("canvas");
    cv.id = "star-field";
    cv.setAttribute("aria-hidden", "true");
    document.body.insertBefore(cv, document.body.firstChild);
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const PALETTE = {
      dark:  { colors: ["255,255,255", "190,215,255", "255,226,150"], strength: 1 },
      light: { colors: ["29,95,214", "47,123,255", "240,160,20"], strength: 0.75 }
    };
    let W = 0, H = 0, stars = [], shooter = null, nextShot = 3000, raf = 0;
    const pointer = { x: -9999, y: -9999 };

    function mode() {
      return document.documentElement.dataset.mode === "dark" ? "dark" : "light";
    }

    function build() {
      const count = Math.max(40, Math.min(150, Math.round(W * H / 9000)));
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 0.6 + Math.random() * 1.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.6,
          drift: 0.01 + Math.random() * 0.04,
          c: Math.floor(Math.random() * 3)
        });
      }
    }

    function resize() {
      const oldW = W, oldH = H;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!stars.length || W !== oldW || Math.abs(H - oldH) > 120) build();
      if (reduce.matches) draw(0);
    }

    function draw(t) {
      const pal = PALETTE[mode()];
      ctx.clearRect(0, 0, W, H);

      stars.forEach(function (s) {
        const tw = 0.5 + 0.5 * Math.sin(t / 1000 * s.speed + s.phase);
        const dx = s.x - pointer.x, dy = s.y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = dist < 150 ? 1 - dist / 150 : 0;
        const a = Math.min(1, (0.2 + 0.8 * tw * tw + near * 0.6) * pal.strength);
        const r = s.r * (0.8 + 0.5 * tw + near * 1.2);
        const col = pal.colors[s.c];

        ctx.fillStyle = "rgba(" + col + "," + (a * 0.18).toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(s.x, s.y, r * 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(" + col + "," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.fill();

        if ((s.r > 1.5 && tw > 0.6) || near > 0.5) {
          const len = r * 5;
          ctx.strokeStyle = "rgba(" + col + "," + (a * 0.8).toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(s.x - len, s.y); ctx.lineTo(s.x + len, s.y);
          ctx.moveTo(s.x, s.y - len); ctx.lineTo(s.x, s.y + len);
          ctx.stroke();
        }
      });

      if (shooter) {
        const col = pal.colors[shooter.c];
        const tx = shooter.x - shooter.vx * 9, ty = shooter.y - shooter.vy * 9;
        const g = ctx.createLinearGradient(shooter.x, shooter.y, tx, ty);
        g.addColorStop(0, "rgba(" + col + "," + (0.9 * pal.strength).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + col + ",0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(shooter.x, shooter.y); ctx.lineTo(tx, ty); ctx.stroke();
      }
    }

    function step(t) {
      stars.forEach(function (s) {
        s.y -= s.drift;
        if (s.y < -6) { s.y = H + 6; s.x = Math.random() * W; }
      });
      if (!shooter && t > nextShot) {
        shooter = { x: W * (0.35 + Math.random() * 0.65), y: Math.random() * H * 0.4,
                    vx: -7, vy: 4, life: 0, c: Math.floor(Math.random() * 3) };
      }
      if (shooter) {
        shooter.x += shooter.vx; shooter.y += shooter.vy; shooter.life++;
        if (shooter.life > 70 || shooter.x < -50 || shooter.y > H + 50) {
          shooter = null;
          nextShot = t + 5000 + Math.random() * 6000;
        }
      }
    }

    function loop(t) {
      step(t);
      draw(t);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduce.matches || document.hidden) { draw(0); return; }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", function (e) { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    window.addEventListener("pointerup", function (e) {
      if (e.pointerType !== "mouse") { pointer.x = pointer.y = -9999; }
    });
    document.addEventListener("pointerleave", function () { pointer.x = pointer.y = -9999; });
    document.addEventListener("visibilitychange", start);
    document.addEventListener("rear-theme", start);
    if (reduce.addEventListener) reduce.addEventListener("change", start);

    resize();
    start();
  }


  /* =======================================================
     3. ACCOUNTS: Sign Up / Log In / Log Out (saved in localStorage)
     Works on every page. The studio talks to it through window.REARAuth.
     Passwords are never stored as plain text: each one is salted and hashed
     (PBKDF2 when the browser allows it). This is a local, offline account:
     it lives only in this browser, so there is no "forgot password".
     ======================================================= */
  const USERS_KEY = "rear-users";
  const SESSION_KEY = "rear-session";

  const REARAuth = (function () {
    const listeners = [];
    let beforeLogOut = null;

    function readJSON(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
    }
    function writeJSON(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }

    /* ----- hashing ----- */
    const SHA_H = [], SHA_K = [];
    (function () {
      let n = 2, count = 0;
      function isPrime(x) { for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; }
      while (count < 64) {
        if (isPrime(n)) {
          if (count < 8) SHA_H[count] = (Math.pow(n, 0.5) % 1 * 4294967296) | 0;
          SHA_K[count] = (Math.pow(n, 1 / 3) % 1 * 4294967296) | 0;
          count++;
        }
        n++;
      }
    })();

    // small pure-JS SHA-256, only used when the browser has no crypto.subtle (for example plain http on a network)
    function sha256Hex(str) {
      const s = unescape(encodeURIComponent(str)), bytes = [];
      for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
      const bitLen = bytes.length * 8;
      bytes.push(0x80);
      while (bytes.length % 64 !== 56) bytes.push(0);
      const hi = Math.floor(bitLen / 4294967296), lo = bitLen >>> 0;
      bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255,
                 (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
      const h = SHA_H.slice(), w = new Array(64);
      for (let i = 0; i < bytes.length; i += 64) {
        for (let t = 0; t < 16; t++) {
          w[t] = (bytes[i + t * 4] << 24) | (bytes[i + t * 4 + 1] << 16) | (bytes[i + t * 4 + 2] << 8) | bytes[i + t * 4 + 3];
        }
        for (let t = 16; t < 64; t++) {
          const a = w[t - 15], b = w[t - 2];
          const s0 = ((a >>> 7) | (a << 25)) ^ ((a >>> 18) | (a << 14)) ^ (a >>> 3);
          const s1 = ((b >>> 17) | (b << 15)) ^ ((b >>> 19) | (b << 13)) ^ (b >>> 10);
          w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
        }
        let a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
        for (let t = 0; t < 64; t++) {
          const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
          const ch = (e & f) ^ (~e & g);
          const t1 = (hh + S1 + ch + SHA_K[t] + w[t]) | 0;
          const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
          const maj = (a & b) ^ (a & c) ^ (b & c);
          const t2 = (S0 + maj) | 0;
          hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
        }
        h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
        h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
      }
      return h.map(function (x) { return ("00000000" + (x >>> 0).toString(16)).slice(-8); }).join("");
    }

    function toHex(buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    }

    function randomSalt() {
      const a = new Uint8Array(16);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a);
      else for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
      return toHex(a);
    }

    function canPbkdf2() { return !!(window.crypto && crypto.subtle && window.TextEncoder); }

    function hashPassword(password, salt, algo) {
      if (algo === "pbkdf2") {
        if (!canPbkdf2()) return Promise.reject(new Error("no-crypto"));
        const enc = new TextEncoder();
        return crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]).then(function (key) {
          return crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 120000, hash: "SHA-256" }, key, 256);
        }).then(toHex);
      }
      let out = salt + ":" + password;
      for (let i = 0; i < 2000; i++) out = sha256Hex(out + salt);
      return Promise.resolve(out);
    }

    /* ----- users ----- */
    function users() { return readJSON(USERS_KEY, []); }
    function norm(s) { return String(s || "").trim().toLowerCase(); }
    function findUser(identifier) {
      const q = norm(identifier);
      if (!q) return null;
      return users().filter(function (u) { return norm(u.email) === q || norm(u.username) === q; })[0] || null;
    }
    function publicUser(u) { return u ? { id: u.id, username: u.username, email: u.email } : null; }
    function current() {
      const s = readJSON(SESSION_KEY, null);
      if (!s || !s.userId) return null;
      return publicUser(users().filter(function (u) { return u.id === s.userId; })[0]);
    }
    function emit() { const u = current(); listeners.forEach(function (fn) { try { fn(u); } catch (e) {} }); }

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const NAME_RE = /^[A-Za-z0-9_.\- ]{3,20}$/;

    function signUp(data) {
      const username = String(data.username || "").trim();
      const email = String(data.email || "").trim();
      const password = String(data.password || "");
      if (!NAME_RE.test(username)) return Promise.resolve({ ok: false, field: "username", error: "Username must be 3 to 20 characters: letters, numbers, spaces, dots, dashes or underscores." });
      if (!EMAIL_RE.test(email)) return Promise.resolve({ ok: false, field: "email", error: "Enter a valid email address, like name@example.com." });
      if (password.length < 6) return Promise.resolve({ ok: false, field: "password", error: "Your password needs at least 6 characters." });
      if (findUser(email)) return Promise.resolve({ ok: false, field: "email", error: "An account with that email already exists. Try logging in." });
      if (findUser(username)) return Promise.resolve({ ok: false, field: "username", error: "That username is taken. Pick another one." });

      const algo = canPbkdf2() ? "pbkdf2" : "sha256js";
      const salt = randomSalt();
      return hashPassword(password, salt, algo).then(function (hash) {
        const user = { id: "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
                       username: username, email: email, salt: salt, algo: algo, hash: hash, created: Date.now() };
        const list = users();
        list.push(user);
        if (!writeJSON(USERS_KEY, list)) return { ok: false, field: "", error: "Your browser could not save the account (storage is full or blocked)." };
        writeJSON(SESSION_KEY, { userId: user.id });
        emit();
        return { ok: true, user: publicUser(user) };
      }, function () {
        return { ok: false, field: "", error: "Your browser could not secure the password. Try another browser." };
      });
    }

    function logIn(identifier, password) {
      if (!String(identifier || "").trim()) return Promise.resolve({ ok: false, field: "identifier", error: "Enter your email or username." });
      if (!password) return Promise.resolve({ ok: false, field: "password", error: "Enter your password." });
      const user = findUser(identifier);
      if (!user) return Promise.resolve({ ok: false, field: "identifier", error: "No account found with that email or username." });
      return hashPassword(password, user.salt, user.algo).then(function (hash) {
        if (hash !== user.hash) return { ok: false, field: "password", error: "Wrong password. Please try again." };
        writeJSON(SESSION_KEY, { userId: user.id });
        emit();
        return { ok: true, user: publicUser(user) };
      }, function () {
        return { ok: false, field: "", error: "This browser cannot check that password right now." };
      });
    }

    function logOut() {
      try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
      emit();
    }

    // the studio can ask "is it safe to log out?" first (unsaved work)
    function requestLogOut() {
      return Promise.resolve(beforeLogOut ? beforeLogOut() : true).then(function (ok) {
        if (ok) logOut();
        return !!ok;
      });
    }

    /* ----- saved projects live under the account ----- */
    function projectsKey(userId) { return "rear-projects:" + userId; }
    function getProjects(userId) { return userId ? readJSON(projectsKey(userId), []) : []; }
    function setProjects(userId, list) { return writeJSON(projectsKey(userId), list); }

    return {
      current: current, signUp: signUp, logIn: logIn, logOut: logOut, requestLogOut: requestLogOut,
      onChange: function (fn) { listeners.push(fn); },
      setBeforeLogOut: function (fn) { beforeLogOut = fn; },
      getProjects: getProjects, setProjects: setProjects,
      readJSON: readJSON, writeJSON: writeJSON,
      allUsers: users, openModal: function () {}
    };
  })();
  window.REARAuth = REARAuth;

  function initAccount() {
    const body = document.body;
    const modal = document.createElement("div");
    modal.id = "auth-modal";
    modal.className = "modal-backdrop";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="modal-dialog auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">' +
        '<button type="button" class="tb-btn auth-close" aria-label="Close">\u00D7</button>' +
        '<h2 id="auth-title">Your REAR Studio account</h2>' +
        '<div class="auth-tabs" role="tablist">' +
          '<button type="button" role="tab" class="auth-tab is-active" data-auth-tab="login" aria-selected="true">Log In</button>' +
          '<button type="button" role="tab" class="auth-tab" data-auth-tab="signup" aria-selected="false">Sign Up</button>' +
        '</div>' +
        '<p id="auth-context" class="auth-context" hidden></p>' +
        '<form id="login-form" class="auth-form" novalidate>' +
          '<label class="auth-field">Email or username<input type="text" id="login-id" autocomplete="username"></label>' +
          '<label class="auth-field">Password<input type="password" id="login-password" autocomplete="current-password"></label>' +
          '<label class="auth-check"><input type="checkbox" data-show-password> Show password</label>' +
          '<p class="form-error" id="login-error" role="alert" hidden></p>' +
          '<button type="submit" class="btn-apply">Log In</button>' +
          '<button type="button" class="tb-btn auth-later" data-auth-later>Maybe later</button>' +
          '<p class="auth-switch">New here? <button type="button" class="link-btn" data-auth-tab="signup">Create an account</button></p>' +
        '</form>' +
        '<form id="signup-form" class="auth-form" novalidate hidden>' +
          '<label class="auth-field">Username / nickname<input type="text" id="signup-username" autocomplete="nickname" maxlength="20"></label>' +
          '<label class="auth-field">Email<input type="email" id="signup-email" autocomplete="email"></label>' +
          '<label class="auth-field">Password (at least 6 characters)<input type="password" id="signup-password" autocomplete="new-password"></label>' +
          '<label class="auth-check"><input type="checkbox" data-show-password> Show password</label>' +
          '<p class="auth-reminder"><strong>Remember these:</strong> your username or email and your password are the only way back in. ' +
          'The account is saved in this browser only, so there is no password reset.</p>' +
          '<p class="form-error" id="signup-error" role="alert" hidden></p>' +
          '<button type="submit" class="btn-apply">Create Account</button>' +
          '<button type="button" class="tb-btn auth-later" data-auth-later>Maybe later</button>' +
          '<p class="auth-switch">Already have an account? <button type="button" class="link-btn" data-auth-tab="login">Log in</button></p>' +
        '</form>' +
        '<div id="auth-welcome" class="auth-welcome" hidden>' +
          '<h3 id="auth-welcome-title">Account created!</h3>' +
          '<p>Please write these down so you never lose access:</p>' +
          '<ul class="auth-welcome-list"><li>Username: <strong id="welcome-username"></strong></li><li>Email: <strong id="welcome-email"></strong></li><li>Password: the one you just typed</li></ul>' +
          '<p class="auth-reminder">Your designs are now saved under this account in this browser. We cannot recover a forgotten password.</p>' +
          '<button type="button" class="btn-apply" id="auth-welcome-done">Start designing</button>' +
        '</div>' +
      '</div>';
    body.appendChild(modal);

    const tabs = modal.querySelectorAll("[data-auth-tab]");
    const loginForm = modal.querySelector("#login-form");
    const signupForm = modal.querySelector("#signup-form");
    const welcome = modal.querySelector("#auth-welcome");
    const context = modal.querySelector("#auth-context");
    const tabBar = modal.querySelector(".auth-tabs");
    let lastFocus = null;

    function showTab(name) {
      modal.querySelectorAll(".auth-tab").forEach(function (t) {
        const on = t.dataset.authTab === name;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      loginForm.hidden = name !== "login";
      signupForm.hidden = name !== "signup";
      welcome.hidden = true;
      tabBar.hidden = false;
      modal.querySelectorAll(".form-error").forEach(function (p) { p.hidden = true; });
    }

    function openModal(tab, message) {
      lastFocus = document.activeElement;
      showTab(tab || "login");
      context.textContent = message || "";
      context.hidden = !message;
      modal.hidden = false;
      const first = (tab === "signup" ? signupForm : loginForm).querySelector("input");
      if (first) first.focus();
    }
    function closeModal() {
      modal.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    REARAuth.openModal = openModal;

    tabs.forEach(function (t) { t.addEventListener("click", function () { showTab(t.dataset.authTab); }); });
    modal.querySelector(".auth-close").addEventListener("click", closeModal);
    modal.querySelectorAll("[data-auth-later]").forEach(function (b) { b.addEventListener("click", closeModal); });
    modal.addEventListener("pointerdown", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });
    modal.querySelector("#auth-welcome-done").addEventListener("click", closeModal);
    modal.querySelectorAll("[data-show-password]").forEach(function (box) {
      box.addEventListener("change", function () {
        const form = box.closest("form");
        form.querySelectorAll('input[type="password"], input[data-pw]').forEach(function (i) {
          i.type = box.checked ? "text" : "password";
          i.dataset.pw = "1";
        });
      });
    });

    function fail(id, message) {
      const p = modal.querySelector(id);
      p.textContent = message;
      p.hidden = false;
    }

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      loginForm.querySelector("#login-error").hidden = true;
      const btn = loginForm.querySelector(".btn-apply");
      btn.disabled = true;
      REARAuth.logIn(loginForm.querySelector("#login-id").value, loginForm.querySelector("#login-password").value).then(function (res) {
        btn.disabled = false;
        if (!res.ok) { fail("#login-error", res.error); return; }
        loginForm.reset();
        closeModal();
      });
    });

    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      signupForm.querySelector("#signup-error").hidden = true;
      const btn = signupForm.querySelector(".btn-apply");
      btn.disabled = true;
      REARAuth.signUp({
        username: signupForm.querySelector("#signup-username").value,
        email: signupForm.querySelector("#signup-email").value,
        password: signupForm.querySelector("#signup-password").value
      }).then(function (res) {
        btn.disabled = false;
        if (!res.ok) { fail("#signup-error", res.error); return; }
        signupForm.reset();
        signupForm.hidden = true;
        loginForm.hidden = true;
        tabBar.hidden = true;
        context.hidden = true;
        modal.querySelector("#welcome-username").textContent = res.user.username;
        modal.querySelector("#welcome-email").textContent = res.user.email;
        welcome.hidden = false;
      });
    });

    /* ----- header buttons (every element with data-account-slot) ----- */
    function renderSlots() {
      const user = REARAuth.current();
      document.querySelectorAll("[data-account-slot]").forEach(function (slot) {
        slot.innerHTML = "";
        if (!user) {
          const b = el("button", "account-btn", "Log in / Sign up");
          b.type = "button";
          b.addEventListener("click", function () { openModal("login"); });
          slot.appendChild(b);
          return;
        }
        const wrap = el("div", "account-menu-wrap");
        const b = el("button", "account-btn is-user");
        b.type = "button";
        b.setAttribute("aria-haspopup", "true");
        b.setAttribute("aria-expanded", "false");
        b.title = "Signed in as " + user.email;
        b.appendChild(el("span", "account-avatar", user.username.charAt(0).toUpperCase()));
        b.appendChild(el("span", "account-name", user.username));
        const menu = el("div", "account-menu");
        menu.hidden = true;
        const profile = el("div", "account-profile");
        profile.innerHTML = '<span class="account-profile-label">SIGNED IN</span>';
        const profileName = el("strong", "account-profile-name", user.username);
        const profileEmail = el("span", "account-profile-email", user.email);
        profile.appendChild(profileName);
        profile.appendChild(profileEmail);
        menu.appendChild(profile);
        const mine = el("a", "", "My projects");
        mine.href = "studio.html?panel=projects";
        if (document.getElementById("canvas")) {
          const homeItem = el("a", "", "Homepage");
          homeItem.href = "index.html";
          menu.appendChild(homeItem);
        }
        const out = el("button", "", "Log out");
        out.type = "button";
        out.addEventListener("click", function () { menu.hidden = true; REARAuth.requestLogOut(); });
        menu.appendChild(mine);
        menu.appendChild(out);
        b.addEventListener("click", function (e) {
          e.stopPropagation();
          menu.hidden = !menu.hidden;
          b.setAttribute("aria-expanded", String(!menu.hidden));
        });
        wrap.appendChild(b);
        wrap.appendChild(menu);
        slot.appendChild(wrap);
      });
    }
    document.addEventListener("click", function () {
      document.querySelectorAll(".account-menu").forEach(function (m) { m.hidden = true; });
    });

    REARAuth.onChange(renderSlots);
    renderSlots();

    /* ----- the log in frame appears first, once per visit; X or "Maybe later" continues as a guest ----- */
    let asked = false;
    try { asked = sessionStorage.getItem("rear-login-asked") === "1"; } catch (e) {}
    if (!REARAuth.current() && !asked) {
      try { sessionStorage.setItem("rear-login-asked", "1"); } catch (e) {}
      openModal("login", "Log in or sign up to save your designs and files. You can also close this and look around \u2013 you will need an account only to save.");
    }
  }

  /* =======================================================
     RUN THE RIGHT CODE FOR THE CURRENT PAGE
     ======================================================= */
  initTheme();
  initStars();
  initAccount();

  if (document.getElementById("quick-start")) {
    initHome();
  }

  if (document.getElementById("tpl-all")) {
    initTemplatesPage();
  }

  if (document.getElementById("canvas")) {
    initStudio();
  }

})();