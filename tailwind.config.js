module.exports = {
    content: ["./templates/**/*.html", "./static/js/**/*.js"],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Manrope', 'system-ui', 'sans-serif'],
                display: ['"Instrument Serif"', 'Georgia', 'serif'],
            },
            colors: {
                ink: {
                    DEFAULT: '#0B2A33',
                    soft: '#3F5A62',
                    muted: '#6B8389',
                },
                mist: '#F3FAFB',
                sea: {
                    50: '#EEFBFA',
                    100: '#D3F4F2',
                    200: '#A9E8E5',
                    300: '#72D5D3',
                    400: '#38BCBE',
                    500: '#16A0A5',
                    600: '#0F8089',
                    700: '#10666F',
                    800: '#12535B',
                    900: '#0F3F46',
                },
                celeste: {
                    50: '#F0F8FF',
                    100: '#DDF0FD',
                    200: '#B8E2FB',
                    300: '#86CEF7',
                    400: '#4DB5EF',
                    500: '#2698DB',
                }
            }
        },
    },
}
