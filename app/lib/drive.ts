export type DriveItem = {
    id: string;
    title: string;
    subtitle?: string;
    category?: string;
    description?: string;
    price?: number;
    image?: string;
  };
  
  export const DRIVE: DriveItem[] = [
    {
      id: "rolls-royce-ghost",
      title: "Rolls-Royce Ghost",
      subtitle: "Ultra-luxury chauffeur experience",
      category: "Chauffeur",
      description:
        "Flagship Rolls-Royce Ghost with professional chauffeur. Ideal for executive travel and events.",
      price: 950,
      image: "/drive/rolls-royce-ghost.jpg",
    },
    {
      id: "lamborghini-huracan",
      title: "Lamborghini Huracán",
      subtitle: "High-performance supercar",
      category: "Self-Drive",
      description:
        "V10 Lamborghini Huracán. Self-drive experience with optional videographer package.",
      price: 1200,
      image: "/drive/lamborghini-huracan.jpg",
    },
    {
      id: "mercedes-v-class",
      title: "Mercedes-Benz V-Class",
      subtitle: "Luxury group transport",
      category: "Chauffeur",
      description:
        "Executive Mercedes V-Class. Discreet, spacious, perfect for airport transfers or nights out.",
      price: 420,
      image: "/drive/mercedes-v-class.jpg",
    },
    {
      id: "range-rover-autobiography",
      title: "Range Rover Autobiography",
      subtitle: "Luxury SUV with presence",
      category: "Chauffeur / Self-Drive",
      description:
        "Top-spec Range Rover Autobiography. Comfort, power, and prestige combined.",
      price: 650,
      image: "/drive/range-rover.jpg",
    },
  ];
  