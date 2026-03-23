export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "We found a co-lead for our plant through a thread here—someone whose experience matched what we needed, not just a résumé keyword.",
    author: "Marcus Williams",
    role: "Lead Pastor, Denver Metro SDA",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Marcus+Williams&backgroundColor=1a3d2f&textColor=ffffff",
  },
  {
    id: "t2",
    quote:
      "I can name what I do in medicine and why it matters to me without editing myself. That alone was worth joining.",
    author: "Dr. Priya Sharma",
    role: "Physician, Loma Linda University Health",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Priya+Sharma&backgroundColor=1a3d2f&textColor=ffffff",
  },
  {
    id: "t3",
    quote:
      "My role at ADRA started with a DM. The conversation moved fast because we weren’t translating acronyms or values from scratch.",
    author: "James Chen",
    role: "Senior Software Engineer, ADRA",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=James+Chen&backgroundColor=1a3d2f&textColor=ffffff",
  },
];
