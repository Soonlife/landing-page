export const metadata = {
    metadataBase: new URL('https://soonlife.net'),
    icons: {
        icon: [
            { url: '/resources/images/logo.svg', type: 'image/svg+xml' },
            { url: '/resources/images/favicon-64.png', type: 'image/png', sizes: '64x64' },
        ],
        apple: '/resources/images/apple-touch-icon.png',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="ko" suppressHydrationWarning>
            <body>{children}</body>
        </html>
    );
}
