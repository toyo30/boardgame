import './Footer.css';

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/1I-y9JAHk8Mhvu28lj5TIUw4QekpR8P2l2SxoycubmA0/viewform?edit_requested=true';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <h3 className="footer-logo">🎲 보드게임 모임</h3>
            <p className="footer-tagline">
              매주 새로운 전략, 새로운 친구
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-link-group">
              <h4>바로가기</h4>
              <a href="#chapter1">소개</a>
              <a href="#reviews">후기</a>
              <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">참가 신청</a>
            </div>

            <div className="footer-link-group">
              <h4>문의</h4>
              <a href="mailto:boardgame@example.com">boardgame@example.com</a>
              <a href="tel:+82-10-1234-5678">010-1234-5678</a>
            </div>

            <div className="footer-link-group">
              <h4>SNS</h4>
              <div className="footer-social">
                <a href="#" aria-label="Instagram" className="footer-social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1" fill="currentColor" />
                  </svg>
                </a>
                <a href="#" aria-label="Twitter" className="footer-social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                </a>
                <a href="#" aria-label="Discord" className="footer-social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" fill="currentColor" />
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} 보드게임 모임. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#">개인정보처리방침</a>
            <span>·</span>
            <a href="#">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
