import { copyFile } from 'node:fs/promises';

// 배포된 앱의 iframe 및 기존 웹 링크는 같은 정적 페이지를 계속 연다.
for (const route of ['terms', 'privacy', 'embed/terms', 'embed/privacy']) {
    await copyFile(`out/${route}/index.html`, `out/${route}.html`);
}
