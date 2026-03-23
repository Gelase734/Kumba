/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./*.js",
    "./**/*.js",
    "./*.html",
    "./**/*.html",
    "./Admin/**/*.{html,js,php}",
    "./Vendeur/**/*.{html,js,php}"
  ],

  safelist: [
    // Couleurs dynamiques
    "bg-primary", "text-primary", "border-primary", "hover:bg-blue-600", "hover:text-white",
    "hover:bg-red-500", "hover:bg-green-500", "hover:shadow-lg", "bg-opacity-10",
    "text-white", "text-black", "text-gray-500", "text-gray-700", "text-gray-900",
    "text-yellow-400", "text-gray-200", "text-gray-300", "text-gray-400",
    "text-green-800", "text-yellow-800", "bg-yellow-100", "bg-green-100",
    "hover:text-gray-200", "hover:text-gray-400",

    // États et disposition
    "active", "hidden", "block", "overflow-hidden", "overflow-y-auto", "overflow-x-auto",
    "relative", "absolute", "inset-0", "top-0", "right-0", "left-0", "bottom-0", "-mr-12",
    "z-10", "z-40", "z-50", "transition", "transition-opacity", "duration-300",

    // Layout & Spacing
    "grid", "grid-cols-1", "sm:grid-cols-2", "md:grid-cols-2", "lg:grid-cols-3", "xl:grid-cols-4",
    "gap-6", "gap-4", "flex", "inline-flex", "items-center", "justify-center", "justify-between",
    "space-y-4", "space-y-1", "space-x-2", "space-x-4", "w-full", "w-64", "w-10", "w-8", "w-6",
    "w-5", "w-4", "w-16", "h-full", "h-10", "h-16", "h-6", "h-5", "h-4",

    // Typography
    "text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl",
    "font-bold", "font-medium", "font-semibold", "whitespace-nowrap", "truncate",
    "font-['Pacifico']", "font-['Montserrat']",

    // Borders & Rounding
    "rounded", "rounded-md", "rounded-lg", "rounded-full", "rounded-button",
    "border", "border-2", "border-gray-200", "border-gray-300", "border-gray-500", "border-gray-600",
    "border-gray-700", "border-gray-800", "ring-1", "ring-black", "ring-opacity-5",

    // Backgrounds et effets
    "bg-secondary", "bg-opacity-90", "backdrop-blur-md", "bg-transparent",
    "hover:bg-primary", "hover:text-secondary", "transition-colors",
    "bg-[#141829]", "shadow-md", "bg-red-600", "hover:bg-red-700",

    // Lightbox support
    "fixed", "bg-black", "bg-opacity-80", "max-h-[90vh]", "max-w-[90vw]", "shadow-lg",
    "top-6", "right-6", "text-3xl",

    // Icônes remix utilisées
    "ri-menu-line", "ri-lg", "ri-dashboard-fill", "ri-2x",
    "ri-user-line", "ri-logout-box-line",
    "ri-calendar-line", "ri-dashboard-3-line", "ri-whatsapp-line", "ri-star-fill",
    "ri-map-pin-line", "ri-facebook-fill", "ri-instagram-line", "ri-linkedin-fill",
    "ri-youtube-line", "ri-phone-line", "ri-mail-line", "ri-add-circle-line",
    "ri-bar-chart-line", "ri-image-add-line", "ri-add-line",
    "ri-delete-bin-line", "ri-arrow-left-s-line", "ri-arrow-right-s-line",
    "ri-search-line",

    // Composants personnalisés JS
    "gallery-dot", "sr-only", "pointer-events-none", "origin-top-right"
  ],

  safelistPatterns: [
    /^text-(gray|green|yellow|red|primary|white|black)-\d+$/,
    /^bg-(gray|green|yellow|red|primary|black|white)-\d+$/,
    /^hover:bg-(gray|primary|blue|red)-\d+$/,
    /^hover:text-(gray|white|primary)-\d+$/,
    /^rounded(-[a-z]+)?$/,
    /^px-\d+$/, /^py-\d+$/, /^pt-\d+$/, /^pb-\d+$/, /^pl-\d+$/, /^pr-\d+$/,
    /^text-(xs|sm|base|lg|xl|2xl|3xl)$/,
    /^w-\d+$/, /^h-\d+$/,
    /^bg-\[#[0-9a-fA-F]{6}\]$/
  ],

  theme: {
  extend: {
    colors: {
      primary: "#c9a74a",
      gold: "#C9A84C",

      ink: "#14120c",
      midnight: "#0D1520",
      "slate-custom": "#1a1a24",

      "background-light": "#F5F0E8",
      "background-dark": "#1f1c13",

      ivory: "#F5F0E8",
      fog: "rgba(255, 255, 255, 0.05)"
    },

    fontFamily: {
      display: ["Cormorant Garamond", "serif"],
      body: ["Josefin Sans", "sans-serif"],
      sans: ["Manrope", "sans-serif"],
      serif: ["Cormorant Garamond", "serif"],
      accent: ["Josefin Sans", "sans-serif"],
      mono: ["Space Mono", "monospace"],
      technical: ["Space Mono", "monospace"]
    },

    borderRadius: {
      DEFAULT: "0.25rem",
      lg: "0.5rem",
      xl: "0.75rem",
      full: "9999px"
    }
  }
},

  plugins: [],
};
