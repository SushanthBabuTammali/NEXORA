export const owner = {
  name: "Sushanth Babu Tammali",
  shortName: "Sushanth",
  role: "Data & AI · MSc Data Science",
  location: "Cardiff, UK",
  email: "sushanthtastah@gmail.com",
  github: "https://github.com/SushanthBabuTammali",
  repo: "https://github.com/SushanthBabuTammali/NEXORA",
};

export const navItems = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/explore", label: "Explore", icon: "search" },
  { href: "/reels", label: "Reels", icon: "reels" },
  { href: "/videos", label: "Videos", icon: "videos" },
  { href: "/bookmarks", label: "Bookmarks", icon: "bookmark" },
  { href: "/profile", label: "Profile", icon: "user" },
  { href: "/why", label: "Why NEXORA", icon: "heart" },
  { href: "/contact", label: "Contact", icon: "mail" },
] as const;

export function mailto(subject: string, body = "") {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${owner.email}?${params.toString().replace(/\+/g, "%20")}`;
}

/** Public address of the site: an explicit override, else Vercel's production domain, else localhost. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");
