// ADD NEW ARTICLES HERE: the homepage Popular Articles section and the /blog/
// index page read this file automatically, newest first. No homepage edit
// needed when publishing: just append a new entry and push.

export interface Article {
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  href: string;
  date: string; // ISO date string, e.g. "2026-11-10"
  category: string; // topic label shown on cards, e.g. "Mental skills"
  width?: number; // true image width in px (defaults below if omitted)
  height?: number; // true image height in px (defaults below if omitted)
}

export const articles: Article[] = [
  {
    title: "Decision Making Under Pressure: Focus First",
    excerpt: "Decision making under pressure breaks down when focus turns inward. Choking research, quiet eye findings, and a practical focus-first framework for athletes.",
    image: "/images/hero-decision-making-under-pressure.webp",
    alt: "A basketball player seen from behind holding the ball at the free throw line, looking toward the hoop in a packed arena",
    href: "/blog/decision-making-under-pressure-focus/",
    date: "2026-12-06",
    category: "Mental skills",
    width: 1920,
    height: 1280,
  },
  {
    title: "Confidence in Sports: How Athletes Build It",
    excerpt: "Confidence in sports is built, not born. How athletes build it through mastery, preparation, modeling, and self-talk, based on Bandura and Vealey's research.",
    image: "/images/hero-confidence-in-sports.webp",
    alt: "An athlete seen from behind standing tall on a running track at sunrise, hands on hips, looking toward an empty stadium",
    href: "/blog/confidence-in-sports/",
    date: "2026-12-05",
    category: "Mental skills",
    width: 2048,
    height: 1152,
  },
  {
    title: "Pre-Game Routines for Athletes: A Step-by-Step Guide",
    excerpt: "Pre-game routines for athletes, step by step: the night before, warm-up, and the final minutes. Build a routine that steadies focus and holds up under pressure.",
    image: "/images/hero-pre-game-routines.webp",
    alt: "An athlete tying shoes and focusing quietly on the bench before a game in a bright gym",
    href: "/blog/pre-game-routines-for-athletes/",
    date: "2026-12-04",
    category: "Mental skills",
    width: 2048,
    height: 1152,
  },
  {
    title: "Where Sports Psychologists Work: Employers & Settings",
    excerpt: "Where sports psychologists work, setting by setting: pro teams, colleges, Olympic programs, the military, private practice, and clinics. Who hires and what each pays.",
    image: "/images/where-sports-psychologists-work-hero.webp",
    alt: "Sports psychology consultant with a clipboard talking to an athlete on a training field",
    href: "/blog/where-sports-psychologists-work/",
    date: "2026-12-03",
    category: "Careers",
    width: 1920,
    height: 1280,
  },
  {
    title: "Sports Psychology Job Outlook 2027",
    excerpt: "The sports psychology job outlook for 2027: 6% BLS growth, about 11,300 openings a year, and where the jobs are growing, from colleges to esports.",
    image: "/images/sports-psychology-job-outlook-2027-hero.webp",
    alt: "Sports psychology consultant with a clipboard talking to an athlete on a running track",
    href: "/blog/sports-psychology-job-outlook/",
    date: "2026-11-27",
    category: "Careers",
    width: 1920,
    height: 1280,
  },
  {
    title: "Sports Psychology Career Paths: Roles & How to Start",
    excerpt: "Sports psychology career paths by degree: the roles a bachelor's, master's, and doctorate open, entry-level jobs, CMPC vs licensure, timelines, pay, and where to find work.",
    image: "/images/sports-psychology-career-paths.webp",
    alt: "Sports psychology consultant with a clipboard talking with a young athlete on a running track",
    href: "/blog/sports-psychology-career-paths/",
    date: "2026-11-14",
    category: "Careers",
    width: 1168,
    height: 784,
  },
  {
    title: "Doctorate in Sports Psychology: PhD Programs Guide (2026)",
    excerpt: "A doctorate in sports psychology explained: the two tracks, seven verified programs, costs, funding, online options, and whether you need one at all.",
    image: "/images/doctorate-in-sports-psychology.webp",
    alt: "Doctoral graduate in cap and gown holding a diploma on a running track",
    href: "/blog/doctorate-in-sports-psychology/",
    date: "2026-11-12",
    category: "Degrees and education",
    width: 1168,
    height: 795,
  },
  {
    title: "Bachelor's in Sports Psychology: Complete Degree Guide",
    excerpt: "What a bachelor's in sports psychology covers: BA vs BS differences, curriculum, admission requirements, careers, and whether the degree is worth it.",
    image: "/images/bachelors-in-sports-psychology.webp",
    alt: "Sports psychology undergraduate student reading on a university campus",
    href: "/blog/bachelors-in-sports-psychology/",
    date: "2026-11-04",
    category: "Degrees and education",
    width: 1168,
    height: 784,
  },
  {
    title: "Visualization for Athletes: A Practical Guide",
    excerpt: "A practical guide to visualization for athletes: what mental imagery is, how to practice it step by step, and the mistakes that make it useless.",
    image: "/images/visualization-for-athletes.webp",
    alt: "Athlete sitting on the track with eyes closed, practicing visualization at sunset",
    href: "/blog/visualization-for-athletes/",
    date: "2026-11-02",
    category: "Mental skills",
    width: 1448,
    height: 1086,
  },
  {
    title: "Sports Psychology Salary: Pay by Role & State",
    excerpt: "Sports psychology pay explained with sourced data: average salaries, ranges by role and experience, what drives pay, and where the numbers come from.",
    image: "/images/sports-psychology-salary-guide.webp",
    alt: "Sports psychology consultant discussing plans with an athlete",
    href: "/blog/sports-psychology-salary/",
    date: "2026-11-01",
    category: "Careers and salary",
    width: 1448,
    height: 1086,
  },
  {
    title: "Online Sports Psychology Degree: Accredited Options",
    excerpt: "What to know before earning a sports psychology degree online: accreditation, how coursework and practicums work, costs, and red flags to avoid.",
    image: "/images/online-sports-psychology-degree.webp",
    alt: "Student attending an online sports psychology lecture with headphones",
    href: "/blog/online-sports-psychology-degree/",
    date: "2026-10-31",
    category: "Degrees and education",
    width: 1448,
    height: 1086,
  },
  {
    title: "Sports Psychology Master's Programs: 2026 Guide",
    excerpt: "How to compare sports psychology master's programs: accreditation, curriculum, supervised experience, costs, and the questions to ask before you apply.",
    image: "/images/sports-psychology-masters-programs.webp",
    alt: "Graduate student studying sports psychology with a graduation cap on the desk",
    href: "/blog/sports-psychology-masters-programs/",
    date: "2026-10-30",
    category: "Degrees and education",
    width: 1448,
    height: 1086,
  },
];
