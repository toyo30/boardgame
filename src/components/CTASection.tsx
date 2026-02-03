import './CTASection.css';

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/1I-y9JAHk8Mhvu28lj5TIUw4QekpR8P2l2SxoycubmA0/viewform?edit_requested=true';

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-bg">
        <div className="cta-gradient" />
        <div className="cta-pattern" />
      </div>

      <div className="cta-content">
        <div className="cta-badge">🔥 선착순 모집 중</div>
        
        <h2 className="cta-title">
          <span>다음 모임,</span>
          <span className="cta-highlight">당신을 기다려요</span>
        </h2>

        <p className="cta-description">
          매주 토요일 오후 2시, 새로운 모험이 시작됩니다.<br />
          지금 신청하고 특별한 보드게임 경험을 만나보세요.
        </p>

        <div className="cta-urgency">
          <div className="cta-urgency-item">
            <span className="cta-urgency-number">15</span>
            <span className="cta-urgency-label">남은 자리</span>
          </div>
          <div className="cta-urgency-divider" />
          <div className="cta-urgency-item">
            <span className="cta-urgency-number">3일</span>
            <span className="cta-urgency-label">마감까지</span>
          </div>
        </div>

        <a 
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button"
        >
          <span>지금 참가하기</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>

        <p className="cta-note">
          ✨ 첫 참가자에게는 특별 굿즈 증정
        </p>
      </div>

      <div className="cta-decorations">
        <div className="cta-dice cta-dice-1">🎲</div>
        <div className="cta-dice cta-dice-2">🎯</div>
        <div className="cta-dice cta-dice-3">🃏</div>
      </div>
    </section>
  );
}
