export type Experience = {
  id: string;
  title: string;
  organization: string;
  location?: string;
  type: "full-time" | "part-time" | "volunteer" | "contract";
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  field?: string;
  startYear: string;
  endYear?: string;
};

export type Ministry = {
  id: string;
  role: string;
  organization: string;
  description?: string;
  current: boolean;
};

export type Profile = {
  id: string;
  name: string;
  headline: string;
  location: string;
  avatar?: string;
  about?: string;
  experience: Experience[];
  education: Education[];
  ministry: Ministry[];
  skills: string[];
  /** Focus areas for profile / sidebar (demo) */
  focusAreas?: string[];
  projects?: { name: string; description?: string; url?: string }[];
  connectionCount: number;
  mutualConnections?: string[];
  isMentor?: boolean;
  isPromoted?: boolean;
};

const avatar = (seed: string) =>
  `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(seed)}&backgroundColor=1a3d2f&textColor=ffffff`;

export const users: Profile[] = [
  {
    id: "user-1",
    name: "Sarah Mitchell",
    headline: "Healthcare Administrator | Adventist Health System",
    location: "Loma Linda, CA",
    avatar: avatar("Sarah Mitchell"),
    about:
      "I lead operations teams focused on whole-person care. I love building systems that help clinicians spend more time with patients.",
    experience: [
      {
        id: "u1-exp1",
        title: "Director of Operations",
        organization: "Adventist Health",
        location: "Loma Linda, CA",
        type: "full-time",
        startDate: "2018",
        current: true,
      },
    ],
    education: [
      {
        id: "u1-edu1",
        school: "Loma Linda University",
        degree: "MBA",
        field: "Healthcare Administration",
        startYear: "2010",
        endYear: "2012",
      },
    ],
    ministry: [
      {
        id: "u1-min1",
        role: "Health Ministry Mentor",
        organization: "Loma Linda University Church",
        current: true,
      },
    ],
    skills: ["Operations", "Leadership", "Quality Improvement", "Healthcare Strategy"],
    focusAreas: ["Healthcare", "Ministry", "Leadership", "Community", "Operations"],
    projects: [{ name: "Community Wellness Network", description: "Church-clinic partnership model." }],
    connectionCount: 342,
    mutualConnections: ["James Chen", "Elena Rodriguez", "Rachel Okonkwo"],
    isMentor: true,
  },
  {
    id: "user-2",
    name: "James Chen",
    headline: "Senior Software Engineer | ADRA Digital",
    location: "Silver Spring, MD",
    avatar: avatar("James Chen"),
    about: "Engineer building tools that help churches and nonprofits serve with clarity and scale.",
    experience: [
      {
        id: "u2-exp1",
        title: "Senior Software Engineer",
        organization: "ADRA",
        location: "Silver Spring, MD",
        type: "full-time",
        startDate: "2019",
        current: true,
      },
    ],
    education: [{ id: "u2-edu1", school: "Andrews University", degree: "BS", field: "Computer Science", startYear: "2011", endYear: "2015" }],
    ministry: [{ id: "u2-min1", role: "Tech Ministry Coordinator", organization: "Sligo Church", current: true }],
    skills: ["TypeScript", "React", "Node.js", "Product Thinking"],
    connectionCount: 412,
    isPromoted: true,
  },
  {
    id: "user-3",
    name: "Elena Rodriguez",
    headline: "Pastor | Urban Ministry Leadership",
    location: "Miami, FL",
    avatar: avatar("Elena Rodriguez"),
    about: "Pastor passionate about urban discipleship, mentorship, and church planting in multicultural cities.",
    experience: [{ id: "u3-exp1", title: "Senior Pastor", organization: "Miami Central Spanish SDA", type: "full-time", startDate: "2017", current: true }],
    education: [{ id: "u3-edu1", school: "Andrews University", degree: "MDiv", field: "Theology", startYear: "2012", endYear: "2016" }],
    ministry: [{ id: "u3-min1", role: "Conference Mentorship Lead", organization: "Florida Conference", current: true }],
    skills: ["Preaching", "Mentorship", "Strategic Ministry", "Spanish"],
    connectionCount: 615,
    isMentor: true,
  },
  {
    id: "user-4",
    name: "David Thompson",
    headline: "Founder & CEO | Pathway Media",
    location: "Portland, OR",
    avatar: avatar("David Thompson"),
    about: "I build media ventures that serve mission-driven organizations and creators.",
    experience: [{ id: "u4-exp1", title: "Founder & CEO", organization: "Pathway Media", type: "full-time", startDate: "2016", current: true }],
    education: [{ id: "u4-edu1", school: "Pacific Union College", degree: "BA", field: "Communication", startYear: "2008", endYear: "2012" }],
    ministry: [{ id: "u4-min1", role: "Media Ministry Director", organization: "Portland Adventist Church", current: true }],
    skills: ["Storytelling", "Brand Strategy", "Video Production", "Fundraising"],
    connectionCount: 289,
    isPromoted: true,
  },
  {
    id: "user-5",
    name: "Rachel Okonkwo",
    headline: "Nurse Practitioner | Preventive Care Advocate",
    location: "Berrien Springs, MI",
    avatar: avatar("Rachel Okonkwo"),
    about: "Nurse practitioner helping churches launch practical health initiatives and screenings.",
    experience: [{ id: "u5-exp1", title: "Family Nurse Practitioner", organization: "Corewell Health", type: "full-time", startDate: "2020", current: true }],
    education: [{ id: "u5-edu1", school: "Andrews University", degree: "DNP", field: "Family Nurse Practitioner", startYear: "2017", endYear: "2020" }],
    ministry: [{ id: "u5-min1", role: "Health Ministry Coordinator", organization: "Pioneer Memorial Church", current: true }],
    skills: ["Preventive Care", "Health Education", "Program Design", "Mentoring"],
    connectionCount: 238,
    isMentor: true,
  },
  {
    id: "user-6",
    name: "Naomi Baptiste",
    headline: "School Principal | K-12 Education Leader",
    location: "Orlando, FL",
    avatar: avatar("Naomi Baptiste"),
    about: "Educator focused on student formation, teacher coaching, and mission-integrated learning.",
    experience: [{ id: "u6-exp1", title: "Principal", organization: "Forest Lake Adventist Academy", type: "full-time", startDate: "2021", current: true }],
    education: [{ id: "u6-edu1", school: "Southern Adventist University", degree: "MEd", field: "Educational Leadership", startYear: "2014", endYear: "2016" }],
    ministry: [{ id: "u6-min1", role: "Family Ministries Teacher", organization: "Forest Lake Church", current: true }],
    skills: ["Instructional Leadership", "Curriculum", "Coaching", "Parent Engagement"],
    connectionCount: 174,
  },
  {
    id: "user-7",
    name: "Caleb Mensah",
    headline: "Product Designer | Faith-Driven SaaS",
    location: "Austin, TX",
    avatar: avatar("Caleb Mensah"),
    about: "Designer who cares about clarity, trust, and products that genuinely serve people.",
    experience: [{ id: "u7-exp1", title: "Lead Product Designer", organization: "Sabbath Circle", type: "full-time", startDate: "2022", current: true }],
    education: [{ id: "u7-edu1", school: "Walla Walla University", degree: "BS", field: "Graphic Design", startYear: "2013", endYear: "2017" }],
    ministry: [{ id: "u7-min1", role: "Young Adult Ministry Team", organization: "Austin Central SDA", current: true }],
    skills: ["Product Design", "UX Research", "Design Systems", "Figma"],
    connectionCount: 210,
    isPromoted: true,
  },
  {
    id: "user-8",
    name: "Lydia Park",
    headline: "Data Analyst | Public Health Programs",
    location: "Sacramento, CA",
    avatar: avatar("Lydia Park"),
    about: "I translate data into clear decisions for community health and social impact teams.",
    experience: [{ id: "u8-exp1", title: "Program Data Analyst", organization: "California Conference Community Services", type: "full-time", startDate: "2020", current: true }],
    education: [{ id: "u8-edu1", school: "Loma Linda University", degree: "MS", field: "Public Health", startYear: "2018", endYear: "2020" }],
    ministry: [{ id: "u8-min1", role: "Health Fair Volunteer Lead", organization: "Carmichael SDA Church", current: true }],
    skills: ["SQL", "Tableau", "Evaluation", "Public Health Analytics"],
    connectionCount: 142,
  },
  {
    id: "user-9",
    name: "Benjamin Adeyemi",
    headline: "Finance Director | Nonprofit Operations",
    location: "Nashville, TN",
    avatar: avatar("Benjamin Adeyemi"),
    about: "Finance leader helping mission organizations steward resources with transparency.",
    experience: [{ id: "u9-exp1", title: "Finance Director", organization: "Hope for Cities Initiative", type: "full-time", startDate: "2019", current: true }],
    education: [{ id: "u9-edu1", school: "Andrews University", degree: "MBA", field: "Finance", startYear: "2013", endYear: "2015" }],
    ministry: [{ id: "u9-min1", role: "Stewardship Seminar Facilitator", organization: "Madison Campus Church", current: true }],
    skills: ["Budgeting", "Forecasting", "Nonprofit Finance", "Compliance"],
    connectionCount: 196,
  },
  {
    id: "user-10",
    name: "Grace Kim",
    headline: "Physical Therapist | Lifestyle Medicine",
    location: "Riverside, CA",
    avatar: avatar("Grace Kim"),
    about: "Helping patients recover while integrating movement, nutrition, and faith-informed care.",
    experience: [{ id: "u10-exp1", title: "Senior Physical Therapist", organization: "Riverside Wellness Clinic", type: "full-time", startDate: "2018", current: true }],
    education: [{ id: "u10-edu1", school: "Loma Linda University", degree: "DPT", startYear: "2014", endYear: "2017" }],
    ministry: [{ id: "u10-min1", role: "Health Class Instructor", organization: "Lighthouse SDA Church", current: true }],
    skills: ["Rehab", "Lifestyle Medicine", "Patient Coaching", "Group Education"],
    connectionCount: 163,
  },
  {
    id: "user-11",
    name: "Micah Brown",
    headline: "Church Planting Coach | North American Division",
    location: "Denver, CO",
    avatar: avatar("Micah Brown"),
    about: "I coach ministry teams launching healthy churches in urban and suburban contexts.",
    experience: [{ id: "u11-exp1", title: "Church Planting Coach", organization: "North American Division", type: "full-time", startDate: "2016", current: true }],
    education: [{ id: "u11-edu1", school: "Andrews University", degree: "DMiss", field: "Church Planting", startYear: "2011", endYear: "2015" }],
    ministry: [{ id: "u11-min1", role: "Mentor Pastor", organization: "Mile High SDA", current: true }],
    skills: ["Leadership Development", "Church Planting", "Team Coaching", "Fundraising"],
    connectionCount: 522,
    isMentor: true,
  },
  {
    id: "user-12",
    name: "Ariel Santiago",
    headline: "Content Strategist | Faith Media",
    location: "Chicago, IL",
    avatar: avatar("Ariel Santiago"),
    about: "I help mission-driven teams clarify their message across video, web, and social.",
    experience: [{ id: "u12-exp1", title: "Content Strategist", organization: "Lightline Studio", type: "contract", startDate: "2021", current: true }],
    education: [{ id: "u12-edu1", school: "La Sierra University", degree: "BA", field: "Journalism", startYear: "2012", endYear: "2016" }],
    ministry: [{ id: "u12-min1", role: "Communications Volunteer", organization: "Shiloh SDA Church", current: true }],
    skills: ["Editorial Strategy", "Copywriting", "Video Scripts", "Storytelling"],
    connectionCount: 188,
  },
  {
    id: "user-13",
    name: "Jordan Lee",
    headline: "Cybersecurity Engineer | Mission IT",
    location: "Phoenix, AZ",
    avatar: avatar("Jordan Lee"),
    about: "Security engineer protecting church and nonprofit systems from modern threats.",
    experience: [{ id: "u13-exp1", title: "Security Engineer", organization: "Adventist Risk Technology", type: "full-time", startDate: "2020", current: true }],
    education: [{ id: "u13-edu1", school: "Southern Adventist University", degree: "BS", field: "Information Systems", startYear: "2015", endYear: "2019" }],
    ministry: [{ id: "u13-min1", role: "AV & Livestream Lead", organization: "Camelback SDA Church", current: true }],
    skills: ["Security Audits", "Cloud Security", "Incident Response", "Identity Management"],
    connectionCount: 129,
  },
  {
    id: "user-14",
    name: "Miriam Ortega",
    headline: "Higher Ed Recruiter | Student Success",
    location: "Berrien Springs, MI",
    avatar: avatar("Miriam Ortega"),
    about: "I recruit and mentor first-generation students pursuing purpose-driven careers.",
    experience: [{ id: "u14-exp1", title: "Enrollment Counselor", organization: "Andrews University", type: "full-time", startDate: "2019", current: true }],
    education: [{ id: "u14-edu1", school: "Andrews University", degree: "MA", field: "Higher Education Administration", startYear: "2017", endYear: "2019" }],
    ministry: [{ id: "u14-min1", role: "Pathfinder Director", organization: "Village SDA Church", current: true }],
    skills: ["Admissions", "Student Coaching", "Public Speaking", "Program Management"],
    connectionCount: 157,
  },
  {
    id: "user-15",
    name: "Samuel Okafor",
    headline: "Operations Manager | Community Services",
    location: "Atlanta, GA",
    avatar: avatar("Samuel Okafor"),
    about: "Operations leader coordinating food, housing, and workforce programs for families in need.",
    experience: [{ id: "u15-exp1", title: "Operations Manager", organization: "Atlanta Adventist Community Services", type: "full-time", startDate: "2017", current: true }],
    education: [{ id: "u15-edu1", school: "Oakwood University", degree: "BS", field: "Business Administration", startYear: "2009", endYear: "2013" }],
    ministry: [{ id: "u15-min1", role: "Community Outreach Elder", organization: "Berean SDA Church", current: true }],
    skills: ["Program Operations", "Volunteer Leadership", "Grant Coordination", "Partnerships"],
    connectionCount: 245,
  },
  {
    id: "user-16",
    name: "Rebekah Tran",
    headline: "Founder | Sabbath Table (Food Startup)",
    location: "San Jose, CA",
    avatar: avatar("Rebekah Tran"),
    about: "Building a food startup that hires refugees and funds local nutrition ministries.",
    experience: [{ id: "u16-exp1", title: "Founder", organization: "Sabbath Table", type: "full-time", startDate: "2022", current: true }],
    education: [{ id: "u16-edu1", school: "Pacific Union College", degree: "BS", field: "Entrepreneurship", startYear: "2014", endYear: "2018" }],
    ministry: [{ id: "u16-min1", role: "Sabbath Fellowship Host", organization: "Central Peninsula SDA", current: true }],
    skills: ["Startup Operations", "Food Product", "Social Enterprise", "Pitching"],
    connectionCount: 133,
    isPromoted: true,
  },
];

export const mockProfiles = users;
