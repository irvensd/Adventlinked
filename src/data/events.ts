export type EventItem = {
  id: string;
  title: string;
  date: string;
  description: string;
  location?: string;
};

export const events: EventItem[] = [
  {
    id: "event-1",
    title: "Faith + Product Leadership Webinar",
    date: "Apr 2, 7:00 PM ET",
    description: "How Adventist founders and product leaders make strategic decisions with mission alignment.",
    location: "Online",
  },
  {
    id: "event-2",
    title: "Healthcare Ministry Roundtable",
    date: "Apr 6, 1:00 PM PT",
    description: "A practical session for clinicians and church leaders building sustainable health ministries.",
    location: "Zoom",
  },
  {
    id: "event-3",
    title: "Young Professionals Networking Night",
    date: "Apr 10, 6:30 PM Local",
    description: "Regional meetups for students and early-career professionals across North America.",
    location: "Multi-city",
  },
  {
    id: "event-4",
    title: "Mentorship Matching Live Session",
    date: "Apr 14, 8:00 PM ET",
    description: "Meet potential mentors and mentees in structured breakout conversations.",
    location: "Online",
  },
  {
    id: "event-5",
    title: "Church Communications Workshop",
    date: "Apr 18, 11:00 AM PT",
    description: "Tools and templates for church teams improving digital communication and storytelling.",
    location: "Online",
  },
  {
    id: "event-6",
    title: "Mission-Driven Startup Pitch Circle",
    date: "Apr 24, 5:00 PM PT",
    description: "Founders share ventures and get feedback from investors, operators, and ministry leaders.",
    location: "San Jose, CA + Stream",
  },
];
