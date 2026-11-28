/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"], // Keep dark mode option, but default to new light theme
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        handwritten: ["var(--font-caveat)", "cursive"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))", // Page background
        foreground: "hsl(var(--foreground))", // Default text
        primary: {
          DEFAULT: "hsl(var(--primary))", // Soft Sage Green
          foreground: "hsl(var(--primary-foreground))", // Text on primary
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))", // Light Beige/Cream
          foreground: "hsl(var(--secondary-foreground))", // Text on secondary
        },
        muted: {
          DEFAULT: "hsl(var(--muted))", // Lighter gray/beige for muted elements
          foreground: "hsl(var(--muted-foreground))", // Muted text
        },
        accent: {
          DEFAULT: "hsl(var(--accent))", // Dusty Rose or Soft Teal
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))", // Card background
          foreground: "hsl(var(--card-foreground))",
        },
        // For subtle textures or elements
        "brand-soft-leaf": "hsla(var(--primary), 0.1)",
        "brand-watercolor-wash": "hsla(var(--accent), 0.05)",
      },
      borderRadius: {
        lg: "var(--radius)", // Slightly softer radius
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        "soft-sm": "0 2px 4px rgba(0,0,0,0.03)",
        "soft-md": "0 4px 8px rgba(0,0,0,0.04)",
        "soft-lg": "0_8px_16px_rgba(0,0,0,0.05)",
      },
      backgroundImage: {
        "subtle-leaf-pattern": "url('/images/textures/subtle-leaf-pattern.png')",
        "watercolor-paper-texture": "url('/images/textures/watercolor-paper.png')", // Added new texture
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        sprout: {
          "0%": { transform: "scale(0.5) translateY(10px)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "scale(1) translateY(0px)", opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "bg-pan": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        sprout: "sprout 0.8s ease-out forwards",
        fadeIn: "fadeIn 0.5s ease-in-out",
        "bg-pan": "bg-pan 15s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
