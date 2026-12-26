/**
 * EVERYTHING you might want to edit lives in this file:
 * your details, every line of text, your jobs, your wins and your projects.
 * Icon names come from src/components/Icon.tsx.
 */
import type { IconName } from "@/components/Icon";

export type ArtName = "ticket" | "crowd" | "interviews" | "score" | "seats";

export type Project = {
  slug: string; // the page address: /works/<slug>
  name: string;
  category: string; // the filters on Works come from this
  year: string;
  description: string;
  link: string;
  repo?: string;
  image: string; // file in public/projects/
  color: string; // the project's own colour, used for the soft tint behind it
  featured: boolean; // shown in the card deck on Home
  role: string;
  outcome: string; // a real result, never an invented one
  gallery: { src: string; alt: string; phone?: boolean }[];
  sections: { title: string; body: string }[];
  decisions: { question: string; chose: string; instead: string; because: string }[];
};

export const site = {
  name: "Tejas Jadhav",
  role: "Full Stack Developer, Product Designer, Builder",
  city: "Nashik",
  timeZone: "Asia/Kolkata",
  url: "", // your own domain, e.g. "https://yourname.com". Leave "" to use the Vercel address.
  accent: "#5B3DF5",

  // ---------- Contact ----------
  email: "tejas.jadhav.cse@gmail.com",
  whatsapp: "919356016156", // country code + number, digits only
  phone: "+91 93560 16156", // the same number, as people read it
  calendar: "https://calendar.app.google/UKyvCzWZzJQ7rXYeA",
  orcid: "0009-0007-3938-2009",
  linkedin: "https://www.linkedin.com/in/jadhavtejas",
  otherLinks: [
    { label: "GitHub", url: "https://github.com/tejas-jadhav-cse" },
    { label: "X", url: "https://x.com/TejasCse" },
    { label: "Instagram", url: "https://www.instagram.com/tejasjadhav.community" },
    { label: "ORCID", url: "https://orcid.org/0009-0007-3938-2009" },
  ],
  cv: "/cv.pdf",
  cvName: "Tejas_Jadhav_Resume.pdf", // the name people see when they download it

  // ---------- Home ----------
  headline: ["Quiet guy.", "Surprisingly full rooms."],
  intro: "I design products, write the code, find the sponsors and run the event. Then I go home and cook.",
  interruptCaption: "Go on. My surprised face is ready.",
  downloadCaption: "One page. Zero calories. Take me home.",

  // The Designer on the first screen: what to pick up, how far to move it
  // [right, down, size], the label while it moves and what they say about it
  designer: [
    { on: "headline", move: [26, -12, 1.05], note: "Tracking −5.5%", says: "bigger. no, cuter." },
    { on: "intro", move: [-30, 6, 1], note: "Gap 24", says: "a little to the left..." },
    { on: "button", move: [0, -10, 1.16], note: "Radius 999", says: "please click me" },
    { on: "tabs", move: [22, 6, 1], note: "Auto layout, 6", says: "wait, who moved this?" },
    { on: "badge", move: [0, -8, 1.12], note: "Hug, 12", says: "aww. ship it." },
  ] as { on: string; move: [number, number, number]; note: string; says: string }[],
  atWork: {
    Host: { icon: "door", says: "come in, come in" },
    Closer: { icon: "coin", says: "₹8 lakh. ka-ching." },
  } as { [role: string]: { icon: IconName; says: string } },
  kitchen: ["Five more minutes.", "Hey! No peeking.", "Biryani first. Bugs later.", "Okay, one spoon.", "You’re staying for dinner, right?"],

  // Your visitor's own cursor
  you: { name: "You", idle: ["You (still there?)", "You, frozen by beauty", "You, thinking about lunch"] },

  // Little push notifications while scrolling. `at` is how far down the page (0 to 1).
  nudges: [
    { page: "/", at: 0.2, icon: "pot", tint: "#FFE9D6", title: "Your idea is getting cold", text: "Send it before it goes soggy." },
    { page: "/", at: 0.52, icon: "heart", tint: "#FFE1EC", title: "We need to talk", text: "You’ve been scrolling for a while and still no hi?" },
    { page: "/about", at: 0.35, icon: "smile", tint: "#FFF1C2", title: "This is getting serious", text: "You already know my CGPA. I don’t even know your name." },
    { page: "/works", at: 0.45, icon: "coin", tint: "#DDF7E5", title: "One seat left: number six", text: "Yours has a cushion. Just saying." },
  ] as { page: string; at: number; icon: IconName; tint: string; title: string; text: string }[],

  places: [
    "SECT India",
    "ELRON",
    "Udaan Sathi",
    "Civora Nexus",
    "ML Nashik",
    "Sandip University",
    "Vodafone Idea Foundation",
    "Grothify",
    "FOSS Club",
    "IRFC",
  ],

  // {icon} puts a small drawing in the sentence
  statement:
    "I listen {headphones} first. Then I draw it, build {laptop} it, sell it, and stand at the door {door} on the day, checking that people are having a good time.",

  // Photos drifting under the first screen. `image: null` shows a placeholder:
  // put your photo in public/moments/ and write its path, e.g. "/moments/stage.webp".
  // `alt` says what is in the photo, `caption` is what people read on hover.
  strip: [
    { image: "/moments/garba.webp", alt: "A packed hall at the Garba festival, under a gold chandelier", caption: "Told you. Full room.", wide: true, tint: "#FFE9D6", icon: "mic", position: "50% 50%" },
    { image: "/moments/nasa-mentor.webp", alt: "A NASA Hacks 2025 mentor card", caption: "Proof, in case my mom asks", wide: false, tint: "#EFEBFF", icon: "ticket", position: "55% 50%" },
    { image: "/moments/sunhacks.webp", alt: "SUNHacks winners and organisers on stage with giant cheques", caption: "Nobody looked at the same camera", wide: true, tint: "#DDF7E5", icon: "star", position: "50% 60%" },
    { image: null, alt: "Photo: me on a mic", caption: "Quiet guy, minute eleven", wide: false, tint: "#FFE1EC", icon: "mic", position: "50% 50%" },
    { image: "/moments/nasa-hackathon.webp", alt: "Teams and mentors around a long table at NASA Hacks", caption: "Everyone listening. My favourite sound", wide: true, tint: "#DDEBFF", icon: "headphones", position: "25% 50%" },
    { image: null, alt: "Photo: SECT India meetup", caption: "It got out of hand, nicely", wide: true, tint: "#FFF1C2", icon: "smile", position: "50% 50%" },
    { image: null, alt: "Photo: me, cooking", caption: "Biryani in progress. Do not disturb", wide: false, tint: "#FFE9D6", icon: "pot", position: "50% 50%" },
    { image: null, alt: "Photo: Navodaya friends", caption: "Hostel gang. Still in touch", wide: true, tint: "#DDEBFF", icon: "heart", position: "50% 50%" },
  ] as { image: string | null; alt: string; caption: string; wide: boolean; tint: string; icon: IconName; position: string }[],

  // The NASA Hacks story on Home
  nasa: {
    title: ["No laptop this time.", "Just a badge."],
    beats: [
      { when: "2024", text: "I walked in with a laptop and walked out a winner." },
      { when: "2025, my phone rings", text: "“Tejas, we’re locking mentors. We want you to judge too.” I checked the caller ID. Twice." },
      { when: "The next 3 seconds", text: "Third year. Backend guy. Judge, mentor and sponsor? Weird. Weird. Weird." },
      { when: "Second 4", text: "Okay, I like it here." },
    ],
    badge: [
      { name: "Judge", color: "#FFC531", line: "You made it fun. And impossible." },
      { name: "Mentor", color: "#7BE4FF", line: "Drop your link. I’ll actually open it." },
      { name: "Sponsor", color: "#17C964", line: "SECT India said hi, and people showed up." },
    ],
    room: [
      "Students coded like tomorrow depended on it.",
      "Mentors argued, but kindly.",
      "Organisers turned chaos into choreography.",
    ],
    last: "We don’t follow trends. We host them.",
    photo: { image: "/moments/nasa-hackathon.webp", alt: "Teams and mentors around a long table at NASA Hacks, Sandip University" },
  },

  moments: {
    event: {
      image: "/moments/nasa-mentor.webp",
      alt: "A NASA Hacks 2025 mentor card held up in front of Sandip University",
      text: ["Mentored and judged ", "NASA Hacks 2025", ". They gave me a card and everything."],
    },
    festival: {
      image: "/moments/garba.webp",
      alt: "A packed hall facing a lit stage, under a large gold chandelier",
      text: ["Organised a ", "Garba festival", ". I kept the list, everyone else kept the beat."],
    },
  },

  numbers: [
    { prefix: "", value: 20, suffix: "+", label: "Events hosted" },
    { prefix: "₹", value: 8, suffix: "L", label: "Sponsorship raised" },
    { prefix: "", value: 4000, suffix: "+", label: "In SECT India" },
    { prefix: "", value: 30, suffix: "+", label: "User interviews" },
  ],

  review: {
    chat: [
      { me: false, text: "Who’s that on your wallpaper?" },
      { me: true, text: "My brother, Tejas." },
      { me: false, text: "Tejas Jadhav? Nashik? Sandip University?" },
      { me: true, text: "...yes?" },
      { me: false, text: "He mentored us at the NASA hackathon! Call me when he comes to Pune." },
    ],
    caption: "A student, in my brother’s room. I wasn’t there. My brother was very proud.",
  },

  room: {
    people: 4000,
    title: ["A room for 4,000.", "The quiet one is me."],
    text: "SECT India, one dot per person. I’m the black one, pretending to be normal. Come find me.",
    hint: "psst. here.",
    // One line per poke. After the last one, the "I’m listening" card opens.
    found: [
      "You picked me out of 4,000 people? I’m blushing.",
      "Hehe. That tickles.",
      "Do that again and we’re officially friends.",
      "Okay, friend. Tell me everything.",
    ],
  },

  hobbies: [
    { name: "Odd cubes", icon: "cube", line: "Mirror, square, triangle. The normal one is resting." },
    { name: "Carrom", icon: "carrom", line: "My favourite game. I go quiet, which people find worrying." },
    { name: "Chess", icon: "rook", line: "I’m polite until move twelve." },
    { name: "Cooking", icon: "pot", line: "Many cuisines. The smoke alarm and I are on good terms." },
    { name: "Chocolate", icon: "chocolate", line: "" },
    { name: "Maps", icon: "globe", line: "Geography, history, politics. Same story, three angles." },
    { name: "Politics", icon: "ballot", line: "Better than any web series. Every side gets ten minutes, then chai." },
    { name: "Economics", icon: "coin", line: "I like knowing where the money went." },
  ] as { name: string; icon: IconName; line: string }[],

  // The Chocolate tab: a bar you can take pieces from
  chocolate: {
    lines: [
      "I share most things. Even this. Take a piece.",
      "One for you.",
      "One for the bus ride home.",
      "One for your mom. Say hi to her.",
      "One because Mondays exist.",
      "Someone’s hungry.",
      "I’m not counting. (Six.)",
      "One piece left. Let’s be mature about this.",
    ],
    last: "That one is mine. I love you, but no.",
    more: "Fine, open another bar",
  },

  // When the kitchen opens, in 24-hour Nashik time. {time} counts down live.
  dinner: {
    hour: 20,
    minute: 30,
    before: "I start cooking in {time}. Say it before the onions make me cry.",
    during: "I’m cooking right now. Message anyway, I’ll reply with one hand.",
  },

  // "Think, design, build" on Home
  process: {
    think: {
      line: "I listen for ten minutes first. At Udaan Sathi that meant 30+ interviews before a single screen.",
      notes: ["Who is this for?", "What is the one thing they should do?", "What can I remove?"],
    },
    design: { line: "My favourite craft. I notice bad buttons at dinner." },
    build: { line: "Then I write it myself. TypeScript, React and Next.js, with Node.js and a database behind them." },
    // The little card that gets sketched, designed and built
    card: { title: "Half an idea?", text: "I like it at that stage.", button: "Interrupt me" },
  },

  // The goodbye at the end of each page
  goodbye: {
    home: { title: ["Got something", "half finished?"], text: "I like it at that stage. Bring it before it goes soggy." },
    about: { title: ["Any questions?"], text: "I have a few for you too. Mostly about your favourite biryani." },
    works: { title: ["Want to be the sixth?"], text: "Tell me the problem. Skip the deck. Keep the gossip." },
  },
  contactTitle: ["Your turn.", "I’m listening."],
  contactText: "I don’t bite. Unless it’s chocolate.",
  signOff: "Made in Nashik, after dinner.",
  coffee: { wrong: "right", right: "wrong.", instead: "Don’t take the code. Take a coffee with me.", cheers: "Cheers!" },

  // ---------- About ----------
  photo: "/me.webp",
  tagline: "Designer, developer, and the person holding the mic",
  hats: [
    { icon: "cursor", label: "Product design" },
    { icon: "laptop", label: "Full stack" },
    { icon: "coin", label: "Sponsorship" },
    { icon: "mic", label: "Events" },
    { icon: "lock", label: "Security" },
    { icon: "headphones", label: "Listening" },
  ] as { icon: IconName; label: string }[],
  story:
    "I was the shy one in college. Somebody opened a door for me, and I’ve been holding it open for other people since. I like new points of view, seniors who tell the truth, and rooms where nobody is checking their phone.",

  education: {
    school: "Sandip University, Nashik",
    course: "B.Tech, Computer Science and Engineering",
    period: "2023 to 2027",
    image: "/moments/campus.webp",
    alt: "The Sandip University campus from above, with green hills behind it",
    facts: [
      { label: "CGPA", prefix: "", value: 8.3, suffix: "" },
      { label: "Events hosted", prefix: "", value: 20, suffix: "+" },
    ],
    // **bold** works here
    points: [
      "First ever **training and placement coordinator**, and first ever student intern",
      "Led the **FOSS Club** and **ML Nashik** on campus",
      "**University Technical Secretary** on the student council",
    ],
    rolesTitle: "Came in shy and slightly offended. Then I started things. (12 of them.)",
    roles: [
      "1st ever placement coordinator",
      "1st ever student intern",
      "Council advisor",
      "University Technical Secretary",
      "Tech Clubs Chairperson",
      "FOSS Club lead",
      "SECT chapter lead",
      "CS association lead",
      "AI/ML and Robotics president",
      "Design head, SUN Leads",
      "Tech lead, SUN Event Club",
      "Hostel food president",
    ],
  },

  school: {
    name: "Navodaya",
    full: "PM SHRI Jawahar Navodaya Vidyalaya",
    text: "One of India’s most prestigious schools. Money can’t get you in, only a test can. It gave me a hostel, a class 9 migration and most of my personality.",
    detail: "CBSE. President of the Computer Literacy club. Winner, Junior Smart India Hackathon 2022.",
    gifts: ["Discipline", "Creativity", "Exposure", "Hostel life", "Sports", "Culture", "Leadership", "Friends for life"],
    credit: { text: "School drawing from pngtree.com", url: "https://pngtree.com/freepng/online-education-university-building-3d-illustration-kit_14582771.html" },
  },

  // One dot per month since July 2023. `at` counts months from there (0 = July 2023).
  months: {
    count: 42,
    stories: [
      { at: 0, text: "My friends got dream colleges. I got Sandip University. Rock bottom had an admission form." },
      { at: 13, text: "Got bored of rock bottom. Started SECT India. Now it’s 4,000+ people." },
      { at: 17, text: "Civora Nexus. Usability went from 62 to 85. Fewer people got lost." },
      { at: 25, text: "Udaan Sathi. Talked to 30+ strangers. Got paid for being nosy." },
      { at: 29, text: "Started building ELRON. Free for life, like my advice." },
      { at: 31, text: "Security and the ERP team. Yes, the same Sandip University." },
      { at: 41, text: "Still going. Slightly louder." },
    ],
  },

  paper: {
    title: "Astrophysics, New Horizons: Making the Most of a Generational Opportunity",
    where: "IJARIIE, Volume 9, Issue 6, 2023. Co-author.",
    joke: "Aliens reviewed it. They had notes.",
  },

  // Work I did for free
  volunteering: [
    { name: "United Nations", role: "Volunteer. Yes, that one.", year: "2025" },
    { name: "Elite Club Youth Foundation", role: "Volunteer", year: "2025" },
    { name: "Hamari Pahchan", role: "Raised funds for children", year: "2021" },
    { name: "IRFC", role: "Community lead, global", year: "2025" },
    { name: "ML Nashik", role: "Campus lead", year: "2025" },
    { name: "Google Developers Group", role: "Cloud, NVIDIA", year: "2026" },
    { name: "Startup Grind", role: "Member", year: "2025" },
  ],

  settings: [
    { name: "Listening", on: true, stubborn: true, reply: "Can’t switch that off. I tried once, at a wedding." },
    { name: "Crazy ideas", on: true, stubborn: true, reply: "Off? It came with the phone." },
    { name: "Shy mode", on: false, stubborn: true, reply: "Shy mode expired in first year." },
    { name: "Share the chocolate", on: false, reply: "Okay okay. Go to Home, there’s a bar for you." },
    { name: "Talk to aliens", on: true, stubborn: true, reply: "They’d get worried if I stopped. (My favourite person.) ;)" },
  ] as { name: string; on: boolean; stubborn?: boolean; reply: string }[],
  talk: [0, 1, 1, 1.5, 2, 2, 3, 5, 9, 18, 26, 30], // how much I talk, minute by minute

  experience: [
    {
      company: "Sandip University",
      role: "Full stack developer, intern",
      period: "Jul 2026 to now",
      summary: "ERP features at the head office, from the SQL schema to the React screen.",
    },
    {
      company: "Sandip University",
      role: "ERP cybersecurity, intern",
      period: "Feb 2026 to Jul 2026",
      summary: "Checked who can see what in the ERP, against the OWASP Top 10. I check the locks.",
    },
    {
      company: "ELRON",
      role: "Chief builder",
      period: "Dec 2025 to now",
      summary: "Product, design and engineering. Our meetings are short, because it is me.",
    },
    {
      company: "Udaan Sathi",
      role: "Product designer, intern",
      period: "Aug 2025 to Jan 2026",
      summary: "Ran 30+ interviews, wrote the PRDs, built the design system. Outreach grew 30% in a month.",
    },
    {
      company: "Swifty9",
      role: "UI/UX designer, intern",
      period: "Jun 2025 to Aug 2025",
      summary: "User flows, wireframes and Figma prototypes for a SaaS product, handed over ready to build.",
    },
    {
      company: "Udaan Sathi",
      role: "Founder’s office, intern",
      period: "Mar 2025 to Jun 2025",
      summary: "Sat in the strategy meetings. Mostly listened. It worked.",
    },
    {
      company: "Grothify",
      role: "Visual designer",
      period: "Jan 2025 to Mar 2025",
      summary: "Posters and graphics that had to work from across the road.",
    },
    {
      company: "Civora Nexus",
      role: "Front end developer, intern",
      period: "Dec 2024 to Apr 2025",
      summary: "20+ Figma mockups into React. Usability went from 62 to 85.",
    },
    {
      company: "SECT India",
      role: "Founder",
      period: "Aug 2024 to now",
      summary: "A community of 4,000+ young people in tech and business. It got out of hand, nicely.",
    },
  ],

  // Skills, grouped by which part of you uses them
  skills: [
    {
      part: "Developer",
      color: "#DDEBFF",
      ink: "#1348B8",
      items: [
        "TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "REST APIs", "Socket.IO",
        "PostgreSQL", "MySQL", "MongoDB", "Supabase", "Redis", "Prisma", "Python", "Java", "Docker", "Git", "Linux", "n8n",
      ],
    },
    {
      part: "Designer",
      color: "#EFEBFF",
      ink: "#4326C9",
      items: ["Figma", "UI/UX", "Design systems", "Prototyping", "User research", "Usability testing", "WCAG 2.1", "Web animation"],
    },
    {
      part: "Product",
      color: "#FFF1C2",
      ink: "#6B4B00",
      items: ["PRDs", "User stories", "RICE", "Go-to-market", "MVPs", "Market analysis"],
    },
    {
      part: "Security",
      color: "#DDF7E5",
      ink: "#0B6B31",
      items: ["OWASP Top 10", "Access control", "ERP", "Monitoring"],
    },
    {
      part: "Host",
      color: "#FFE1EC",
      ink: "#9C1450",
      items: ["Hackathons", "Communities", "Mentoring", "Judging", "Leading teams"],
    },
    {
      part: "Closer",
      color: "#FFE9D6",
      ink: "#9A3D00",
      items: ["Sponsorships", "Pitching", "Pricing", "MoUs", "Staying after “no”"],
    },
  ],

  wins: [
    { title: "NASA Hacks Nashik", detail: "Winner in 2024. Mentor and judge in 2025", icon: "star" },
    { title: "SECT India", detail: "Founder, 4,000+ members", icon: "smile" },
    { title: "₹8 lakh in sponsorships", detail: "Hackathons and cultural events", icon: "coin" },
    { title: "Web Development Competition", detail: "1st prize, TECHFEST 2024", icon: "laptop" },
    { title: "Junior Smart India Hackathon", detail: "Winner, 2022", icon: "cube" },
    { title: "United Nations", detail: "Volunteer, since October 2025", icon: "globe" },
    { title: "National integration programme", detail: "Class 9, moved to another Navodaya", icon: "rook" },
  ] as { title: string; detail: string; icon: IconName }[],

  // ---------- Works: the five big things ----------
  things: [
    {
      id: "elron",
      art: "ticket",
      name: "ELRON",
      tint: "#E4DDFF",
      period: "December 2025 to now",
      text: "I kept asking sponsors for money to run events. It felt wrong to spend it on event tools. So I’m building one that costs nothing.",
      points: ["Free for life", "Organisers own their data", "Product, design and code by me"],
      short: { title: "ELRON, the free event platform", text: "Hackathons and events in one place. Free for life. Organisers keep their own data." },
    },
    {
      id: "sect-india",
      art: "crowd",
      name: "SECT India",
      tint: "#FFF0C4",
      period: "August 2024 to now",
      text: "It began as a small group of people who liked making things. It is a much bigger group of people who like making things now.",
      points: ["4,000+ members", "Tech and entrepreneurship", "Founded and led by me"],
      short: { title: "SECT India, a room for 4,000", text: "A community for young people in tech and business. I founded it in August 2024." },
    },
    {
      id: "udaan-sathi",
      art: "interviews",
      name: "Udaan Sathi",
      tint: "#D3F3DF",
      period: "March 2025 to January 2026",
      text: "A platform that connects brands with creators. I joined to help the founders and ended up leading product design.",
      points: ["30+ customer interviews", "Outreach up 30% in month one", "One design system for web and mobile"],
      short: { title: "Udaan Sathi, product design", text: "30+ interviews first, screens second. Outreach went up 30% in the first month." },
    },
    {
      id: "civora-nexus",
      art: "score",
      name: "Civora Nexus",
      tint: "#D9E6FF",
      period: "December 2024 to April 2025",
      text: "Their beta website, in React and Tailwind. The designs looked the same after the code, which is the whole job.",
      points: ["20+ Figma mockups to components", "Load time down 25%", "Usability score from 62 to 85"],
    },
    {
      id: "events",
      art: "seats",
      name: "Twenty events",
      tint: "#FFDCD3",
      period: "2024 to now",
      text: "Hackathons, a Garba festival, talks. One seat in the picture is black. That one is mine, and I am never in it.",
      points: ["20+ in-person events", "₹8 lakh in sponsorships", "I do the pitch, the price and the MoU"],
    },
  ] as {
    id: string;
    art: ArtName;
    name: string;
    tint: string;
    period: string;
    text: string;
    points: string[];
    short?: { title: string; text: string };
  }[],

  // The last tile on Works
  more: {
    title: "And more",
    text: "Resume feedback, a LinkedIn photo maker, a Pomodoro timer, this portfolio...",
    url: "https://github.com/tejas-jadhav-cse?tab=repositories",
  },

  // ---------- Works: live projects, each with its own page ----------
  projects: [
    {
      slug: "sandip-pariksha",
      name: "Sandip Pariksha",
      category: "Web apps",
      year: "2026",
      description: "Online exams for a whole class at once, on a copy of the board exam screen.",
      link: "https://lms.sectindia.tech/login",
      repo: "https://github.com/tejas-jadhav-cse/Sandip-Pariksha",
      image: "/projects/pariksha.webp",
      color: "#2F6BFF",
      featured: true,
      role: "Design and full stack",
      outcome: "Zero failed saves with 100 simulated students",
      gallery: [
        { src: "/projects/pariksha-control-room.webp", alt: "The control room a teacher uses to run a live exam" },
        { src: "/projects/pariksha-question-bank.webp", alt: "The question bank, with chapters, difficulty and approval status" },
      ],
      sections: [
        {
          title: "Problem",
          body: "Std 12 IT students take their board exam online. Sandip University Junior College needed a place to practise it, and a way for teachers to run it for a whole class at once.",
        },
        {
          title: "Approach",
          body: "Copy the board’s own exam screen and build papers from the official blueprint, so nothing about exam day is a surprise.",
        },
        {
          title: "Build",
          body: "Next.js, PostgreSQL, Prisma, Redis and Socket.IO, shipped with Docker. A live exam has a lobby, one start for everybody and a control room for the teacher.",
        },
        {
          title: "Result",
          body: "Version 1.0 shipped in December 2026. In a full exam with 100 simulated students, 95% of answers saved within 53 ms and not one save failed.",
        },
      ],
      decisions: [
        {
          question: "Where does an answer go first?",
          chose: "Into the browser, then to the server",
          instead: "Straight to the server",
          because: "If the connection drops, the answer is still there. It is only cleared once the server says it has it.",
        },
        {
          question: "Who ends the exam?",
          chose: "The server’s clock",
          instead: "The countdown on the student’s screen",
          because: "A closed laptop has to give the same paper as sitting there. The countdown is for watching, not for trusting.",
        },
      ],
    },
    {
      slug: "healthybites",
      name: "HealthyBites",
      category: "Websites",
      year: "2026",
      description: "The website of a real food brand in Nashik, in English, Marathi and Hindi.",
      link: "https://healthy-bites-gold.vercel.app/",
      repo: "https://github.com/tejas-jadhav-cse/HealthyBites",
      image: "/projects/healthybites.webp",
      color: "#8DB528",
      featured: true,
      role: "Design and front end",
      outcome: "Live in three languages",
      gallery: [{ src: "/projects/healthybites-phone.webp", alt: "The HealthyBites home page on a phone", phone: true }],
      sections: [
        {
          title: "Problem",
          body: "A chaap restaurant brand needed one place for its menu, prices, outlets and ordering links, and a way to collect franchise enquiries.",
        },
        {
          title: "Approach",
          body: "Make it as loud as the food. Big type, tilted stickers and dishes you can push around, then a menu that is quick to read.",
        },
        {
          title: "Build",
          body: "TypeScript, React, Next.js and Tailwind. Throwable bowls that bump into each other, a 3D star that spins as you scroll, and steam that rises from selected text.",
        },
        {
          title: "Result",
          body: "It is online in English, Marathi and Hindi, with a rate-limited enquiry form. If you ask your device for less motion, nothing moves by itself.",
        },
      ],
      decisions: [
        {
          question: "How should it move?",
          chose: "My own small animation engine",
          instead: "An animation library",
          because: "It does only what this site needs. The only extras are for smooth scrolling and swiping.",
        },
        {
          question: "What if a fact is missing?",
          chose: "Show it in brackets until the owner confirms it",
          instead: "Filling in something that sounds right",
          because: "People order food from this. Nothing on it is made up.",
        },
      ],
    },
    {
      slug: "kalakumbh-2027",
      name: "Kalakumbh 2027",
      category: "Websites",
      year: "2026",
      description: "The official website of a five-day inter-university youth festival.",
      link: "https://www.sandipuniversity.edu.in/kalakumbha",
      repo: "https://github.com/tejas-jadhav-cse/Kalakumbh-2027",
      image: "/projects/kalakumbh.webp",
      color: "#E0763B",
      featured: true,
      role: "Design and front end",
      outcome: "Live on the university’s own site",
      gallery: [{ src: "/projects/kalakumbh-phone.webp", alt: "The Kalakumbh 2027 home page on a phone", phone: true }],
      sections: [
        {
          title: "Problem",
          body: "Teams from many universities are coming to Nashik for five days. They need the rules, the schedule, the fees and the way there, without calling anybody.",
        },
        {
          title: "Approach",
          body: "Seven pages, one for each question a visiting team would ask. Then small tools for the parts that need working out.",
        },
        {
          title: "Build",
          body: "Vite and Preact. A countdown, an event explorer with search, a contingent planner, a fee estimator, an eligibility check and a route planner.",
        },
        {
          title: "Result",
          body: "It is the festival’s official website, live on the Sandip University domain ahead of 3 to 7 February 2027.",
        },
      ],
      decisions: [
        {
          question: "How should pages load?",
          chose: "Ready-made pages that come alive after loading",
          instead: "An empty page that waits for JavaScript",
          because: "The first view is fast, and Google, WhatsApp and LinkedIn can all read it.",
        },
        {
          question: "Where do the fonts live?",
          chose: "On the site itself",
          instead: "A font service",
          because: "No requests to anyone else, so there is nothing extra to wait for.",
        },
      ],
    },
    {
      slug: "dhruv",
      name: "DHRUV",
      category: "Web apps",
      year: "2026",
      description: "A guide for your first day on campus. Works offline, in four languages.",
      link: "https://campus-compass-sandip-university.vercel.app/",
      image: "/projects/dhruv.webp",
      color: "#5B8DEF",
      featured: true,
      role: "Product, design and code",
      outcome: "Works with no signal, in four languages",
      gallery: [{ src: "/projects/dhruv-phone.webp", alt: "Choosing a language in DHRUV on a phone", phone: true }],
      sections: [
        {
          title: "Problem",
          body: "The two most anxious people on campus are the 17-year-old on admission day and the parent standing next to them.",
        },
        {
          title: "Approach",
          body: "Answer one question well: I’ve never been here before, so where do I go, and what do I do next?",
        },
        {
          title: "Build",
          body: "A React web app that installs like an app and works offline. Day Zero walks you through admission day, stop by stop, with the building, floor and room for each one.",
        },
        {
          title: "Result",
          body: "It is live, in English, Hindi, Marathi and Maithili. No login, ever.",
        },
      ],
      decisions: [
        {
          question: "Another campus map?",
          chose: "Directions in steps, with Google Maps for the walk",
          instead: "Drawing a map from scratch",
          because: "A nervous parent wants the next step, not a map to study.",
        },
        {
          question: "Does it need a server?",
          chose: "No. Everything ships with the app",
          instead: "A backend and accounts",
          because: "The budget was ₹0, and it has to work where the signal doesn’t.",
        },
      ],
    },
    {
      slug: "linkedin-post-time",
      name: "Post Time Checker",
      category: "Web apps",
      year: "2026",
      description: "LinkedIn says “2w”. This gives you the exact date and time.",
      link: "https://tejas-jadhav-cse.github.io/Linkedin-Post-Time-Check/",
      repo: "https://github.com/tejas-jadhav-cse/Linkedin-Post-Time-Check",
      image: "/projects/posttime.webp",
      color: "#F4502E",
      featured: false,
      role: "Design and front end",
      outcome: "No sign-in, no API key, nothing sent",
      gallery: [{ src: "/projects/posttime-phone.webp", alt: "Post Time Checker on a phone", phone: true }],
      sections: [
        { title: "Problem", body: "LinkedIn only tells you a post is “2w” or “1yr” old. Sometimes you need the day, and the minute." },
        {
          title: "Approach",
          body: "Every LinkedIn post ID has its creation time built in. Paste the link, and the app reads the time straight from it.",
        },
        { title: "Build", body: "React, TypeScript, Vite and Tailwind. It handles comments and replies, any timezone, and daylight saving." },
        { title: "Result", body: "It is free, open source and online. Your links never leave your browser." },
      ],
      decisions: [
        {
          question: "How do you find the time?",
          chose: "Read it from the post’s own ID",
          instead: "Opening the post through LinkedIn",
          because: "No sign-in and no API key. The method was first described by Ollie Boyd, who is credited in the app’s README.",
        },
      ],
    },
  ] as Project[],
};
