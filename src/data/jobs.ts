export type JobRegion = "remote" | "west" | "east" | "south" | "midwest" | "mountain" | "international";

export type Job = {
  id: string;
  title: string;
  organization: string;
  location: string;
  region: JobRegion;
  type: "full-time" | "part-time" | "volunteer" | "contract" | "internship" | "collaboration";
  category: "ministry" | "healthcare" | "education" | "tech" | "business" | "collaboration" | "other";
  description: string;
  postedBy: string;
  postedAt: string;
  applicants?: number;
  featured?: boolean;
  /** Short labels for cards — faith / ministry / partnership emphasis */
  highlights?: string[];
};

export const jobs: Job[] = [
  {
    id: "job-1",
    title: "Youth & young adult pastor",
    organization: "Pacific Northwest Conference",
    location: "Seattle, WA",
    region: "west",
    type: "full-time",
    category: "ministry",
    highlights: ["Ministry setting", "Ordination track"],
    description:
      "Lead discipleship and small groups across two campuses with a team of volunteers. You’ll partner with families and school chaplains, shape annual mission trips, and build a sustainable volunteer pipeline. Conference support for continuing education and cohort learning with peer pastors.",
    postedBy: "Pacific Northwest Conference",
    postedAt: "2025-03-20",
    applicants: 14,
    featured: true,
  },
  {
    id: "job-2",
    title: "Senior frontend engineer, giving & outreach",
    organization: "Adventist Information Ministry",
    location: "Silver Spring, MD (Hybrid)",
    region: "east",
    type: "full-time",
    category: "tech",
    highlights: ["Faith-centered product", "Global users"],
    description:
      "Own donor-facing flows and church signup experiences used in multiple languages. Stack: React, TypeScript, design system work with accessibility as a default. Collaborate with ministry stakeholders who care about clarity as much as conversion.",
    postedBy: "Adventist Information Ministry",
    postedAt: "2025-03-19",
    applicants: 23,
    featured: true,
  },
  {
    id: "job-3",
    title: "Health ministry program coordinator",
    organization: "Loma Linda University Church",
    location: "Loma Linda, CA",
    region: "west",
    type: "part-time",
    category: "healthcare",
    highlights: ["Community screenings", "Volunteer clinicians"],
    description:
      "Coordinate monthly health education evenings, BP and glucose screening days, and follow-up pathways with local clinics. You’ll work with elders, nurses, and students—strong project management and bilingual ability a plus.",
    postedBy: "LLU Church",
    postedAt: "2025-03-18",
    applicants: 9,
  },
  {
    id: "job-4",
    title: "High school Bible & ethics teacher",
    organization: "Forest Lake Adventist Academy",
    location: "Orlando, FL",
    region: "south",
    type: "full-time",
    category: "education",
    highlights: ["Faith-integrated curriculum", "Mentorship"],
    description:
      "Teach upper-level Bible and an ethics elective; advise service-learning blocks and chaplaincy partnerships. Seeking someone energized by adolescent faith formation and willing to collaborate across departments.",
    postedBy: "Forest Lake Adventist Academy",
    postedAt: "2025-03-17",
    applicants: 17,
  },
  {
    id: "job-5",
    title: "Series producer, documentary unit",
    organization: "Hope Channel North America",
    location: "Remote (US)",
    region: "remote",
    type: "contract",
    category: "business",
    highlights: ["Mission storytelling", "Distributed team"],
    description:
      "Lead 20–30 minute faith-informed documentary pieces from treatment through delivery—budgeting, field producing, and post handoff. Portfolio in long-form or episodic required; comfortable with tight timelines and ministry review cycles.",
    postedBy: "Hope Channel",
    postedAt: "2025-03-16",
    applicants: 31,
    featured: true,
  },
  {
    id: "job-6",
    title: "Church planter — urban core",
    organization: "Rocky Mountain Conference",
    location: "Denver, CO",
    region: "mountain",
    type: "full-time",
    category: "ministry",
    highlights: ["Church planting cohort", "Conference backing"],
    description:
      "Launch a new congregation with emphasis on young professionals and new residents. Package includes housing stipend, coaching with an experienced planter, and shared creative / comms resources for first 24 months.",
    postedBy: "Rocky Mountain Conference",
    postedAt: "2025-03-15",
    applicants: 8,
  },
  {
    id: "job-7",
    title: "Institutional partnerships lead",
    organization: "ADRA USA",
    location: "Alexandria, VA",
    region: "east",
    type: "full-time",
    category: "business",
    highlights: ["NGO partnerships", "Faith-aligned mission"],
    description:
      "Develop multi-year agreements with churches, foundations, and corporate CSR teams. Travel ~25%; experience with grants and major gifts helpful. You’ll align partner expectations with field programs and reporting.",
    postedBy: "ADRA USA",
    postedAt: "2025-03-14",
    applicants: 11,
  },
  {
    id: "job-8",
    title: "Instructional designer, theology & leadership",
    organization: "Andrews University Online",
    location: "Berrien Springs, MI",
    region: "midwest",
    type: "full-time",
    category: "education",
    highlights: ["Online programs", "Faculty collaboration"],
    description:
      "Design courses for graduate theology and organizational leadership certificates. Partner with subject-matter faculty on outcomes, assessments, and accessible media. LMS experience (Canvas preferred).",
    postedBy: "Andrews University",
    postedAt: "2025-03-13",
    applicants: 12,
  },
  {
    id: "job-9",
    title: "Program analyst, community health outcomes",
    organization: "Adventist Community Services",
    location: "Sacramento, CA",
    region: "west",
    type: "full-time",
    category: "healthcare",
    highlights: ["Data for good", "Field programs"],
    description:
      "Measure food security and mobile clinic outcomes across western conferences; build dashboards leadership can act on. SQL and visualization required; passion for equitable reporting a must.",
    postedBy: "Adventist Community Services",
    postedAt: "2025-03-12",
    applicants: 7,
  },
  {
    id: "job-10",
    title: "Operations fellow — social enterprise",
    organization: "Sabbath Table",
    location: "San Jose, CA (Hybrid)",
    region: "west",
    type: "internship",
    category: "business",
    highlights: ["Startup pace", "Refugee hiring pipeline"],
    description:
      "Six-month fellowship: vendor management, kitchen partnerships, and light FP&A. Ideal for someone considering mission-driven operations or B-corp work. Mentor pairing with founder; stipend + meals.",
    postedBy: "Sabbath Table",
    postedAt: "2025-03-11",
    applicants: 19,
  },
  {
    id: "job-11",
    title: "Campus chaplain",
    organization: "Walla Walla University",
    location: "College Place, WA",
    region: "west",
    type: "full-time",
    category: "ministry",
    highlights: ["Higher ed", "Student spiritual life"],
    description:
      "Provide pastoral care, small-group oversight, and crisis response for undergrad and grad students. Coordinate with counseling services and student life; preach in university church rotation.",
    postedBy: "Walla Walla University",
    postedAt: "2025-03-10",
    applicants: 22,
  },
  {
    id: "job-12",
    title: "Co-founder — faith & workplace app (equity)",
    organization: "Sabbath Circle (seed stage)",
    location: "Austin, TX / Remote",
    region: "remote",
    type: "collaboration",
    category: "collaboration",
    highlights: ["Equity", "Product + ministry"],
    description:
      "Seeking a mission-aligned operator or product lead to co-build scheduling and community tools for Sabbath-observing teams. Sweat equity + modest runway; prior startup or product shipping experience required. Theology-of-work curiosity matters more than denomination trivia.",
    postedBy: "Sabbath Circle",
    postedAt: "2025-03-09",
    applicants: 41,
    featured: true,
  },
  {
    id: "job-13",
    title: "Volunteer board — finance & audit",
    organization: "Lightline Studio",
    location: "Remote",
    region: "remote",
    type: "volunteer",
    category: "collaboration",
    highlights: ["Pro bono", "Creative nonprofit"],
    description:
      "Monthly board commitment for a small faith-media nonprofit: review cash flow, grant compliance, and contractor spend. CPA or nonprofit finance background; 2-year term, mostly async.",
    postedBy: "Lightline Studio",
    postedAt: "2025-03-08",
    applicants: 6,
  },
  {
    id: "job-14",
    title: "Regional clinician network — weekend coverage",
    organization: "Adventist Health Community Clinic Network",
    location: "Inland Empire, CA",
    region: "west",
    type: "contract",
    category: "healthcare",
    highlights: ["Weekend clinics", "Underserved communities"],
    description:
      "MD, DO, NP, or PA for rotating Saturday mobile clinics—competitive per-diem, malpractice covered, mission alignment with church-hosted sites. Minimum 2 weekends per month.",
    postedBy: "Adventist Health",
    postedAt: "2025-03-07",
    applicants: 13,
  },
  {
    id: "job-15",
    title: "Communications director",
    organization: "North American Division",
    location: "Columbia, MD",
    region: "east",
    type: "full-time",
    category: "ministry",
    highlights: ["Denomination comms", "Crisis & campaigns"],
    description:
      "Lead narrative strategy across web, email, and major events. Partner with unions and institutions on coordinated releases; build spokesperson bench. Experience in complex stakeholder environments required.",
    postedBy: "North American Division",
    postedAt: "2025-03-06",
    applicants: 27,
  },
  {
    id: "job-16",
    title: "Engineering lead, giving platform",
    organization: "Adventist Development & Relief Agency (EU)",
    location: "London, UK",
    region: "international",
    type: "full-time",
    category: "tech",
    highlights: ["Global impact", "Remote-friendly team"],
    description:
      "Lead a small team modernizing donation infrastructure and impact reporting for European field offices. English required; additional language a plus. Occasional travel to field projects.",
    postedBy: "ADRA Europe",
    postedAt: "2025-03-05",
    applicants: 18,
  },
  {
    id: "job-17",
    title: "Music & worship coordinator",
    organization: "Atlanta Berean SDA Church",
    location: "Atlanta, GA",
    region: "south",
    type: "part-time",
    category: "ministry",
    highlights: ["Worship arts", "Volunteer teams"],
    description:
      "Curate liturgical seasons, audition and schedule musicians, and align creative elements with preaching series. Strong choral or instrumental background; experience with diverse genres welcome.",
    postedBy: "Atlanta Berean Church",
    postedAt: "2025-03-04",
    applicants: 11,
  },
  {
    id: "job-18",
    title: "Strategy advisor — rural church network",
    organization: "Hope for Villages Initiative",
    location: "Remote",
    region: "remote",
    type: "collaboration",
    category: "collaboration",
    highlights: ["Advisory", "Micro-enterprise"],
    description:
      "Quarterly strategy calls with a coalition planting micro-enterprises alongside rural churches abroad. Ideal for someone with emerging-market ops or economic development experience who wants a low-lift, high-trust volunteer lane.",
    postedBy: "Hope for Villages",
    postedAt: "2025-03-03",
    applicants: 9,
  },
];

export const mockJobs = jobs;
