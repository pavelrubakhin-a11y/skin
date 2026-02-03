/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'onfy-teal': '#00AB9E',
        'onfy-darkTeal': '#008C82',
        'onfy-cream': '#FBF9F5',
        'onfy-navy': '#1A2B3D',
        'onfy-gray': '#4A5568',
        'onfy-lightGray': '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'onfy': '12px',
      },
      boxShadow: {
        'onfy-sm': '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
        'onfy-lg': '0 4px 16px 0 rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}
