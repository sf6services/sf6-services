// Define the menu items
export const mainMenu = {
  services: "/",
  experience: "/experience",
  equipment: "/equipment",
  getService: "/get-service",
  technicalExchange: "/technical-exchange",
};

export const contentMenu = {
  services: "/",
  experience: "/experience",
  equipment: "/equipment",
  getService: "/get-service",
  technicalExchange: "/technical-exchange",
};

const labelMap: Record<string, string> = {
  services: "Services",
  experience: "Experience",
  equipment: "Equipment",
  getService: "Get Service",
  technicalExchange: "Technical Exchange",
  home: "Home",
  products: "Equipment",
  solutions: "Services",
  contact: "Get Service",
};

export const menuLabel = (key: string) =>
  labelMap[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
