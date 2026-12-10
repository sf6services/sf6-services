type SiteConfig = {
  site_domain: string;
  site_name: string;
  site_description: string;
  brand: {
    legalName: string;
    logoPath: string;
    logoUrl: string;
    footerLogoPath: string;
    socialLinks: string[];
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    hoursLong: string;
    hoursShort: string;
  };
  footer: {
    copyrightName: string;
    copyrightYears: string;
    summary: string;
  };
};

export const siteConfig: SiteConfig = {
  site_name: "SSS — SF6 Services",
  site_description:
    "Professional SF6 gas handling services. Higher efficiency, lower costs, and fewer emissions for power utilities, switchgear manufacturers, and contractors worldwide.",
  site_domain: "https://www.sf6-services.com",
  brand: {
    legalName: "SSS SF6 Services",
    logoPath: "/images/services/home/logo-sss-horizontal.png",
    logoUrl: "/images/services/home/logo-sss-horizontal.png",
    footerLogoPath: "/images/services/home/logo-sss-square.png",
    socialLinks: [],
  },
  contact: {
    phone: "+86-0371-68988008",
    email: "sales@sf6relations.com",
    address: "Building 21, Liandong International Enterprise Port, Zhengzhou, Henan, China",
    hoursLong: "Monday - Friday: 9:00 AM - 6:00 PM",
    hoursShort: "Mon-Fri: 9:00-18:00",
  },
  footer: {
    copyrightName: "sf6-services.com",
    copyrightYears: "2026",
    summary: "Higher Efficiency. Lower Costs. Fewer Emissions.",
  },
};
