export type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "Organization Overview", href: "/about/overview" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "Objectives & Core Values", href: "/about/objectives" },
      { label: "Management & Structure", href: "/about/management" },
      { label: "Legal Status", href: "/about/legal-status" },
      { label: "Partners & Donors", href: "/about/partners" },
    ],
  },
  {
    label: "Our Work",
    children: [
      { label: "Working Sectors", href: "/work/sectors" },
      { label: "Working Areas", href: "/work/areas" },
      { label: "Target Groups", href: "/work/target-groups" },
      { label: "Community Coverage", href: "/work/coverage" },
      { label: "Our Impact", href: "/work/impact" },
    ],
  },
  {
    label: "Projects",
    children: [
      { label: "Ongoing Projects", href: "/projects/ongoing" },
      { label: "Completed Projects", href: "/projects/completed" },
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "Policies & Guidelines", href: "/resources/policies" },
      { label: "Reports & Publications", href: "/resources/publications" },
      { label: "News & Updates", href: "/resources/news" },
      { label: "Photo Gallery", href: "/resources/gallery" },
    ],
  },
];
