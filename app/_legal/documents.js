import Privacy from './privacy';
import Terms from './terms';

export const documents = {
    terms: {
        title: '이용약관',
        description: '순라이프 및 순라이프 AI 서비스 이용약관. 회원가입과 계정, 서비스 이용 조건, AI 답변의 한계, 이용자의 의무, 책임과 분쟁 해결에 관한 사항을 안내합니다.',
        Content: Terms,
    },
    privacy: {
        title: '개인정보처리방침',
        description: '순라이프 및 순라이프 AI 서비스 개인정보처리방침. 수집하는 개인정보와 이용 목적, 보유 기간, AI 학습용 가명정보 처리, 방문 통계, 정보주체의 권리와 행사 방법을 안내합니다.',
        Content: Privacy,
    },
};

export function legalParams() {
    return Object.keys(documents).map((document) => ({ document }));
}
