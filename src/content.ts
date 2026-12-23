/**
 * EVERYTHING you might want to edit lives in this file.
 * Anything written in [SQUARE BRACKETS] is a placeholder: replace it with your own.
 * A `null` value means "not provided yet" and shows as a marked placeholder.
 */

export type CaseStudy = {
  role: string; // your part in it
  outcome: string; // a real result, never an invented one
  sections: { title: string; body: string }[];
  decisions: { question: string; chose: string; instead: string; because: string }[];
};

export type Project = CaseStudy & {
  slug: string;
  name: string;
  category: string;
  year: string;
  description: string;
  link: string | null; // e.g. "https://example.com"
  image: string | null; // e.g. "/projects/my-app.jpg" (file in public/projects/)
  color: string; // the project's own colour, used for the soft tint behind it
  featured: boolean; // the first 3 featured projects show on Home
};

/** Placeholder case study. Write your own for each project: replace
 *  `...exampleStudy` with role, outcome, sections and decisions. */
const exampleStudy: CaseStudy = {
  role: "[Your part in it]",
  outcome: "[A real result]",
  sections: [
    { title: "Problem", body: "[Who had the problem, and why it was worth solving.]" },
    { title: "Approach", body: "[What you learned first, and the direction you took because of it.]" },
    { title: "Build", body: "[How you made it: the tools, the hard part, and how you checked it worked.]" },
    { title: "Result", body: "[What changed once people used it, and what you would do differently.]" },
  ],
  decisions: [
    {
      question: "[A choice you had to make]",
      chose: "[What you chose]",
      instead: "[What you turned down]",
      because: "[The reason, in one or two sentences.]",
    },
    {
      question: "[Another choice]",
      chose: "[What you chose]",
      instead: "[What you turned down]",
      because: "[The reason, in one or two sentences.]",
    },
  ],
};

export const site = {
  name: "[Your Name]",
  role: "[Your Role]",
  city: "[Your City]",
  timeZone: "Asia/Kolkata", // used for the live local time in the hero
  url: "", // your own domain, e.g. "https://yourname.com". Leave "" to use the Vercel address.

  headline: "[A short line about what you do]",
  intro:
    "[Two or three sentences introducing yourself. Say what you work on, who you help, and what you care about doing well.]",
  about:
    "[A short paragraph about you. How you got started, the kind of problems you enjoy, and how you like to work with people.]",

  email: "[you@example.com]",
  whatsapp: "[919876543210]", // country code + number, digits only
  linkedin: "[https://www.linkedin.com/in/your-handle]",
  otherLinks: [{ label: "[Other link]", url: "[https://...]" }],

  cv: "/cv.pdf", // replace public/cv.pdf with your own CV

  accent: "#2F54EB",

  currentFocus: "[what you're working on now]", // shown in the line above the headline

  downloadCaption: "The short version of me, as a PDF.", // under the Download me button

  // Photos for the drifting strip on Home. Add files to public/moments/
  // and set image: "/moments/name.jpg".
  moments: [
    { caption: "[A moment you are proud of]", image: null as string | null, color: "#2F54EB" },
    { caption: "[Your team]", image: null as string | null, color: "#0F7B5F" },
    { caption: "[An event you attended]", image: null as string | null, color: "#C2410C" },
    { caption: "[Where you work]", image: null as string | null, color: "#7C3AED" },
    { caption: "[Something you built]", image: null as string | null, color: "#BE185D" },
    { caption: "[Life outside work]", image: null as string | null, color: "#B45309" },
  ],

  skills: [
    "[Skill 1]",
    "[Skill 2]",
    "[Skill 3]",
    "[Tool 1]",
    "[Tool 2]",
    "[Tool 3]",
    "[Skill 4]",
    "[Tool 4]",
  ],

  // Put a real number in `value`. Leave null until you have one.
  numbers: [
    { value: null as number | null, suffix: "+", label: "[Years of experience]" },
    { value: null as number | null, suffix: "+", label: "[Projects done]" },
    { value: null as number | null, suffix: "", label: "[Another real number]" },
  ],

  // ---------- "Think, design, build" on Home ----------
  process: {
    think: {
      line: "[How you work out what to build before you build it.]",
      notes: ["Who is this for?", "What is the one thing they should do?", "What can I remove?"],
    },
    design: { line: "[How you approach layout, type and the small details.]" },
    build: { line: "[What you ship with, and what you check before you do.]" },
    // The little card that gets sketched, designed and built
    card: { title: "Say hello", text: "Let’s make something good.", button: "Get in touch" },
  },

  // ---------- About page ----------
  photo: "/me.jpg", // add public/me.jpg; a marked placeholder shows until you do

  story: [
    "[How you started: where you studied or first worked, and what pulled you into this field.]",
    "[What you do today: the work you take on and the problems you like solving.]",
    "[What comes next: what you are learning or looking for.]",
  ],

  experience: [
    {
      role: "[Job title]",
      company: "[Company]",
      period: "[Start – End]",
      summary: "[One or two sentences on what you did there.]",
    },
    {
      role: "[Previous job title]",
      company: "[Company]",
      period: "[Start – End]",
      summary: "[One or two sentences on what you did there.]",
    },
  ],

  education: [{ course: "[Degree or course]", school: "[School or university]", period: "[Start – End]" }],

  // ---------- Projects ----------
  // `slug` becomes the page address: /works/<slug>. The filters come from `category`.
  projects: [
    {
      ...exampleStudy,
      slug: "project-one",
      name: "[Project One]",
      category: "[Category A]",
      year: "[Year]",
      description: "[One or two sentences about what it is and what you did.]",
      link: null,
      image: null,
      color: "#3B6FE0",
      featured: true,
    },
    {
      ...exampleStudy,
      slug: "project-two",
      name: "[Project Two]",
      category: "[Category B]",
      year: "[Year]",
      description: "[One or two sentences about what it is and what you did.]",
      link: null,
      image: null,
      color: "#1F9D74",
      featured: true,
    },
    {
      ...exampleStudy,
      slug: "project-three",
      name: "[Project Three]",
      category: "[Category A]",
      year: "[Year]",
      description: "[One or two sentences about what it is and what you did.]",
      link: null,
      image: null,
      color: "#E0763B",
      featured: true,
    },
  ] as Project[],
};

export const isPlaceholder = (value: string) => value.trim().startsWith("[");
