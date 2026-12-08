import { Footer } from '../../_components/footer';
import { JsonLd, siteMetadata } from '../../_components/metadata';
import { documents, legalParams } from '../../_legal/documents';

export const dynamicParams = false;

export function generateStaticParams() {
    return legalParams();
}

export async function generateMetadata({ params }) {
    const { document } = await params;
    const { title, description } = documents[document];
    return siteMetadata({
        title: `${title} · 순라이프`,
        path: `/${document}/`,
        description,
        type: 'article',
    });
}

export default async function LegalPage({ params }) {
    const { document } = await params;
    const { title, Content } = documents[document];

    return (
        <>
            <link rel="stylesheet" href="/resources/styles/terms.css" precedence="site" />
            <header className="LocalNav isStatic">
                <div className="LocalNavInner">
                    <a className="NavBrand" href="/" aria-label="순라이프 홈으로">
                        <span className="SoonWordmark"><span className="SoonAccent">순</span>라이프</span>
                    </a>
                    <nav className="NavLinks" aria-label="기능 바로가기">
                        <a href="/">개요</a>
                        <a href="/#map">순맵</a>
                        <a href="/#bus">순버스</a>
                        <a href="/#ai">순라이프 AI</a>
                        <a href="/#news">학교 소식</a>
                        <a href="/#school">학교 생활</a>
                    </nav>
                    <a className="Button isPrimary isSmall" href="https://naver.me/Fc6l1Zgi" data-preregister="" target="_blank">사전 예약하기</a>
                </div>
            </header>
            <Content privacyPath="/privacy/" />
            <Footer current={document} />
            <JsonLd data={{
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: '순라이프', item: 'https://soonlife.net/' },
                    { '@type': 'ListItem', position: 2, name: title, item: `https://soonlife.net/${document}/` },
                ],
            }} />
        </>
    );
}
