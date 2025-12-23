export type EventType =
  | "VIP Table"
  | "Bottle Show"
  | "Private Dining"
  | "Afterparty"
  | "Experience";

export type EventItem = {
  id: string;
  title: string;
  city: "Manchester" | "London";
  venue: string;
  type: EventType;
  minimumSpendFrom: number; // GBP
  vibe: string[];
  time: string;
  dress: "Smart" | "Smart Casual" | "Black Tie";
  notes: string;
  includes: string[];
};

export const EVENTS: EventItem[] = [
  {
    id: "vip-table-spinningfields",
    title: "VIP Table — Spinningfields",
    city: "Manchester",
    venue: "Prestige Club (Example)",
    type: "VIP Table",
    minimumSpendFrom: 1200,
    vibe: ["Discreet", "Premium crowd", "Table service"],
    time: "Fri · 23:00 → Late",
    dress: "Smart",
    notes: "Priority entry, hosted table, premium placement subject to availability.",
    includes: ["Hosted entry", "Dedicated host", "Table service coordination"],
  },
  {
    id: "bottle-show-saturday",
    title: "Bottle Show Package — Saturday",
    city: "Manchester",
    venue: "Velvet Room (Example)",
    type: "Bottle Show",
    minimumSpendFrom: 1800,
    vibe: ["Celebration", "Show service", "Content-ready"],
    time: "Sat · 23:30 → Late",
    dress: "Smart",
    notes: "Show presentation, host service. Videography can be added via OPV Drive.",
    includes: ["Bottle show", "Hosted table", "Priority entry"],
  },
  {
    id: "private-dining-chefs-table",
    title: "Private Dining — Chef’s Table",
    city: "London",
    venue: "Members’ Venue (Example)",
    type: "Private Dining",
    minimumSpendFrom: 950,
    vibe: ["Quiet luxury", "Networking", "Curated menu"],
    time: "Any day · 19:00 → 22:30",
    dress: "Smart Casual",
    notes: "Menu customisation and requirements handled by OPV concierge.",
    includes: ["Curated menu", "Discreet service", "Concierge coordination"],
  },
  {
    id: "afterparty-hosted-entry",
    title: "Afterparty + Hosted Entry",
    city: "Manchester",
    venue: "Late Room (Example)",
    type: "Afterparty",
    minimumSpendFrom: 350,
    vibe: ["Fast entry", "Hosted", "No queue"],
    time: "Fri/Sat · 00:30 → Late",
    dress: "Smart",
    notes: "Hosted entry for group, table optional.",
    includes: ["Hosted entry", "Group coordination"],
  },
  {
    id: "luxury-weekend-experience",
    title: "Luxury Weekend Experience",
    city: "Manchester",
    venue: "OPV Curated",
    type: "Experience",
    minimumSpendFrom: 2500,
    vibe: ["Stays + Drive", "Content-ready", "Concierge managed"],
    time: "Weekend",
    dress: "Smart Casual",
    notes: "Bundle: stay, car, table, and optional videography.",
    includes: ["Bundle planning", "Concierge run-sheet", "Priority coordination"],
  },
];

export type DriveType = "Chauffeur" | "Self-drive" | "Experience";

export type Vehicle = {
  id: string;
  name: string;
  category: "Executive" | "SUV" | "Sports" | "V-Class";
  city: "Manchester" | "London";
  fromPerDay: number; // GBP
  type: DriveType[];
  features: string[];
  contentNote: string;
};

export const FLEET: Vehicle[] = [
  {
    id: "vclass-premium",
    name: "Mercedes V-Class · Premium",
    category: "V-Class",
    city: "Manchester",
    fromPerDay: 420,
    type: ["Chauffeur", "Self-drive"],
    features: ["Airport ready", "Privacy glass", "Group travel"],
    contentNote: "Perfect for arrivals, nightlife runs, and discreet movement.",
  },
  {
    id: "range-rover-autobiography",
    name: "Range Rover · Autobiography",
    category: "SUV",
    city: "Manchester",
    fromPerDay: 650,
    type: ["Chauffeur", "Self-drive", "Experience"],
    features: ["Commanding presence", "Luxury interior", "City or countryside"],
    contentNote: "Best all-rounder for content + comfort.",
  },
  {
    id: "s-class-lwb",
    name: "Mercedes S-Class · LWB",
    category: "Executive",
    city: "London",
    fromPerDay: 780,
    type: ["Chauffeur"],
    features: ["White-glove driver", "Quiet luxury", "Business travel"],
    contentNote: "Boardroom-level travel with maximum discretion.",
  },
  {
    id: "lamborghini-huracan",
    name: "Lamborghini Huracán",
    category: "Sports",
    city: "London",
    fromPerDay: 1450,
    type: ["Self-drive", "Experience"],
    features: ["Content-ready", "Weekend flex", "Track option by request"],
    contentNote: "For standout content sessions and premium weekend experiences.",
  },
];

export function gbp(n: number) {
  return n.toLocaleString("en-GB", { style: "currency", currency: "GBP" });
}
