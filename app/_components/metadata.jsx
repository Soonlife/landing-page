const shareImage = {
    url: '/resources/images/og-image.png',
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: '순라이프 앱 아이콘과 ‘순천향의 모든 생활을 한 곳에서’ 문구',
};

export function siteMetadata({
    title,
    path,
    description,
    shareTitle = title,
    shareDescription = description,
    type = 'website',
}) {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type,
            url: path,
            siteName: '순라이프',
            title: shareTitle,
            description: shareDescription,
            images: [shareImage],
            locale: 'ko_KR',
        },
        twitter: {
            card: 'summary_large_image',
            title: shareTitle,
            description: shareDescription,
            images: [{ url: shareImage.url, alt: shareImage.alt }],
        },
    };
}

export function JsonLd({ data }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}
