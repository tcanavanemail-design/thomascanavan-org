export const profile = {
  name: "Thomas Canavan",
  location: "Olney, MD",
  siteTitle: "Thomas Canavan | Olney, MD",
  tagline: "What I'm working on in Montgomery County, and how you can get involved.",
  portrait: {
    src: "/images/thomas-canavan.jpg",
    webp: "/images/thomas-canavan.webp",
    alt: "Thomas Canavan speaking with neighbors at a community gathering",
  },
  heroBio:
    "Olney resident, civic volunteer, and Maryland Natural Resources Police reserve officer. I share the testimony I file as an individual and the public meetings where neighbors can take part.",
  communityHeading: "Here in the community",
  communityIntro: "Who I am, and the roles I hold in the community.",
  communityRoles: [
    "I serve as the Mid-County representative on the County-wide Recreation and Parks Advisory Board.",
    "I am the First VP of the Greater Olney Civic Association and Chair of the Public Policy and Government Committee.",
    "I founded the Olney Community Walk, a neighborhood gathering that introduces people to one another and to local organizations.",
    "I serve as a reserve officer with the Maryland Natural Resources Police.",
  ],
  meet: {
    heading: "Meet Thomas",
    intro: "A brief introduction.",
    paragraphs: [
      "I was born in Washington, D.C., raised in Prince George's County, Maryland, and was the first in my family to go to college. Along the way, I've lived in cities across the country and spent nine months in the Czech Republic, experiences that gave me a lasting appreciation for how communities work and why local institutions are important.",
      "My career has been about building programs that serve people. I started with District of Columbia Public Schools, leading after-school and summer programs at two Title I schools. In Los Angeles County, I built year-round arts and career-education programs at the Millard Sheets Art Center before returning to Maryland to direct programs at the Delaplaine Arts Center in Frederick. Across public education, arts institutions, and nonprofit executive leadership, my job has been the same at its core: listening to the people a program is meant to serve, building partnerships, and doing the day-to-day operational work such as budgets, staffing, facilities, and long-term planning.",
      "My wife Jenya and I live in Olney with our two sons, who attend Montgomery County Public Schools, and our dog, Dug.",
      "I started this site to show how anyone can get involved. Many of the decisions that shape our daily lives are made in public hearings, advisory boards, and local legislative sessions, which are all processes that can feel opaque from the outside. By sharing what I'm following, the testimony I submit as an individual resident, and upcoming public meetings, I hope to pull back the curtain and show how neighbors can participate and help shape our democracy.",
    ],
    civicRoles: [
      "First Vice President of the Greater Olney Civic Association and Chair of its Public Policy and Government Committee",
      "Founder of the Olney Community Run and Walk, a GOCA initiative",
      "Mid-County representative on the Montgomery County Recreation and Parks Advisory Board",
      "Maryland Natural Resources Police reserve officer",
      "George Washington University legislative affairs master's student",
    ],
  },
  contact: {
    heading: "Contact",
    intro:
      "Whether you have a question, an idea, or a concern about our community, send it my way.",
  },
  newsletter: {
    heading: "Stay in touch",
    intro:
      "Get an occasional email when I file testimony, take a position, or find a public meeting worth attending.",
    success: "Thank you. I'll be in touch with the next issue.",
  },
  issuesIntro:
    "This page is a record of positions I've taken on the record as an individual, through written testimony or public comment.",
  calendarIntro:
    "This is a list of public meetings and events where I plan to be and that any neighbor could attend.",
  recentTestimonyIntro: "The positions I've taken on the record, with dates and links.",
} as const;

export const navItems = [
  { to: "/meet-thomas", label: "Meet Thomas" },
  { to: "/issues", label: "Issues" },
  { to: "/calendar", label: "Calendar" },
  { to: "/contact", label: "Contact" },
] as const;
