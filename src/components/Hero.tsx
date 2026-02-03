import './Hero.css';

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/1I-y9JAHk8Mhvu28lj5TIUw4QekpR8P2l2SxoycubmA0/viewform?edit_requested=true';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-image-wrapper">
          <img 
            src="/hero.jpg" 
            alt="타과친구사귀기" 
            className="hero-image"
          />
        </div>
        
        <div className="hero-content">
          <div className="hero-cta-group">
            <a 
              href={GOOGLE_FORM_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hero-cta-primary"
            >
              <span>참가하기</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">50+</span>
              <span className="hero-stat-label">보유 보드게임</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-number">매주</span>
              <span className="hero-stat-label">정기 모임</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-number">200+</span>
              <span className="hero-stat-label">참가자</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <div className="hero-scroll-line" />
        <span>SCROLL</span>
      </div>
    </section>
  );
}
