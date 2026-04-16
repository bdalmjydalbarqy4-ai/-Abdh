/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'deep-green': '#0B3D2E',
        'rich-gold': '#D4AF37',
        'soft-black': '#0A0A0A',
        'glass-bg': 'rgba(255, 255, 255, 0.03)',
      },
      fontFamily: {
        'arabic': ['Tajawal', 'Cairo', 'sans-serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': 'radial-gradient(circle at 20% 30%, #0B3D2E 0%, #051F16 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #B8942E 100%)',
      },
      boxShadow: {
        'premium': '0 20px 40px -12px rgba(0, 0, 0, 0.5), 0 4px 18px -4px rgba(0, 0, 0, 0.3)',
        'glass': '0 8px 32px 0 rgba(11, 61, 46, 0.15)',
        'gold-glow': '0 8px 32px rgba(212, 175, 55, 0.25)',
      },
      backdropBlur: { 'glass': '12px' },
    },
  },
  plugins: [],
}
