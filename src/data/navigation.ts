export interface NavItem {
  href: string;
  label: string;
}

export const mainNavigation: NavItem[] = [
  { href: "/roadmap", label: "Roadmap" },
  { href: "/project", label: "Your Project" },
];

export const footerNavigation: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/roadmap", label: "Curriculum roadmap" },
  { href: "/project", label: "Capstone project" },
];
