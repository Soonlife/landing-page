import Script from 'next/script';
import { preload } from 'react-dom';

export const viewport = { themeColor: '#000000' };

export default function SiteLayout({ children }) {
    preload('/resources/fonts/HSSanTokki20-wordmark.woff2', {
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous',
    });

    return (
        <>
            <link rel="stylesheet" href="/resources/styles/root.css" precedence="site" />
            <link rel="stylesheet" href="/resources/styles/index.css" precedence="site" />
            {children}
            <Script
                src="https://tracker.soonlife.net/script.js"
                data-website-id="8c1d4c5d-113c-4b09-b04d-39cd8e42c38a"
                data-do-not-track="true"
            />
        </>
    );
}
