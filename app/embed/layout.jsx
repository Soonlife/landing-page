import Script from 'next/script';

export const metadata = {
    robots: { index: false, follow: false },
    icons: { icon: { url: '/resources/images/logo.svg', type: 'image/svg+xml' } },
};

export const viewport = { viewportFit: 'cover', colorScheme: 'light dark' };

export default function EmbedLayout({ children }) {
    return (
        <>
            <script dangerouslySetInnerHTML={{ __html: `
                (() => {
                    const theme = new URLSearchParams(location.search).get('theme');
                    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
                })();
            ` }} />
            <link rel="stylesheet" href="/resources/styles/embed.css" precedence="embed" />
            {children}
            <Script id="embed-link-theme">{`
                (() => {
                    const theme = document.documentElement.dataset.theme;
                    if (!theme) return;
                    for (const link of document.querySelectorAll('a[href^="/embed/"]')) {
                        const url = new URL(link.href);
                        url.searchParams.set('theme', theme);
                        link.href = url.pathname + url.search + url.hash;
                    }
                })();
            `}</Script>
        </>
    );
}
