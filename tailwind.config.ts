import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        coral: "hsl(17, 90%, 55%)",
        cyan: {
          DEFAULT: "hsl(174, 72%, 46%)",
          400: "hsl(178, 82%, 55%)",
          500: "hsl(174, 72%, 46%)",
          600: "hsl(170, 72%, 38%)",
        },
        emerald: {
          DEFAULT: "hsl(160, 84%, 39%)",
          400: "hsl(158, 64%, 52%)",
          500: "hsl(160, 84%, 39%)",
          600: "hsl(162, 84%, 32%)",
        },
        violet: {
          DEFAULT: "hsl(258, 90%, 66%)",
          400: "hsl(255, 82%, 67%)",
          500: "hsl(258, 90%, 60%)",
          600: "hsl(258, 80%, 52%)",
          900: "hsl(258, 50%, 12%)",
        },
        amber: {
          400: "hsl(38, 92%, 50%)",
          500: "hsl(38, 92%, 50%)",
          600: "hsl(32, 95%, 44%)",
          700: "hsl(26, 90%, 37%)",
          800: "hsl(22, 82%, 31%)",
          900: "hsl(25, 45%, 10%)",
        },
        orange: {
          400: "hsl(27, 96%, 61%)",
          500: "hsl(25, 95%, 53%)",
        },
        pink: {
          500: "hsl(330, 81%, 60%)",
        },
        purple: {
          500: "hsl(270, 70%, 60%)",
          900: "hsl(260, 40%, 18%)",
        },
        teal: {
          500: "hsl(166, 76%, 41%)",
          900: "hsl(165, 35%, 14%)",
        },
        blue: {
          500: "hsl(217, 91%, 60%)",
          600: "hsl(217, 91%, 50%)",
        },
        slate: {
          50: "hsl(210, 40%, 98%)",
          100: "hsl(210, 40%, 96%)",
          900: "hsl(222, 47%, 11%)",
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "slide-in": "slide-in 0.3s ease-out forwards",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
