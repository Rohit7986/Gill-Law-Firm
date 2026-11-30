export type PracticeArea = {
  slug: string;
  title: string;
  icon: "briefcase" | "users" | "scroll" | "heart" | "car" | "file";
  summary: string;
  body: string[];
  covers: string[];
};

// Copy is based on the firm's existing website text, cleaned up for grammar.
export const practiceAreas: PracticeArea[] = [
  {
    slug: "civil-litigation-business-transactions",
    title: "Civil Litigation and Business Transactions",
    icon: "briefcase",
    summary:
      "We help you make, negotiate and, if needed, litigate business transactions and contracts, so you don't have to carry these issues alone.",
    body: [
      "Business disputes and transactions can quickly become overwhelming. Our team can help you structure and negotiate agreements, and represent you in court when a dispute cannot be resolved any other way.",
      "We serve both clients who wish to pursue their own claims and those who need help defending suits filed against them, with a particular emphasis on business litigation.",
    ],
    covers: [
      "Business disputes and lawsuits",
      "Negotiating business transactions",
      "Defending claims filed against you",
      "Pursuing claims on your behalf",
    ],
  },
  {
    slug: "family-law",
    title: "Family Law",
    icon: "users",
    summary:
      "Help with the complex problems that arise from conflict in personal relationships, including divorce, child custody, paternity and division of assets.",
    body: [
      "Family matters are personal and often stressful. We help you work through the complex legal problems that arise from conflict in personal relationships.",
      "Whether you are facing a divorce, a custody question, a paternity matter or the identification and distribution of assets, we can help you understand your options and protect what matters most.",
    ],
    covers: ["Divorce", "Child custody", "Paternity", "Asset identification and distribution"],
  },
  {
    slug: "probate-and-trust",
    title: "Probate and Trust",
    icon: "scroll",
    summary:
      "Probate and estate matters come at an already difficult time. We help untangle the financial knots and ease family tensions. Free initial consultation.",
    body: [
      "Probate and estate matters are complex, and they usually arrive at an already difficult time. When dealing with a trust or probate there are financial knots to untangle, and sometimes family tensions to ease.",
      "You don't need to handle it alone. Call us for a free initial consultation.",
    ],
    covers: ["Probate administration", "Trust matters", "Estate questions", "Free initial consultation"],
  },
  {
    slug: "personal-injury-wrongful-death",
    title: "Personal Injury and Wrongful Death",
    icon: "heart",
    summary:
      "California law allows you to recover money when you are injured by another person's negligence, and lets families recover for a loved one's wrongful death.",
    body: [
      "California law allows you to recover money when you have been injured because of another person's negligence.",
      "It also allows the spouse, children and parents of a person whose death was caused by someone else's negligence to recover for their losses.",
    ],
    covers: ["Automobile accidents", "Medical malpractice", "Animal attacks", "Slip and fall injuries"],
  },
  {
    slug: "dui",
    title: "DUI Defense",
    icon: "car",
    summary:
      "Being arrested for driving under the influence does not mean you will be convicted. You have options, and it is important to speak with an attorney right away.",
    body: [
      "If you are arrested for driving under the influence of drugs or alcohol, it does not mean you are going to be convicted of DUI.",
      "Even if you feel you have no options, you do. Once arrested, it is very important to consult an attorney who can represent you.",
    ],
    covers: ["Alcohol related DUI", "Drug related DUI", "Representation after arrest"],
  },
  {
    slug: "breach-of-contract",
    title: "Breach of Contract",
    icon: "file",
    summary:
      "Clear contracts prevent disputes. We draft contracts with clear terms, and help if you are stuck in a contract with terms you did not agree to.",
    body: [
      "Contracts are written to keep a person or party bound to certain terms and conditions. If you want a contract with clearly written terms and conditions, we are here to help.",
      "If you feel you are stuck in a contract with terms you did not sign up for, contact us and we may be able to help.",
    ],
    covers: ["Contract drafting", "Contract review", "Breach of contract disputes"],
  },
];

export const team = [
  {
    name: "Kamalpreet Kaur Gill",
    role: "Attorney at Law",
    image: "/images/Kamal-Gill.jpg",
    bio: [
      "Kamal received her Juris Doctorate from the Laurence Drivon School of Law. During law school she received \"Top of the Class\" awards in Contracts and Constitutional Law. Before becoming an attorney she earned a degree in Computer Engineering, and she successfully managed her husband's dental practices for more than a decade.",
      "With her diverse background in technology and healthcare, she knows the importance of working closely with her clients to identify and address their legal needs.",
    ],
    linkedin: "https://www.linkedin.com/in/kamal-gill-92793326/",
  },
  {
    name: "Anthony Albert Ferrigno",
    role: "Of Counsel",
    image: null as string | null,
    bio: [
      "Attorney Anthony A. Ferrigno brings more than 40 years of experience to the firm's clients' legal matters, with an emphasis on business litigation.",
      "In 1974 he graduated near the top of his class from Southwestern University School of Law in Los Angeles. That same year he passed the California State Bar examination and was admitted to practice law. He is admitted to practice before all courts in the State of California, including the Federal Court, and has been admitted to the United States Supreme Court Bar.",
    ],
    linkedin: null as string | null,
  },
];

// NOTE: only real client testimonials should be listed here.
export const testimonials = [
  {
    quote:
      "Very professional service. Always kept me updated on where things were. My case is not done yet, but I am confident that we will win.",
    name: "Adam Mulderrig",
  },
  {
    quote:
      "My family's experience was very smooth and straightforward. They did a wonderful job with my case. The whole staff at the firm is very professional. The best thing was that whenever I needed advice, I was able to talk to Kamalpreet within 24 hours.",
    name: "Shah Paran",
  },
];

export const whyChooseUs = [
  {
    title: "Honest, Expert Lawyers",
    text: "Our motto is to be honest and still find a way to help our clients. The only way to do that is to be experts in our field, so we constantly keep ourselves up to date and use that expertise for you.",
  },
  {
    title: "Modern Legal Care",
    text: "We use modern case management systems to track every deadline. To make things easier for you, appointments can be attended by phone or video.",
  },
  {
    title: "Personal Service",
    text: "Our lawyers make it a priority to personally know our clients and understand their needs. That helps us represent you best.",
  },
];
