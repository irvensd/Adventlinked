export type Group = {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  imageUrl?: string;
  category: string;
  isJoined?: boolean;
};

export const mockGroups: Group[] = [
  {
    id: "group-1",
    name: "Adventist Entrepreneurs",
    description: "Faith-centered business owners, founders, and aspiring entrepreneurs building ventures with purpose.",
    memberCount: 1247,
    category: "Business",
    isJoined: true,
  },
  {
    id: "group-2",
    name: "Healthcare Professionals",
    description: "Nurses, doctors, administrators, and health workers in Adventist healthcare and ministry.",
    memberCount: 2893,
    category: "Healthcare",
    isJoined: true,
  },
  {
    id: "group-3",
    name: "Pastors & Ministry Leaders",
    description: "Ordained ministers, youth pastors, and church leaders for fellowship and resource sharing.",
    memberCount: 1567,
    category: "Ministry",
    isJoined: false,
  },
  {
    id: "group-4",
    name: "Tech & Ministry",
    description: "Developers, IT professionals, and creatives building tools for the church.",
    memberCount: 892,
    category: "Technology",
    isJoined: true,
  },
  {
    id: "group-5",
    name: "Adventist Creatives",
    description: "Writers, designers, photographers, and artists serving through their craft.",
    memberCount: 534,
    category: "Creative",
    isJoined: false,
  },
  {
    id: "group-6",
    name: "Students & Young Professionals",
    description: "University students and early-career Adventists navigating faith and profession.",
    memberCount: 2103,
    category: "Community",
    isJoined: true,
  },
  {
    id: "group-7",
    name: "Health Ministry Advocates",
    description: "Church health ministry coordinators and wellness program leaders.",
    memberCount: 678,
    category: "Healthcare",
    isJoined: true,
  },
  {
    id: "group-8",
    name: "Education & Academia",
    description: "Teachers, professors, and education administrators in Adventist institutions.",
    memberCount: 987,
    category: "Education",
    isJoined: false,
  },
];
