import { useState, useEffect } from 'react';

const CookieBanner = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('salespilot_cookie_consent');
        if (!consent) {
            // Delay showing the banner for a smoother entry
            const timer = setTimeout(() => setIsVisible(true), 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('salespilot_cookie_consent', 'accepted');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('salespilot_cookie_consent', 'declined');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="cookie-banner">
            <div className="container cookie-banner__inner">
                <div className="cookie-banner__content">
                    <div className="cookie-banner__icon">🍪</div>
                    <div className="cookie-banner__text">
                        <p>我們使用 Cookie 來提升您的瀏覽體驗、提供個人化內容並分析我們的流量。點擊「接受」即表示您同意我們使用 Cookie。</p>
                    </div>
                </div>
                <div className="cookie-banner__actions">
                    <button className="btn btn--sm btn--outline" onClick={handleDecline}>
                        拒絕
                    </button>
                    <button className="btn btn--sm btn--primary" onClick={handleAccept}>
                        接受全部
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CookieBanner;
