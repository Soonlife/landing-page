import { documents, legalParams } from '../../_legal/documents';

export const dynamicParams = false;

export function generateStaticParams() {
    return legalParams();
}

export async function generateMetadata({ params }) {
    const { document } = await params;
    return { title: `${documents[document].title} · 순라이프` };
}

export default async function EmbedPage({ params }) {
    const { document } = await params;
    const { Content } = documents[document];
    return <Content privacyPath="/embed/privacy/" />;
}
