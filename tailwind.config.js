/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'warm-black': '#121212',
                'warm-gray': '#1e1e1e',
                'clay': '#2c2522',
                'cream': '#f4f1ea',
                'accent': '#d4a373',
                'accent-dim': '#a98467',
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                serif: ['Fraunces', 'serif'],
            },
        },
    },
    plugins: [],
}
