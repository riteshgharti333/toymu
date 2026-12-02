export type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      {
        label: "Organization Overview",
        href: "/about-us#overview",
      },
      {
        label: "Vision & Mission",
        href: "/about-us#vision-mission",
      },
      {
        label: "Objectives & Core Values",
        href: "/about-us#objectives-values",
      },
      {
        label: "Management & Structure",
        href: "/about-us#management",
      },
      {
        label: "Legal Status",
        href: "/about-us#legal-status",
      },
      {
        label: "Partners & Donors",
        href: "/about-us#partners",
      },
    ],
  },
  {
    label: "Our Work",
    href: "/our-work",
    children: [
      {
        label: "Working Sectors",
        href: "/our-work#working-sectors",
      },
      {
        label: "Working Areas",
        href: "/our-work#working-areas",
      },
      {
        label: "Target Groups",
        href: "/our-work#target-groups",
      },
      {
        label: "Community Coverage",
        href: "/our-work#community-coverage",
      },
      {
        label: "Our Impact",
        href: "/our-work#impact",
      },
    ],
  },
  {
    label: "Projects",
    href: "/our-project",
  },
  {
    label: "Resources",
    children: [
      {
        label: "Policies & Guidelines",
        href: "/resources/policies",
      },
      {
        label: "Reports & Publications",
        href: "/resources/publications",
      },
      {
        label: "News & Updates",
        href: "/resources/news",
      },
      {
        label: "Photo Gallery",
        href: "/resources/gallery",
      },
    ],
  },
];
