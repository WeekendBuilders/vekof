import {
  Monitor,
  Server,
  Brain,
  Smartphone,
  Cloud,
  Shield,
  Gamepad2,
  Rocket,
  Users,
  type LucideIcon,
} from "lucide-react";

/** Category → Lucide icon */
export const categoryIcons: Record<string, LucideIcon> = {
  Frontend: Monitor,
  Backend: Server,
  AI: Brain,
  Mobile: Smartphone,
  Cloud: Cloud,
  Cybersecurity: Shield,
  "Game Dev": Gamepad2,
  Startup: Rocket,
  Community: Users,
};

/** Category → accent gradient (from → to) */
export const categoryColors: Record<
  string,
  { from: string; to: string; accent: string }
> = {
  Frontend: {
    from: "#6366f1",
    to: "#8b5cf6",
    accent: "rgba(99,102,241,0.15)",
  },
  Backend: {
    from: "#10b981",
    to: "#34d399",
    accent: "rgba(16,185,129,0.15)",
  },
  AI: { from: "#f59e0b", to: "#fbbf24", accent: "rgba(245,158,11,0.15)" },
  Mobile: {
    from: "#ec4899",
    to: "#f472b6",
    accent: "rgba(236,72,153,0.15)",
  },
  Cloud: { from: "#06b6d4", to: "#22d3ee", accent: "rgba(6,182,212,0.15)" },
  Cybersecurity: {
    from: "#ef4444",
    to: "#f87171",
    accent: "rgba(239,68,68,0.15)",
  },
  "Game Dev": {
    from: "#a855f7",
    to: "#c084fc",
    accent: "rgba(168,85,247,0.15)",
  },
  Startup: {
    from: "#f97316",
    to: "#fb923c",
    accent: "rgba(249,115,22,0.15)",
  },
  Community: {
    from: "#14b8a6",
    to: "#2dd4bf",
    accent: "rgba(20,184,166,0.15)",
  },
};

/** Banner gradient presets — deterministically assigned per event */
export const bannerGradients = [
  "linear-gradient(135deg, #0f0f23 0%, #1a1a3e 40%, #2d1b69 100%)",
  "linear-gradient(135deg, #0a0a1a 0%, #1b2838 40%, #0d3b66 100%)",
  "linear-gradient(135deg, #1a0a0a 0%, #2d1a1a 40%, #4a1942 100%)",
  "linear-gradient(135deg, #0a1a0f 0%, #1a2d1a 40%, #1b4332 100%)",
  "linear-gradient(135deg, #1a1a0a 0%, #2d2a1a 40%, #4a3f19 100%)",
  "linear-gradient(135deg, #0a0f1a 0%, #1a2538 40%, #19334a 100%)",
  "linear-gradient(135deg, #150a1a 0%, #281a38 40%, #3b194a 100%)",
  "linear-gradient(135deg, #0f1a1a 0%, #1a3030 40%, #194a4a 100%)",
  "linear-gradient(135deg, #1a0a10 0%, #381a28 40%, #4a1935 100%)",
  "linear-gradient(135deg, #0a1a15 0%, #1a382d 40%, #194a3f 100%)",
];

/** Get a deterministic banner gradient for an event */
export function getBannerGradient(slug: string): string {
  const seed = slug
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return bannerGradients[seed % bannerGradients.length];
}

/** Default category fallback */
export const defaultCategoryColor = {
  from: "#6b7280",
  to: "#9ca3af",
  accent: "rgba(107,114,128,0.15)",
};
