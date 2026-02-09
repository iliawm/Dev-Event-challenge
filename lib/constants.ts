export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}
export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Summit 2024",
    slug: "react-summit-2024",
    location: "Amsterdam, Netherlands",
    date: "June 14-18, 2024",
    time: "9:00 AM - 6:00 PM"
  },
  {
    image: "/images/event2.png",
    title: "AI/ML DevCon",
    slug: "ai-ml-devcon",
    location: "San Francisco, CA",
    date: "July 22-24, 2024",
    time: "10:00 AM - 7:00 PM"
  },
  {
    image: "/images/event3.png",
    title: "Global Hackathon Week",
    slug: "global-hackathon-week",
    location: "Virtual Event",
    date: "August 5-12, 2024",
    time: "24/7 Access"
  },
  {
    image: "/images/event4.png",
    title: "Next.js Conf",
    slug: "nextjs-conf",
    location: "New York, NY",
    date: "September 15-16, 2024",
    time: "9:30 AM - 5:30 PM"
  },
  {
    image: "/images/event5.png",
    title: "DevOps World",
    slug: "devops-world",
    location: "London, UK",
    date: "October 8-10, 2024",
    time: "8:00 AM - 6:00 PM"
  },
  {
    image: "/images/event6.png",
    title: "Web3 Builder Summit",
    slug: "web3-builder-summit",
    location: "Austin, TX",
    date: "November 12-14, 2024",
    time: "9:00 AM - 8:00 PM"
  }
];