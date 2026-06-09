export const palette = {
  bg: "#FAFAFA",
  surface: "#F0EFED",
  text: "#0F0F0F",
  muted: "#6B7280",
  accent: "#D94517",
  accentHover: "#C13E14",
  line: "#E5E5E5",
  darkSurface: "#0F0F0F",
} as const;

export const typography = {
  heading: "'Playfair Display', Georgia, serif",
  body: "'DM Sans', 'Inter', system-ui, sans-serif",
  scale: { xs: "11px", sm: "13px", base: "16px", lg: "20px", xl: "25px", "2xl": "31px", "3xl": "39px", "4xl": "49px" },
  weight: { heading: 600, headingBold: 700, body: 400, bodyMedium: 500, bodyBold: 700 },
  lineHeight: { tight: 1.1, normal: 1.5, loose: 1.7 },
} as const;

export const animation = {
  duration: { fast: 0.2, normal: 0.35, slow: 0.6 },
  ease: [0.22, 1, 0.36, 1] as const,
  spring: { stiffness: 400, damping: 17 },
} as const;

export const site = {
  name: "NovaForm Precision",
  tagline: "Precision Manufacturing — Aerospace — Medical",
  description: "Precision CNC machining and custom metal fabrication for aerospace and medical industries. ISO 9001 / AS9100 certified.",
  nav: [
    { label: "About", href: "/about" },
    {
      label: "Capabilities",
      href: "/capabilities",
      children: [
        { label: "CNC Machining", href: "/capabilities#cnc" },
        { label: "Metal Fabrication", href: "/capabilities#fabrication" },
        { label: "Quality Systems", href: "/capabilities#quality" },
      ],
    },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" },
  ],
  stats: [
    { value: "25+", label: "Years in Operation" },
    { value: "50+", label: "CNC Machines" },
    { value: "AS9100", label: "Certified" },
    { value: "200+", label: "Skilled Engineers" },
  ],
} as const;
