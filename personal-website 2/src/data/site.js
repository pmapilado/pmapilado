// ---------------------------------------------------------------------------
// SITE-WIDE SETTINGS
// Edit this file to change the site title, navigation links, social links,
// and the default SEO copy used on any page that doesn't set its own.
// Nothing here is hardcoded in components — Header.jsx, Footer.jsx, and
// SEO.jsx all read from this file.
// ---------------------------------------------------------------------------

export const siteConfig = {
  title: "Patricia's World",
  shortTitle: 'Patricia Apilado',
  tagline: 'UX Content Strategist',
  url: 'https://pmapilado.github.io',
  defaultDescription:
    "Patricia Apilado is a UX Content Strategist specializing in content strategy, information architecture, SEO, and digital governance — with a well-lived life outside of work, too.",
  defaultOgImage: '/images/profile/headshot.svg',
};

// Main navigation, in order. Header.jsx and MobileMenu.jsx both render this
// array directly — add, remove, or reorder links here only.
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Resume', to: '/resume' },
  { label: 'For Fun', to: '/for-fun' },
  { label: 'Notes', to: '/notes' },
  { label: 'Contact', to: '/contact' },
];

// Social / contact links reused in the Footer and Contact page.
export const socialLinks = [
  { label: 'Email', href: 'mailto:pmapilado@gmail.com', icon: 'mail' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pmapilado', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/pmapilado', icon: 'github' },
];

export const footerNote =
  "Designed and built by Patricia Apilado. Thanks for stopping by.";
