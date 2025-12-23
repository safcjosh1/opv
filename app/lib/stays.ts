export type Stay = {
    id: string;
    title: string;
    location: string;
    description: string;
    image: string;
    price: number;
    lat: number;
    lng: number;
  };
  
  export const STAYS: Stay[] = [
    {
      id: "spinningfields-penthouse",
      title: "Spinningfields Penthouse",
      location: "Manchester",
      description:
        "High-rise penthouse overlooking Spinningfields. Minimal, discreet, premium finish.",
      image: "/stays/spinningfields.jpg",
      price: 450,
      lat: 53.4809,
      lng: -2.2516,
    },
    {
      id: "deansgate-suite",
      title: "Deansgate Suite",
      location: "Manchester",
      description:
        "City-centre suite with skyline views and concierge-ready access.",
      image: "/stays/deansgate.jpg",
      price: 320,
      lat: 53.4764,
      lng: -2.2507,
    },
    {
      id: "alderley-edge-villa",
      title: "Alderley Edge Villa",
      location: "Cheshire",
      description:
        "Private villa for longer stays, events, and high-privacy clients.",
      image: "/stays/alderley.jpg",
      price: 980,
      lat: 53.3035,
      lng: -2.2366,
    },
    {
      id: "media-city-loft",
      title: "Media City Loft",
      location: "Salford",
      description:
        "Modern waterfront loft near MediaCity with premium interior finishes.",
      image: "/stays/mediacity.jpg",
      price: 290,
      lat: 53.4722,
      lng: -2.298,
    },
  ];
  