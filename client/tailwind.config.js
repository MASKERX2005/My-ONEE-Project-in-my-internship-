/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                newEmployee: '#d1fae5',    // Tailwind's emerald-100 for newly added employee highlighting
                newEmployeeBorder: '#10b981', // Tailwind's emerald-500
            }
        },
    },
    plugins: [],
}
