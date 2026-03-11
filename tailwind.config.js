/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4f46e5',
                    dark: '#3730a3',
                    light: '#818cf8',
                },
            },
            backdropBlur: {
                xs: '2px',
            },
            animation: {
                'fade-in': 'fadeIn 0.8s ease-out forwards',
                'slide-up': 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
                'slide-up-delay': 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s forwards',
                'slide-up-delay-2': 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.3s forwards',
                'slide-up-delay-3': 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.45s forwards',
                'float': 'float 6s ease-in-out infinite',
                'float-delayed': 'float 6s ease-in-out 2s infinite',
                'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(32px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px) rotate(6deg)' },
                    '50%': { transform: 'translateY(-16px) rotate(6deg)' },
                },
                pulseSlow: {
                    '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
                    '50%': { opacity: '0.7', transform: 'scale(1.08)' },
                },
            },
        },
    },
    plugins: [],
}
