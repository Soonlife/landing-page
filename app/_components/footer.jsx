export function Footer({ current }) {
    return (
        <footer className="SiteFooter">
            <span className="FooterLogo SoonWordmark"><span className="SoonAccent">순</span>라이프</span>
            <nav className="FooterLinks" aria-label="약관 및 정책">
                <a href="/terms/" className={current === 'terms' ? 'isStrong' : undefined} aria-current={current === 'terms' ? 'page' : undefined}>이용약관</a>
                <a href="/privacy/" className={current !== 'terms' ? 'isStrong' : undefined} aria-current={current === 'privacy' ? 'page' : undefined}>개인정보처리방침</a>
            </nav>
            <p>© 2026 Soonlife. All rights reserved.</p>
        </footer>
    );
}
