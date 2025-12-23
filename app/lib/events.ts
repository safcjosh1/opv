export type EventItem = {
    id: string;
    title: string;
    subtitle: string;
    city: string;
    venue: string;
    image?: string;
    category: "Private Table" | "Bottle Show" | "VIP Entry" | "Afterparty" | "Experience";
    dressCode?: string;
    minSpend?: string; // keep as string for now (£x,xxx)
    dateLabel: string; // “Fri 12 Jan” etc
    timeLabel: string; // “23:00 – late”
    description: string;
    inclusions: string[];
  };
  
  export const EVENTS: EventItem[] = [
    {
      id: "opv-table-ivy-mcr",
      title: "The Ivy — Private Dining & Champagne",
      subtitle: "Discreet private dining with premium bottle service coordination.",
      city: "Manchester",
      venue: "The Ivy (Private)",
      image: "/events/ivy.jpg",
      category: "Experience",
      dressCode: "Smart / tailored",
      minSpend: "£1,250+",
      dateLabel: "By request",
      timeLabel: "Evening",
      description:
        "A curated private dining experience with pre-arrival coordination, preferences, and discreet service.",
      inclusions: [
        "Reservation + coordination",
        "Arrival preferences (table, seating, timing)",
        "Optional chauffeur add-on",
        "Optional photographer/videographer add-on",
      ],
    },
    {
      id: "opv-vip-table-mnm",
      title: "VIP Private Table — MNKY House",
      subtitle: "Prime table placement, bottle show options, concierge handling.",
      city: "Manchester",
      venue: "MNKY House",
      image: "/events/mnky.jpg",
      category: "Private Table",
      dressCode: "Premium nightlife / elevated",
      minSpend: "£2,000+",
      dateLabel: "Fri / Sat",
      timeLabel: "23:00 – late",
      description:
        "OPV secures the table, manages guestlist, bottle selections, and provides full concierge coordination.",
      inclusions: [
        "VIP table reservation",
        "Guestlist management",
        "Bottle service coordination",
        "Optional security / close protection",
        "Optional videographer add-on",
      ],
    },
    {
      id: "opv-bottle-show-london",
      title: "Bottle Show — Mayfair Night",
      subtitle: "High-energy bottle presentation with premium spirits selection.",
      city: "London",
      venue: "Mayfair (partner venues)",
      image: "/events/mayfair.jpg",
      category: "Bottle Show",
      dressCode: "Black-tie optional / high-glam",
      minSpend: "£3,500+",
      dateLabel: "Sat",
      timeLabel: "23:30 – late",
      description:
        "A luxury nightlife experience built around premium bottle show presentation and VIP hosting.",
      inclusions: [
        "Table or booth placement",
        "Bottle show coordination",
        "Host + concierge support",
        "Optional chauffeur / return driver",
        "Optional videographer add-on",
      ],
    },
    {
      id: "opv-vip-entry-guestlist",
      title: "VIP Entry — Priority Guestlist",
      subtitle: "Skip the queue with vetted guestlist + concierge handling.",
      city: "Manchester",
      venue: "City centre (partner venues)",
      image: "/events/guestlist.jpg",
      category: "VIP Entry",
      dressCode: "Smart nightlife",
      minSpend: "£0",
      dateLabel: "Thu – Sun",
      timeLabel: "22:00 – 02:00",
      description:
        "Priority entry with concierge handling. Ideal when you want flexibility without table spend.",
      inclusions: [
        "Priority guestlist entry",
        "Concierge support on arrival",
        "Optional upgrade to table",
      ],
    },
  ];
  