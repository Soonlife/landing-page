export const description = "순천향대학교 학생을 위한 캠퍼스 생활 앱 순라이프. 3D 캠퍼스 지도와 강의실 찾기, 셔틀 실시간 도착 시간, 순라이프 AI, 공지·학사 일정·학식, 시간표·성적·외박 신청까지 한 앱에서. 2026년 12월 iOS · Android 출시 예정.";
export const shareDescription = "3D 캠퍼스 지도, 셔틀 도착 시간, 순라이프 AI, 공지·학식, 시간표와 외박 신청까지. 2026년 12월 iOS · Android 출시 예정.";

export const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": "https://soonlife.net/#website",
            "url": "https://soonlife.net/",
            "name": "순라이프",
            "alternateName": ["Soonlife", "순라이프 앱"],
            "inLanguage": "ko-KR",
            "publisher": { "@id": "https://soonlife.net/#organization" }
        },
        {
            "@type": "Organization",
            "@id": "https://soonlife.net/#organization",
            "name": "순라이프",
            "url": "https://soonlife.net/",
            "logo": "https://soonlife.net/resources/images/app-icon.png"
        },
        {
            "@type": "MobileApplication",
            "name": "순라이프",
            "alternateName": "Soonlife",
            "description": "순천향대학교 학생을 위한 캠퍼스 생활 앱 순라이프. 3D 캠퍼스 지도와 강의실 찾기, 셔틀 실시간 도착 시간, 순라이프 AI, 공지·학사 일정·학식, 시간표·성적·외박 신청까지 한 앱에서. 2026년 12월 iOS · Android 출시 예정.",
            "operatingSystem": "iOS, Android",
            "applicationCategory": "EducationalApplication",
            "inLanguage": "ko-KR",
            "image": "https://soonlife.net/resources/images/app-icon.png",
            "url": "https://soonlife.net/",
            "publisher": { "@id": "https://soonlife.net/#organization" }
        }
    ]
};
