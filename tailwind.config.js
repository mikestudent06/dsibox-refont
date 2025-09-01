import { join } from "path";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    join(
      __dirname,
      "{src,pages,components}/**/*!(*.stories|*.spec).{ts,tsx,html}"
    ),
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontSize: {
        "xs-compact": ["0.75rem", { lineHeight: "1.3" }], // 12px
        "sm-compact": ["0.8125rem", { lineHeight: "1.4" }], // 13px
        "base-compact": ["0.875rem", { lineHeight: "1.4" }], // 14px
        "lg-compact": ["0.9375rem", { lineHeight: "1.3" }], // 15px
        "xl-compact": ["1rem", { lineHeight: "1.3" }], // 16px
        "2xl-compact": ["1.125rem", { lineHeight: "1.3" }], // 18px
        "3xl-compact": ["1.25rem", { lineHeight: "1.3" }], // 20px
        // Override default sizes to be more compact
        xs: ["0.75rem", { lineHeight: "1.3" }],
        sm: ["0.8125rem", { lineHeight: "1.4" }],
        base: ["0.875rem", { lineHeight: "1.4" }],
        lg: ["0.9375rem", { lineHeight: "1.3" }],
        xl: ["1rem", { lineHeight: "1.3" }],
        "2xl": ["1.125rem", { lineHeight: "1.3" }],
        "3xl": ["1.25rem", { lineHeight: "1.3" }],
      },
      spacing: {
        "compact-xs": "0.25rem", // 4px
        "compact-sm": "0.375rem", // 6px
        "compact-md": "0.5rem", // 8px
        "compact-lg": "0.75rem", // 12px
        "compact-xl": "1rem", // 16px
        0.5: "0.125rem", // 2px
        1.5: "0.375rem", // 6px
        2.5: "0.625rem", // 10px
        3.5: "0.875rem", // 14px
        4.5: "1.125rem", // 18px
        5.5: "1.375rem", // 22px
        6.5: "1.625rem", // 26px
        7.5: "1.875rem", // 30px
      },
      minHeight: {
        6: "1.5rem", // 24px
        7: "1.75rem", // 28px
        8: "2rem", // 32px
        9: "2.25rem", // 36px
        10: "2.5rem", // 40px
      },
      maxWidth: {
        "xs-compact": "16rem", // 256px
        "sm-compact": "20rem", // 320px
        "md-compact": "24rem", // 384px
        "lg-compact": "28rem", // 448px
      },
      colors: {
        custom: {
          softGray: "#606C80",
          gray: "hsla(228, 26%, 96%, 1)",
          darkBlue: "hsla(223, 100%, 11%, 1)",
        },
        ...(() => {
          const baseColors = [
            "background",
            "foreground",
            "border",
            "input",
            "ring",
          ];
          const themedColors = [
            "card",
            "popover",
            "primary",
            "secondary",
            "muted",
            "accent",
            "destructive",
          ];
          const chartColors = [
            "chart-1",
            "chart-2",
            "chart-3",
            "chart-4",
            "chart-5",
          ];

          const colors = {};
          baseColors.forEach((color) => {
            colors[color] = `hsl(var(--${color}))`;
          });
          themedColors.forEach((color) => {
            colors[color] = {
              DEFAULT: `hsl(var(--${color}))`,
              foreground: `hsl(var(--${color}-foreground))`,
            };
          });
          colors.chart = {};
          chartColors.forEach((chart, i) => {
            colors.chart[i + 1] = `hsl(var(--${chart}))`;
          });
          return colors;
        })(),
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
        "fade-in": {
          from: { opacity: "0", transform: "translateY(-4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
        "pulse-slow": "pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        bounce: "bounce 1s infinite",
      },
      transitionDuration: {
        50: "50ms",
        150: "150ms",
        250: "250ms",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        compact: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "compact-md":
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        "compact-lg":
          "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    // Plugin personnalisé pour les utilitaires compacts
    function ({ addUtilities, theme }) {
      const newUtilities = {
        // Utilities for compact form elements
        ".form-compact": {
          "& .form-group": {
            marginBottom: theme("spacing.2"),
          },
          "& input, & textarea, & select": {
            fontSize: theme("fontSize.sm")[0],
            padding: `${theme("spacing.1")} ${theme("spacing.2")}`,
            minHeight: theme("minHeight.7"),
          },
          "& label": {
            fontSize: theme("fontSize.xs")[0],
            fontWeight: theme("fontWeight.medium"),
            marginBottom: theme("spacing.1"),
          },
          "& button": {
            fontSize: theme("fontSize.xs")[0],
            padding: `${theme("spacing.1")} ${theme("spacing.2")}`,
            minHeight: theme("minHeight.7"),
          },
        },

        // Utilities for compact tables
        ".table-compact": {
          fontSize: theme("fontSize.xs")[0],
          "& th, & td": {
            padding: `${theme("spacing.1")} ${theme("spacing.2")}`,
          },
          "& th": {
            fontSize: theme("fontSize.xs")[0],
            fontWeight: theme("fontWeight.semibold"),
            textTransform: "uppercase",
            letterSpacing: theme("letterSpacing.wide"),
          },
        },

        // Utilities for compact navigation
        ".nav-compact": {
          "& .nav-item": {
            fontSize: theme("fontSize.sm")[0],
            padding: `${theme("spacing.1")} ${theme("spacing.2")}`,
            minHeight: theme("minHeight.7"),
          },
        },

        // Utilities for compact buttons
        ".btn-compact": {
          fontSize: theme("fontSize.xs")[0],
          padding: `${theme("spacing.1")} ${theme("spacing.2")}`,
          minHeight: theme("minHeight.7"),
        },

        // Utilities for compact cards
        ".card-compact": {
          "& .card-header": {
            padding: theme("spacing.3"),
          },
          "& .card-content": {
            padding: theme("spacing.3"),
            paddingTop: "0",
          },
          "& .card-title": {
            fontSize: theme("fontSize.sm")[0],
            fontWeight: theme("fontWeight.semibold"),
          },
          "& .card-description": {
            fontSize: theme("fontSize.xs")[0],
          },
        },

        // Text truncation utilities
        ".truncate-1": {
          display: "-webkit-box",
          "-webkit-line-clamp": "1",
          "-webkit-box-orient": "vertical",
          overflow: "hidden",
        },
        ".truncate-2": {
          display: "-webkit-box",
          "-webkit-line-clamp": "2",
          "-webkit-box-orient": "vertical",
          overflow: "hidden",
        },
        ".truncate-3": {
          display: "-webkit-box",
          "-webkit-line-clamp": "3",
          "-webkit-box-orient": "vertical",
          overflow: "hidden",
        },

        // Scrollbar utilities
        ".scrollbar-thin": {
          "&::-webkit-scrollbar": {
            width: "6px",
            height: "6px",
          },
          "&::-webkit-scrollbar-track": {
            background: theme("colors.gray.100"),
            borderRadius: "6px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: theme("colors.gray.300"),
            borderRadius: "6px",
            "&:hover": {
              background: theme("colors.gray.400"),
            },
          },
        },

        ".scrollbar-hide": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        },

        // Focus utilities
        ".focus-compact": {
          "&:focus": {
            outline: "none",
            boxShadow: `0 0 0 1px ${theme("colors.primary.DEFAULT")}`,
          },
        },

        // Glass effect
        ".glass": {
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        },

        // Gradient utilities
        ".gradient-primary": {
          background: `linear-gradient(135deg, ${theme(
            "colors.primary.DEFAULT"
          )}, ${theme("colors.primary.600")})`,
        },

        // Animation utilities
        ".animate-pulse-slow": {
          animation: "pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        },

        // Layout utilities
        ".flex-center": {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },

        ".flex-between": {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        },

        ".flex-start": {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
        },

        ".flex-end": {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
        },
      };

      addUtilities(newUtilities);
    },
  ],
};
