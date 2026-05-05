export type NavItem = {
  label: string;
  href: string;
  group: "overview" | "clients" | "production" | "system";
  description: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/",
    group: "overview",
    description: "Daily operational overview",
  },
  {
    label: "Jockeys",
    href: "/jockeys",
    group: "clients",
    description: "Jockey roster and profiles",
  },
  {
    label: "Trainers",
    href: "/trainers",
    group: "clients",
    description: "Trainer roster and profiles",
  },
  {
    label: "Owners",
    href: "/owners",
    group: "clients",
    description: "Owner roster and profiles",
  },
  {
    label: "Client Media",
    href: "/client-media",
    group: "production",
    description: "Approved image library per client",
  },
  {
    label: "Racecards",
    href: "/racecards",
    group: "production",
    description: "Race search, review and generation",
  },
  {
    label: "Winning Cards",
    href: "/winning-cards",
    group: "production",
    description: "Victory and podium content",
  },
  {
    label: "Settings",
    href: "/settings",
    group: "system",
    description: "Studio configuration",
  },
];

export const NAV_GROUPS: { id: NavItem["group"]; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "clients", label: "Clients" },
  { id: "production", label: "Production" },
  { id: "system", label: "System" },
];
