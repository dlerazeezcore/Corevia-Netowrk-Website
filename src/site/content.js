import { navClients } from "../data/clients";
import { Icon } from "../design/icons";

// Client entries come from the registry (src/data/clients.json, "nav": true).
const NAV = [
  { name: "Work", href: "#work" },
  ...navClients(),
  { name: "Capabilities", href: "#capabilities" },
  { name: "Approach", href: "#approach" },
  { name: "Contact", href: "#contact" },
];
const STATS = [
  {
    to: 4,
    suffix: "",
    label: "Client platforms designed and delivered",
  },
  {
    to: 190,
    suffix: "+",
    label: "Countries covered by Tulip Booking's eSIM store",
  },
  {
    to: 2,
    suffix: "",
    label: "App stores shipped to — iOS and Android",
  },
  {
    to: 100,
    suffix: "%",
    label: "Designed, built and supported in-house",
  },
];
const CAPABILITIES = [
  {
    n: "01",
    title: "Product design",
    desc: "Research, flows, interface and the design system behind them. Designed to be built, not just presented.",
    tags: ["UX & UI", "Design systems", "Prototypes"],
  },
  {
    n: "02",
    title: "Web & mobile engineering",
    desc: "Websites, web apps and mobile apps built to production standard, in English and right-to-left languages.",
    tags: ["Web apps", "iOS & Android", "RTL + EN"],
  },
  {
    n: "03",
    title: "Reservation & booking platforms",
    desc: "Search, pricing, wallets, ticketing and the staff tools around them, set up for the way you actually sell.",
    tags: ["Flights", "eSIM", "Wallets & ledgers"],
  },
  {
    n: "04",
    title: "AI & MCP integrations",
    desc: "Your systems opened to Claude, ChatGPT and other assistants, with permissions and approvals built in from the start.",
    tags: ["MCP servers", "Tool design", "Approvals"],
  },
  {
    n: "05",
    title: "Accounting, HR & business systems",
    desc: "Accounting, HR, PBX and CRM implemented properly and connected to the software that feeds them.",
    tags: ["Accounting", "HR", "PBX & CRM"],
  },
  {
    n: "06",
    title: "Brand & identity",
    desc: "Naming, identity and the digital presence that carries it, for the companies we build with.",
    tags: ["Identity", "Websites", "Print"],
  },
];
const PRINCIPLES = [
  {
    icon: Icon.Network,
    title: "The whole stack, one team",
    desc: "Design, engineering and the back office are handled together, so nothing falls into the gap between vendors.",
  },
  {
    icon: Icon.RefreshCw,
    title: "Connected by default",
    desc: "If two systems hold the same number, they should agree on their own. We wire them so they do.",
  },
  {
    icon: Icon.ShieldCheck,
    title: "AI with real limits",
    desc: "Assistants get real tools and real permissions. They can do the work, and they stop for approval when money moves.",
  },
];
const PROCESS = [
  {
    n: "01",
    title: "Discover",
    desc: "We map how the business really runs: who does what, in which system, and where the same thing gets typed twice.",
  },
  {
    n: "02",
    title: "Design",
    desc: "We design the product and the architecture together, so every screen has a system behind it.",
  },
  {
    n: "03",
    title: "Build",
    desc: "We engineer to production standard and connect it end to end: payments, books, people, AI.",
  },
  {
    n: "04",
    title: "Launch & support",
    desc: "We ship, train your team, and stay on to support and extend what we delivered.",
  },
];

export { NAV, STATS, CAPABILITIES, PRINCIPLES, PROCESS };
