import Script from 'next/script';
import { Footer } from '../_components/footer';
import { JsonLd, siteMetadata } from '../_components/metadata';
import { description, shareDescription, structuredData } from './home-metadata';

export const metadata = {
    ...siteMetadata({
        title: '순라이프',
        path: '/',
        description,
        shareTitle: '순라이프 · 순천향의 모든 생활을 한 곳에서',
        shareDescription,
    }),
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    applicationName: '순라이프',
    appleWebApp: { title: '순라이프' },
    formatDetection: { telephone: false },
};

export default function Home() {
    return (
        <>
            {/* 아이콘: Tabler Icons (MIT, https://tabler.io/icons) — 앱과 같은 아이콘 세트 */}
            <svg className="IconSprite" aria-hidden="true">
                <symbol id="i-arrow-up" viewBox="0 0 24 24">
                    <path d="M12 5l0 14" />
                    <path d="M18 11l-6 -6" />
                    <path d="M6 11l6 -6" />
                </symbol>
                <symbol id="i-books" viewBox="0 0 24 24">
                    <path d="M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14" />
                    <path d="M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14" />
                    <path d="M5 8h4" />
                    <path d="M9 16h4" />
                    <path
                        d="M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041" />
                    <path d="M14 9l4 -1" />
                    <path d="M16 16l3.923 -.98" />
                </symbol>
                <symbol id="i-bus" viewBox="0 0 24 24">
                    <path d="M4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                    <path d="M16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                    <path d="M4 17h-2v-11a1 1 0 0 1 1 -1h14a5 7 0 0 1 5 7v5h-2m-4 0h-8" />
                    <path d="M16 5l1.5 7l4.5 0" />
                    <path d="M2 10l15 0" />
                    <path d="M7 5l0 5" />
                    <path d="M12 5l0 5" />
                </symbol>
                {/* 출시 플랫폼 로고: 선 아이콘 대신 면을 채운 로고 */}
                <symbol id="i-logo-apple" viewBox="0 0 24 24">
                    <path fill="currentColor" stroke="none"
                        d="M15.079 5.999l.239 .012c1.43 .097 3.434 1.013 4.508 2.586a1 1 0 0 1 -.344 1.44c-.05 .028 -.372 .158 -.497 .217a4.15 4.15 0 0 0 -.722 .431c-.614 .461 -.948 1.009 -.942 1.694c.01 .885 .339 1.454 .907 1.846c.208 .143 .436 .253 .666 .33c.126 .043 .426 .116 .444 .122a1 1 0 0 1 .662 .942c0 2.621 -3.040 6.381 -5.286 6.381c-.79 0 -1.272 -.091 -1.983 -.315l-.098 -.031c-.463 -.146 -.702 -.192 -1.133 -.192c-.52 0 -.863 .06 -1.518 .237l-.197 .053c-.575 .153 -.964 .226 -1.5 .248c-2.749 0 -5.285 -5.093 -5.285 -9.072c0 -3.87 1.786 -6.92 5.286 -6.92c.297 0 .598 .045 .909 .128c.403 .107 .774 .26 1.296 .508c.787 .374 .948 .44 1.009 .44h.016c.03 -.003 .128 -.047 1.056 -.457c1.061 -.467 1.864 -.685 2.746 -.616l-.24 -.012z" />
                    <path fill="currentColor" stroke="none" d="M14 1a1 1 0 0 1 1 1a3 3 0 0 1 -3 3a1 1 0 0 1 -1 -1a3 3 0 0 1 3 -3z" />
                </symbol>
                <symbol id="i-logo-android" viewBox="0 0 24 24">
                    <path fill="currentColor" stroke="none" fillRule="evenodd"
                        d="M2 19a10 10 0 0 1 20 0z M7.4 15.2a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0z M14.3 15.2a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0z" />
                    <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" d="M6.6 11.2l-2.1 -3.6 M17.4 11.2l2.1 -3.6" />
                </symbol>
                <symbol id="i-calendar-event" viewBox="0 0 24 24">
                    <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12" />
                    <path d="M16 3l0 4" />
                    <path d="M8 3l0 4" />
                    <path d="M4 11l16 0" />
                    <path d="M8 15h2v2h-2l0 -2" />
                </symbol>
                <symbol id="i-checkbox" viewBox="0 0 24 24">
                    <path d="M9 11l3 3l8 -8" />
                    <path d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9" />
                </symbol>
                <symbol id="i-chevron-down" viewBox="0 0 24 24">
                    <path d="M6 9l6 6l6 -6" />
                </symbol>
                <symbol id="i-chevron-left" viewBox="0 0 24 24">
                    <path d="M15 6l-6 6l6 6" />
                </symbol>
                <symbol id="i-chevron-right" viewBox="0 0 24 24">
                    <path d="M9 6l6 6l-6 6" />
                </symbol>
                <symbol id="i-id-badge-2" viewBox="0 0 24 24">
                    <path d="M7 12h3v4h-3l0 -4" />
                    <path d="M10 6h-6a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h16a1 1 0 0 0 1 -1v-12a1 1 0 0 0 -1 -1h-6" />
                    <path d="M10 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -3" />
                    <path d="M14 16h2" />
                    <path d="M14 12h4" />
                </symbol>
                <symbol id="i-link" viewBox="0 0 24 24">
                    <path d="M9 15l6 -6" />
                    <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" />
                    <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />
                </symbol>
                <symbol id="i-map-pin" viewBox="0 0 24 24">
                    <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                    <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />
                </symbol>
                <symbol id="i-microphone" viewBox="0 0 24 24">
                    <path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5" />
                    <path d="M5 10a7 7 0 0 0 14 0" />
                    <path d="M8 21l8 0" />
                    <path d="M12 17l0 4" />
                </symbol>
                <symbol id="i-moon" viewBox="0 0 24 24">
                    <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />
                </symbol>
                <symbol id="i-palette" viewBox="0 0 24 24">
                    <path
                        d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25" />
                    <path d="M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                    <path d="M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                    <path d="M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                </symbol>
                <symbol id="i-player-pause" viewBox="0 0 24 24">
                    <path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />
                    <path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />
                </symbol>
                <symbol id="i-player-play" viewBox="0 0 24 24">
                    <path d="M7 4v16l13 -8l-13 -8" />
                </symbol>
                <symbol id="i-search" viewBox="0 0 24 24">
                    <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                    <path d="M21 21l-6 -6" />
                </symbol>
                <symbol id="i-sparkles" viewBox="0 0 24 24">
                    <path
                        d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6" />
                </symbol>
                <symbol id="i-speakerphone" viewBox="0 0 24 24">
                    <path d="M18 8a3 3 0 0 1 0 6" />
                    <path d="M10 8v11a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1v-5" />
                    <path
                        d="M12 8l4.524 -3.77a.9 .9 0 0 1 1.476 .692v12.156a.9 .9 0 0 1 -1.476 .692l-4.524 -3.77h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h8" />
                </symbol>
                <symbol id="i-tools-kitchen-2" viewBox="0 0 24 24">
                    <path d="M19 3v12h-5c-.023 -3.681 .184 -7.406 5 -12m0 12v6h-1v-3m-10 -14v17m-3 -17v3a3 3 0 1 0 6 0v-3" />
                </symbol>
                <symbol id="i-x" viewBox="0 0 24 24">
                    <path d="M18 6l-12 12" />
                    <path d="M6 6l12 12" />
                </symbol>
            </svg>

            <header className="LocalNav">
                <div className="LocalNavInner">
                    <a className="NavBrand" href="#top" aria-label="순라이프 맨 위로">
                        <span className="SoonWordmark"><span className="SoonAccent">순</span>라이프</span>
                    </a>
                    <nav className="NavLinks" aria-label="기능 바로가기">
                        <a href="#top" className="isActive">개요</a>
                        <a href="#map">순맵</a>
                        <a href="#bus">순버스</a>
                        <a href="#ai">순라이프 AI</a>
                        <a href="#news">학교 소식</a>
                        <a href="#school">학교 생활</a>
                    </nav>
                    <a className="Button isPrimary isSmall" href="https://naver.me/Fc6l1Zgi" data-preregister="" target="_blank">사전 예약하기</a>
                </div>
            </header>

            <main>
                {/* 첫 화면 */}
                <section className="Hero" id="top">
                    <p className="HeroWordmark" role="img" aria-label="순라이프">
                        <span className="SoonlifeLogo" aria-hidden="true">
                            <span className="SoonWordmark SoonAccent">순</span>
                            <span id="ServiceNameScrollView">
                                <span className="SoonWordmark" data-centered="">라이프</span>
                                <span className="SoonWordmark">라이프 AI</span>
                                <span className="SoonWordmark">맵</span>
                                <span className="SoonWordmark">밥</span>
                                <span className="SoonWordmark">버스</span>
                            </span>
                        </span>
                    </p>
                    <h1 className="HeroTitle">순천향의 모든 생활을<br />한 곳에서.</h1>
                    <p className="HeroNote">2026년 12월 출시 예정</p>
                    <a className="Button isPrimary isPill HeroCta" href="https://naver.me/Fc6l1Zgi" data-preregister="" target="_blank">사전 예약하기</a>

                    <div className="HeroStage" aria-hidden="true">
                        <span className="AppTile HeroIcon"><img src="/resources/images/app-icon.png" alt="" width="200"
                                height="200" /></span>
                        <span className="Float isA"><i style={{ '--tint': 'var(--green)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-bus"></use>
                                </svg></i><span><b>하교직행</b>4분 후 도착</span></span>
                        <span className="Float isB"><i style={{ '--tint': 'var(--teal)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-map-pin"></use>
                                </svg></i><span><b>M502</b>멀티미디어관 5층</span></span>
                        <span className="Float isC"><i style={{ '--tint': 'var(--purple)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-sparkles"></use>
                                </svg></i><span><b>장학금 언제까지야?</b>11월 21일까지예요</span></span>
                        <span className="Float isF"><i style={{ '--tint': 'var(--blue)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-speakerphone"></use>
                                </svg></i><span><b>공지 요약</b>근로장학생 · 11/21 마감</span></span>
                        <span className="Float isD"><i style={{ '--tint': 'var(--orange)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-tools-kitchen-2"></use>
                                </svg></i><span><b>오늘 점심</b>돈육바베큐볶음</span></span>
                        <span className="Float isE"><i style={{ '--tint': 'var(--red)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-calendar-event"></use>
                                </svg></i><span><b>D-3</b>수강 정정 마감</span></span>
                    </div>
                </section>

                {/* 하이라이트 */}
                <section className="Highlights" aria-labelledby="highlights-title">
                    <h2 className="VisuallyHidden" id="highlights-title">하이라이트</h2>
                    <div className="Gallery" data-gallery="">
                        <ul className="GalleryTrack">
                            <li className="Slide">
                                <div className="SlideVisual">
                                    <div className="Frag isLarge">
                                        <div className="ASearch"><svg className="Icon" aria-hidden="true">
                                                <use href="#i-search"></use>
                                            </svg><span>M502</span><i className="Caret"></i></div>
                                        <ul className="ACard AList">
                                            <li><span className="ABadge">M</span><span className="ACopy"><b>멀티미디어관 5층</b><small>M502 ·
                                                        강의실</small></span><svg className="Icon" aria-hidden="true">
                                                    <use href="#i-chevron-right"></use>
                                                </svg></li>
                                            <li><span className="ABadge isSoft">M</span><span
                                                    className="ACopy"><b>멀티미디어관</b><small>C11</small></span><svg className="Icon"
                                                    aria-hidden="true">
                                                    <use href="#i-chevron-right"></use>
                                                </svg></li>
                                        </ul>
                                    </div>
                                </div>
                                <p className="SlideCaption"><b>강의실까지 한 번에.</b> 강의실 코드를 입력하면 3D 캠퍼스 맵에서 건물과 층을 바로 찾아요.</p>
                            </li>
                            <li className="Slide">
                                <div className="SlideVisual">
                                    <div className="Frag isLarge">
                                        <div className="ACard ABusRow">
                                            <span className="AWell" style={{ '--well': '#ff8a3d' }}><svg className="Icon" aria-hidden="true">
                                                    <use href="#i-bus"></use>
                                                </svg></span>
                                            <span className="ACopy"><b>하교직행</b><small>종점 도착 · 정시 운행</small></span>
                                            <span className="AEta"><b>4분 후</b><small>21:07 도착</small></span>
                                        </div>
                                    </div>
                                </div>
                                <p className="SlideCaption"><b>셔틀은 기다리지 말고 맞춰서.</b> 실시간 열차 위치로 계산한 도착 시간을 알려 줘요.</p>
                            </li>
                            <li className="Slide">
                                <div className="SlideVisual">
                                    <div className="Frag isLarge AChat">
                                        <p className="ABubbleUser">이번 학기 수강 정정 언제까지야?</p>
                                        <div className="AAssistant"><span className="AAvatar"><i className="BrandMark"></i></span>
                                            <p>11월 19일 오후 5시까지예요. 포털 수강신청 메뉴에서 정정할 수 있어요.</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="SlideCaption"><b>궁금하면 그냥 물어보세요.</b> 순라이프 AI가 공지와 학칙을 찾아 읽고 답해요.</p>
                            </li>
                            <li className="Slide">
                                <div className="SlideVisual">
                                    <div className="Frag isLarge">
                                        <div className="ACard ADday"><small>학사 일정</small><b>D-3</b><span>수강 정정 마감</span></div>
                                    </div>
                                </div>
                                <p className="SlideCaption"><b>마감일은 먼저 챙겨 줘요.</b> 다가오는 학사 일정을 D-day로 보여 줘요.</p>
                            </li>
                            <li className="Slide">
                                <div className="SlideVisual">
                                    <img className="IndoorShot isLarge" src="/resources/images/app/indoor-5f-dark.webp"
                                        alt="멀티미디어관 5층 3D 실내 안내 화면. 501호부터 520호까지의 호실 배치와 계단, 엘리베이터, 화장실 위치가 보여요." width="1220"
                                        height="780" decoding="async" />
                                </div>
                                <p className="SlideCaption"><b>건물 안까지 3D로.</b> 층을 고르면 그 층의 호실 배치가 펼쳐져요.</p>
                            </li>
                        </ul>
                        <div className="GalleryControls">
                            <div className="GalleryDots" role="group" aria-label="하이라이트 고르기"></div>
                            <button type="button" className="GalleryPlay" aria-pressed="false" aria-label="자동 넘김 멈추기"
                                data-gallery-play=""><svg className="Icon isPause" aria-hidden="true">
                                    <use href="#i-player-pause"></use>
                                </svg><svg className="Icon isPlay" aria-hidden="true">
                                    <use href="#i-player-play"></use>
                                </svg></button>
                        </div>
                    </div>
                </section>

                {/* 순맵 */}
                <section className="Block" id="map">
                    <div className="BlockHead Reveal">
                        <p className="BlockEyebrow isWordmark" aria-label="순맵"><span className="SoonWordmark" aria-hidden="true"><span className="SoonAccent">순</span>맵</span></p>
                        <h2 className="BlockTitle">캠퍼스가 손안에 3D로.<br />더 정확하게. 더 쉽게.</h2>
                        <p className="BlockIntro">강의실 코드 하나면 건물과 층까지 찾아요. 직관적인 3D 건물과 층별 실내 안내로, 처음 가는 강의실도 헤매지 않아요.</p>
                    </div>
                    <div className="Cards" data-cards="">
                        <ul className="CardTrack">
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ASearch"><svg className="Icon" aria-hidden="true">
                                                <use href="#i-search"></use>
                                            </svg><span>M502</span><i className="Caret"></i></div>
                                        <ul className="ACard AList">
                                            <li><span className="ABadge">M</span><span className="ACopy"><b>멀티미디어관 5층</b><small>M502 ·
                                                        강의실</small></span><svg className="Icon" aria-hidden="true">
                                                    <use href="#i-chevron-right"></use>
                                                </svg></li>
                                            <li><span className="ABadge isSoft">M</span><span
                                                    className="ACopy"><b>멀티미디어관</b><small>C11</small></span><svg className="Icon"
                                                    aria-hidden="true">
                                                    <use href="#i-chevron-right"></use>
                                                </svg></li>
                                        </ul>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>강의실 코드로 검색.</b> M502처럼 시간표에 적힌 코드를 입력하면, 3D 캠퍼스 맵에서 건물과 층을 바로 찾아요.
                                </p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard APlace">
                                            <span className="ABadge isLarge">ML</span>
                                            <span className="ACopy"><b className="isTitle">미디어랩스</b><small>B19</small></span>
                                            <span className="AClose"><svg className="Icon" aria-hidden="true">
                                                    <use href="#i-x"></use>
                                                </svg></span>
                                            <span className="ATags"><span>GS25</span><span>인쇄실</span><span>글로벌문화카페</span></span>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>건물 정보.</b> 지도에서 건물을 누르면 그 건물에 어떤 학과가 있는지, 편의점·카페 같은 편의시설은 어디 있는지 한번에 보여 줘요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual isShot">
                                    <picture className="IndoorShot">
                                        <img src="/resources/images/app/indoor-5f-card-dark.webp"
                                            alt="멀티미디어관 5층 3D 실내 안내 화면. 501호부터 520호까지의 호실 배치와 계단, 엘리베이터, 화장실 위치가 보여요."
                                            width="800" height="928" loading="lazy" decoding="async" />
                                    </picture>
                                </div>
                                <p className="CardCaption"><b>3D 실내 안내.</b> 보고 싶은 층을 고르면 강의실 배치는 물론 계단과 엘리베이터 위치까지 한눈에 보여요.</p>
                            </li>
                        </ul>
                        <div className="CardControls"><button type="button" className="Arrow" data-prev="" aria-label="이전"><svg
                                    className="Icon" aria-hidden="true">
                                    <use href="#i-chevron-left"></use>
                                </svg></button><button type="button" className="Arrow" data-next="" aria-label="다음"><svg className="Icon"
                                    aria-hidden="true">
                                    <use href="#i-chevron-right"></use>
                                </svg></button></div>
                    </div>
                </section>

                {/* 순버스 */}
                <section className="Block" id="bus">
                    <div className="BlockHead Reveal">
                        <p className="BlockEyebrow isWordmark" aria-label="순버스"><span className="SoonWordmark" aria-hidden="true"><span className="SoonAccent">순</span>버스</span></p>
                        <h2 className="BlockTitle">셔틀은 기다리지 말고.<br />시간 맞춰 나가세요.</h2>
                        <p className="BlockIntro">신창역과 캠퍼스를 오가는 셔틀의 도착 시간을 1호선 실시간 열차 위치로 계산해요. 가까운 정류장의 다음 버스를 먼저 보여 줘요.</p>
                    </div>
                    <div className="Cards" data-cards="">
                        <ul className="CardTrack">
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard ABusRow">
                                            <span className="AWell" style={{ '--well': '#ff8a3d' }}><svg className="Icon" aria-hidden="true">
                                                    <use href="#i-bus"></use>
                                                </svg></span>
                                            <span className="ACopy"><b>하교직행</b><small>종점 도착 · 정시 운행</small></span>
                                            <span className="AEta"><b>4분 후</b><small>21:07 도착</small></span>
                                        </div>
                                        <div className="ACard ABusRow">
                                            <span className="AWell" style={{ '--well': '#2d85f0' }}><svg className="Icon" aria-hidden="true">
                                                    <use href="#i-bus"></use>
                                                </svg></span>
                                            <span className="ACopy"><b>등교직행</b><small>후문 방면 · 2분 지연</small></span>
                                            <span className="AEta"><b>9분 후</b><small>21:12 출발</small></span>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>실시간 도착 시간.</b> 열차가 늦어지면 셔틀도 늦어지는 만큼, 실제 열차 위치를 반영해 도착 시간을 계산해요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard AStops">
                                            <p className="AHead"><b>하교직행</b><small>신창역 방면</small></p>
                                            <ol>
                                                <li className="isPassed"><span>정문</span><time>21:00</time></li>
                                                <li className="isPassed"><span>향설기념중앙도서관</span><time>21:01</time></li>
                                                <li className="isNow"><span>후문</span><time>지금</time></li>
                                                <li><span>신창(순천향대)역</span><time>21:07</time></li>
                                            </ol>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>정류장마다 도착 시각.</b> 버스가 지금 어느 정류장을 지나는지, 다음 정류장에는 언제 도착하는지 보여 줘요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag ABusStage" data-bus-stage="">
                                        <div className="ABusModel" data-bus-model="" aria-hidden="true"></div>
                                        <div className="AChips isCenter" role="group" aria-label="노선 고르기"><button type="button"
                                                className="AChip isActive" data-bus-color="" aria-pressed="true">전체</button><button
                                                type="button" className="AChip" data-bus-color="#2d85f0"
                                                aria-pressed="false">등교</button><button type="button" className="AChip"
                                                data-bus-color="#ed7b35" aria-pressed="false">하교</button><button type="button"
                                                className="AChip" data-bus-color="#049a5c" aria-pressed="false">학내순환</button></div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>노선별로 골라 보기.</b> 등교·하교 직행과 학내 순환 중 원하는 노선만 골라 볼 수 있어요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard AFirstLast">
                                            <span><small>첫차</small><b data-roll="">08:10</b></span>
                                            <i></i>
                                            <span><small>막차</small><b data-roll="">21:40</b></span>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>첫차·막차와 운휴 안내.</b> 오늘 운행하는 노선과 첫차·막차, 운휴일까지 미리 알려 줘요.</p>
                            </li>
                        </ul>
                        <div className="CardControls"><button type="button" className="Arrow" data-prev="" aria-label="이전"><svg
                                    className="Icon" aria-hidden="true">
                                    <use href="#i-chevron-left"></use>
                                </svg></button><button type="button" className="Arrow" data-next="" aria-label="다음"><svg className="Icon"
                                    aria-hidden="true">
                                    <use href="#i-chevron-right"></use>
                                </svg></button></div>
                    </div>
                </section>

                {/* 순라이프 AI */}
                <section className="Block" id="ai">
                    <div className="BlockHead Reveal">
                        <p className="BlockEyebrow isWordmark" aria-label="순라이프 AI"><span className="SoonWordmark" aria-hidden="true"><span className="SoonAccent">순</span>라이프 AI</span></p>
                        <h2 className="BlockTitle">어디에 물어볼지 모를 땐.<br />그냥 물어보세요.</h2>
                        <p className="BlockIntro">학교 공지와 학칙, 학사 일정을 직접 찾아 읽고 답해요. 평소 말투 그대로 묻고, 답변의 근거가 된 공지까지 바로 확인해요.</p>
                    </div>
                    <div className="Cards" data-cards="">
                        <ul className="CardTrack">
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag AChat">
                                        <p className="ABubbleUser">신청 가능한 장학금 알려줘</p>
                                        <div className="AAssistant"><span className="AAvatar"><i className="BrandMark"></i></span>
                                            <p data-stream="">지금 신청할 수 있는 장학금은 2개예요.</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>대화하듯 편하게.</b> 공지 찾을 필요 없이 평소 말투 그대로 물어보면 돼요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <p className="ALabel">출처</p>
                                        <div className="ASources">
                                            <span><b>교내 근로장학생 모집 안내</b><small>장학 · 11.12</small></span>
                                            <span><b>향설나눔 장학금 신청 안내</b><small>장학 · 11.10</small></span>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>근거까지 함께.</b> 답변마다 참고한 공지를 출처로 달아 둬서, 원문을 눌러 바로 확인할 수 있어요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <p className="ALabel isCenter">듣고 있어요…</p>
                                        <div className="AComposer"><span className="isTyped">다음 셔틀 언제 와?</span><span
                                                className="AMic isOn"><svg className="Icon" aria-hidden="true">
                                                    <use href="#i-microphone"></use>
                                                </svg></span><span className="ASend"><svg className="Icon" aria-hidden="true">
                                                    <use href="#i-arrow-up"></use>
                                                </svg></span></div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>말로 물어보기.</b> 마이크를 눌러 말하면 입력창에 질문이 들어가요. 걸으면서도 편하게 물어봐요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual isTight">
                                    <div className="Frag AChat">
                                        <p className="ABubbleUser">군대 가는데 휴학 신청 어떻게 해?</p>
                                        <div className="AAssistant">
                                            <span className="AAvatar"><i className="BrandMark"></i></span>
                                            <div className="AStep" data-stream="">
                                                <b>1단계. 포털 접속</b>
                                                <p>종합정보시스템에 로그인해요.</p>
                                                <b>2단계. 휴학 신청</b>
                                                <p>학적 › 변동처리 › 휴학신청에서 사유를 고르고 신청해요.</p>
                                                <img className="AShot" src="/resources/images/app/ai-step-leave.webp" alt="종합정보시스템의 휴학신청(학생용) 화면. 휴학 사유 목록과 신청 버튼이 빨간 상자로 표시되어 있어요." width="1149" height="556" loading="lazy" decoding="async" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>사진까지 함께.</b> 공지에 첨부된 안내 이미지까지 읽고, 따라 해야 할 화면 사진을 글과 함께 단계별로 보여 줘요.</p>
                            </li>
                        </ul>
                        <div className="CardControls"><button type="button" className="Arrow" data-prev="" aria-label="이전"><svg
                                    className="Icon" aria-hidden="true">
                                    <use href="#i-chevron-left"></use>
                                </svg></button><button type="button" className="Arrow" data-next="" aria-label="다음"><svg className="Icon"
                                    aria-hidden="true">
                                    <use href="#i-chevron-right"></use>
                                </svg></button></div>
                    </div>
                </section>

                {/* 학교 소식 */}
                <section className="Block" id="news">
                    <div className="BlockHead Reveal">
                        <p className="BlockEyebrow">공지 · 학사 일정 · 학식</p>
                        <h2 className="BlockTitle">놓치면 안 되는 소식만.<br />한곳에 모아서.</h2>
                        <p className="BlockIntro">여러 게시판에 흩어진 공지와 학사 일정, 오늘의 학식을 앱 하나에서 확인해요.</p>
                    </div>
                    <div className="Cards" data-cards="">
                        <ul className="CardTrack">
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <ul className="ACard AFeed">
                                            <li><span className="ACat" style={{ '--cat': '#26539c' }}>학사</span><b>기말시험 안내</b><small>과목별
                                                    시험 일정을 정리했어요.</small></li>
                                            <li><span className="ACat" style={{ '--cat': '#049a5c' }}>취업</span><b>겨울방학 현장실습 모집</b><small>참여
                                                    기업과 신청 방법은 첨부를 확인해요.</small></li>
                                            <li><span className="ACat" style={{ '--cat': '#865e94' }}>기숙사</span><b>보강주 신청 안내</b><small>기간
                                                    안에 포털에서 신청해요.</small></li>
                                        </ul>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>공지를 한곳에.</b> 학사·장학·취업·기숙사부터 도서관까지, 학교 게시판 공지를 요약과 함께 모아 보여 줘요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="AChips isCenter"><span className="AChip">전체</span><span
                                                className="AChip isActive">컴퓨터소프트웨어공학과<svg className="Icon" aria-hidden="true">
                                                    <use href="#i-chevron-down"></use>
                                                </svg></span><span className="AChip">취업</span></div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>우리 학과 공지만.</b> 학과를 고르면 그 학과 게시판의 공지만 따로 모아 볼 수 있어요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard ADday"><small>학사 일정</small><b>D-3</b><span>수강 정정 마감</span></div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>학사 일정을 D-day로.</b> 수강신청, 시험, 성적, 졸업 일정을 달력으로 보고, 가까운 마감은 먼저 알려 줘요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard AMeal">
                                            <p className="AHead"><b>중식</b><small>향설1관</small></p>
                                            <ul>
                                                <li>돈육바베큐소스볶음</li>
                                                <li>감자튀김*케찹</li>
                                                <li>와사비무쌈</li>
                                                <li>다시마무국</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>오늘의 학식.</b> 식당별 아침·점심·저녁 메뉴를 가기 전에 확인해요.</p>
                            </li>
                        </ul>
                        <div className="CardControls"><button type="button" className="Arrow" data-prev="" aria-label="이전"><svg
                                    className="Icon" aria-hidden="true">
                                    <use href="#i-chevron-left"></use>
                                </svg></button><button type="button" className="Arrow" data-next="" aria-label="다음"><svg className="Icon"
                                    aria-hidden="true">
                                    <use href="#i-chevron-right"></use>
                                </svg></button></div>
                    </div>
                </section>

                {/* 학교 생활 */}
                <section className="Block" id="school">
                    <div className="BlockHead Reveal">
                        <h2 className="BlockTitle">PC 앞이 아니어도.<br />포털 업무를 휴대폰으로.</h2>
                        <p className="BlockIntro">Windows PC에서만 열리던 종합정보시스템을 휴대폰으로. 학적·성적 조회부터 외박 신청까지, 포털 업무 대부분을 어디서든 간편하게 해요.</p>
                    </div>
                    <div className="Cards" data-cards="">
                        <ul className="CardTrack">
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard ATimetable">
                                            <span className="ATtHead"><i></i><i>월</i><i>화</i><i>수</i><i>목</i><i>금</i></span>
                                            <span className="ATtBody">
                                                <span className="ATtHours"><i>9</i><i>10</i><i>11</i><i>12</i></span>
                                                <b style={{ '--c': '2', '--r': '1', '--h': '3', '--bg': '#5479b4' }}>자료구조<small>M502</small></b>
                                                <b style={{ '--c': '3', '--r': '3', '--h': '3', '--bg': '#4f8c79' }}>운영체제<small>M501</small></b>
                                                <b style={{ '--c': '4', '--r': '1', '--h': '3', '--bg': '#5479b4' }}>자료구조<small>M502</small></b>
                                                <b style={{ '--c': '5', '--r': '4', '--h': '3', '--bg': '#4f8c79' }}>운영체제<small>M501</small></b>
                                                <b style={{ '--c': '6', '--r': '2', '--h': '4', '--bg': '#b2864c' }}>데이터베이스<small>M520</small></b>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>내 시간표.</b> 실제 수강 시간표를 불러와 주간·목록으로 보고, 다음 수업은 홈에서 먼저 알려 줘요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard AGrad">
                                            <p className="ALabel">졸업 달성률</p>
                                            <div className="AGradTop">
                                                <b className="isBig">72<span>%</span></b>
                                                <p><b>94<span> / 130학점</span></b><small>수강신청 포함 이수 학점</small></p>
                                            </div>
                                            <span className="ABar isTotal" role="img" aria-label="이수완료 82학점, 수강신청 포함 94학점"><i style={{ '--v': '72%' }}></i><i style={{ '--v': '63%' }}></i></span>
                                            <ul className="ALegend">
                                                <li>이수완료 82학점</li>
                                                <li className="isPending">수강신청 포함 94학점</li>
                                            </ul>
                                            <div className="AGradRows">
                                                <div className="AGradRow" style={{ '--tint': '#4aa3e8' }}>
                                                    <p><span>교양</span><b>28<small> / 32학점</small></b></p>
                                                    <span className="ABar"><i style={{ '--v': '88%' }}></i></span>
                                                </div>
                                                <div className="AGradRow" style={{ '--tint': '#5b7fe0' }}>
                                                    <p><span>전공</span><b>66<small> / 93학점</small></b></p>
                                                    <span className="ABar"><i style={{ '--v': '71%' }}></i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>졸업 진도 관리.</b> 졸업까지 몇 학점이 남았는지, 교양과 전공은 얼마나 채웠는지 한눈에 확인해요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard ASleepout">
                                            <p className="AHead"><b>11월</b><small>외박 신청</small></p>
                                            <span className="AWeek"><i>일</i><i>월</i><i>화</i><i>수</i><i>목</i><i>금</i><i>토</i></span>
                                            <span className="AWeek"><b>15</b><b>16</b><b>17</b><b>18</b><b className="isOn">19</b><b
                                                    className="isOn">20</b><b className="isOn">21</b></span>
                                            <span className="AButton isWide">3일 외박 신청</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>외박 신청.</b> 여러 날짜를 한 번에 골라 신청하고, 결과와 내역도 바로 확인해요.</p>
                            </li>
                            <li className="Card">
                                <div className="CardVisual">
                                    <div className="Frag">
                                        <div className="ACard ASlots">
                                            <p className="AHead"><b>SRC 프로그램실</b><small>11월</small></p>
                                            <div className="ARoomGrid">
                                                <span className="ACorner"><small>날짜</small><small>교시</small></span><b className="isToday">17<small>화</small></b><b>18<small>수</small></b><b>19<small>목</small></b><b>20<small>금</small></b>
                                                <em>03</em><i className="isTaken">컴소</i><i className="isTaken">컴소</i><i></i><i className="isTaken">컴소</i>
                                                <em>04</em><i className="isTaken">컴소</i><i className="isOn">선택</i><i className="isTaken">컴소</i><i></i>
                                                <em>05</em><i></i><i className="isTaken">SRC</i><i></i><i className="isTaken">SRC</i>
                                            </div>
                                            <ul className="ARoomLegend"><li>신청 가능</li><li className="isTaken">예약됨</li><li className="isOn">선택됨</li></ul>
                                        </div>
                                    </div>
                                </div>
                                <p className="CardCaption"><b>시설 예약.</b> 기숙사 프로그램실의 빈 교시를 보고 바로 예약하거나 취소해요.</p>
                            </li>
                        </ul>
                        <div className="CardControls"><button type="button" className="Arrow" data-prev="" aria-label="이전"><svg
                                    className="Icon" aria-hidden="true">
                                    <use href="#i-chevron-left"></use>
                                </svg></button><button type="button" className="Arrow" data-next="" aria-label="다음"><svg className="Icon"
                                    aria-hidden="true">
                                    <use href="#i-chevron-right"></use>
                                </svg></button></div>
                    </div>
                </section>

                {/* 그 밖의 다양한 기능 */}
                <section className="More">
                    <h2 className="MoreTitle Reveal">더 살펴보기.</h2>
                    <ul className="MoreGrid">
                        <li className="Reveal"><i style={{ '--tint': 'var(--indigo)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-books"></use>
                                </svg></i>
                            <p><b>도서관 FAQ·Q&amp;A.</b> 대출 연장은 어떻게 하는지, 열람실은 언제까지 여는지. 도서관 공지는 물론 자주 묻는 질문과 질의응답까지 이제 한곳에서 찾아볼 수 있어요. 도서관 홈페이지를 뒤적일 필요 없이, 궁금한 바로 그 순간 손안에서 답을 만나 보세요.</p>
                        </li>
                        <li className="Reveal"><i style={{ '--tint': 'var(--green)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-checkbox"></use>
                                </svg></i>
                            <p><b>점호 마일리지.</b> 기숙사에서 보낸 하루하루가 그대로 기록으로 남아요. 학년도와 학기를 고르면 점호 기록과 환산 마일리지가 한눈에 정리되고, 월별 기록을 펼쳐 날짜별로 꼼꼼히 확인할 수도 있죠. 다음 학기 기숙사 신청을 앞두고 있다면, 내 마일리지를 미리 챙겨 보세요.</p>
                        </li>
                        <li className="Reveal"><i style={{ '--tint': 'var(--blue)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-id-badge-2"></use>
                                </svg></i>
                            <p><b>학적·장학·등록.</b> 이제 학적을 확인하려고 PC 앞에 앉지 않아도 돼요. Windows PC에서만 열리던 종합정보시스템의 학적 정보와 변동 이력, 장학금, 등록 내역을 휴대폰 한 화면에 모아 정리해 보여 줘요. 강의실에서도, 버스 안에서도, 확인이 필요한 그 순간 바로 열어 볼 수 있죠.</p>
                        </li>
                        <li className="Reveal"><i style={{ '--tint': 'var(--orange)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-search"></use>
                                </svg></i>
                            <p><b>공지 검색.</b> 제목이 기억나지 않아도 괜찮아요. 떠오르는 단어 하나만 입력하면 공지 본문 속까지 샅샅이 살펴 원하는 공지를 찾아 줘요. 게시판을 골라 범위를 좁히면, 찾던 소식이 더욱 빠르게 눈앞에 나타나죠.</p>
                        </li>
                        <li className="Reveal"><i style={{ '--tint': 'var(--pink)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-palette"></use>
                                </svg></i>
                            <p><b>시간표 테마.</b> 매일 들여다보는 시간표, 이제 나만의 색으로 물들여 보세요. 과목마다 원하는 색을 입혀 나만의 테마를 만들고, 마음에 드는 테마는 친구와 함께 나눌 수 있어요. 같은 과목은 요일이 달라도 같은 색으로 이어져, 일주일이 한층 선명하게 읽히죠.</p>
                        </li>
                        <li className="Reveal"><i style={{ '--tint': 'var(--gray)' }}><svg className="Icon" aria-hidden="true">
                                    <use href="#i-moon"></use>
                                </svg></i>
                            <p><b>다크 모드.</b> 낮에는 산뜻하게, 밤에는 차분하게. 기기 설정에 맞춰 밝은 화면과 어두운 화면이 자연스럽게 바뀌어요. 늦은 밤 침대에서 내일 시간표를 확인할 때도, 눈부심 없이 편안하게 볼 수 있죠.</p>
                        </li>
                    </ul>
                </section>

                {/* 출시 예정 */}
                <section className="Download" id="download">
                    <div className="DownloadPanel Reveal">
                        <span className="AppTile isSmall"><img src="/resources/images/app-icon.png" alt="" width="96"
                                height="96" /></span>
                        <h2 className="DownloadTitle">출시되면<br />가장 먼저 알려 드릴게요.</h2>
                        <p className="DownloadNote">이메일과 사용하는 기기만 알려 주세요.<br />출시 알림을 보내드릴게요.</p>
                        <a className="Button isPrimary isPill" href="https://naver.me/Fc6l1Zgi" data-preregister="" target="_blank">사전 예약하기</a>
                        <p className="Platforms"><span><svg className="Icon" aria-hidden="true">
                                    <use href="#i-logo-apple"></use>
                                </svg>iOS</span><span className="PlatformDot" aria-hidden="true">·</span><span><svg className="Icon" aria-hidden="true">
                                    <use href="#i-logo-android"></use>
                                </svg>Android</span></p>
                    </div>
                </section>
            </main>
            <JsonLd data={structuredData} />
            <Footer />
            <Script src="/resources/scripts/index.js" />
        </>
    );
}
