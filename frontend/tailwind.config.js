/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}"
    ],
    theme: {
        extend: {
            colors: {
                metro: {
                    purple: '#6A1B9A',
                    'purple-light': '#7E57C2',
                    orange: '#F57C00',
                    'orange-light': '#FFB74D',
                    dark: '#1A1A1A',
                    light: '#F5F5F5'
                }
            },
            fontFamily: {
                'poppins': ['Poppins', 'sans-serif'],
                'inter': ['Inter', 'sans-serif']
            },
            animation: {
                'fade-in': 'fadeIn 0.6s ease-in',
                'slide-up': 'slideUp 0.5s ease-out',
                'pulse-soft': 'pulseSoft 2s ease-in-out infinite'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' }
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.8' }
                }
            },
            boxShadow: {
                'soft': '0 4px 6px rgba(0, 0, 0, 0.07)',
                'soft-lg': '0 10px 20px rgba(0, 0, 0, 0.1)'
            }
        },
    },
    plugins: [],
}
