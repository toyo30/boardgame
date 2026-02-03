import './Chapter1.css';

const galleryImages = [
  { id: 1, url: 'https://picsum.photos/seed/boardgame1/600/400', alt: '보드게임 모임 장면' },
  { id: 2, url: 'https://picsum.photos/seed/boardgame2/400/600', alt: '전략 보드게임' },
  { id: 3, url: 'https://picsum.photos/seed/boardgame3/600/400', alt: '참가자들의 열정' },
  { id: 4, url: 'https://picsum.photos/seed/boardgame4/500/500', alt: '게임 진행 중' },
  { id: 5, url: 'https://picsum.photos/seed/boardgame5/600/400', alt: '승리의 순간' },
  { id: 6, url: 'https://picsum.photos/seed/boardgame6/400/500', alt: '다양한 보드게임' },
];

export default function Chapter1() {
  return (
    <section className="chapter1" id="chapter1">
      <div className="chapter1-header">
        <span className="chapter1-number">01</span>
        <h2 className="chapter1-title">Chapter 1</h2>
        <p className="chapter1-subtitle">매 순간이 새로운 이야기</p>
      </div>

      <div className="chapter1-intro">
        <p className="chapter1-description">
          단순한 게임을 넘어, <strong>전략과 소통</strong>이 만나는 공간.<br />
          낯선 사람과도 금세 친구가 되는 마법 같은 시간을 경험하세요.
        </p>
      </div>

      <div className="chapter1-gallery">
        <div className="chapter1-gallery-grid">
          {galleryImages.map((image, index) => (
            <div 
              key={image.id} 
              className={`chapter1-gallery-item chapter1-gallery-item-${index + 1}`}
              style={{ '--delay': `${index * 0.1}s` } as React.CSSProperties}
            >
              <img src={image.url} alt={image.alt} loading="lazy" />
              <div className="chapter1-gallery-overlay">
                <span className="chapter1-gallery-number">{String(index + 1).padStart(2, '0')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="chapter1-features">
        <div className="chapter1-feature">
          <div className="chapter1-feature-icon">🎲</div>
          <h3>50+ 보드게임</h3>
          <p>파티 게임부터 전략 게임까지<br />다양한 장르를 보유하고 있어요</p>
        </div>
        <div className="chapter1-feature">
          <div className="chapter1-feature-icon">🤝</div>
          <h3>친절한 안내</h3>
          <p>처음이어도 괜찮아요<br />규칙 설명부터 친절하게 도와드려요</p>
        </div>
        <div className="chapter1-feature">
          <div className="chapter1-feature-icon">⭐</div>
          <h3>특별한 경험</h3>
          <p>토너먼트, 신작 체험 등<br />매달 특별 이벤트를 진행해요</p>
        </div>
      </div>
    </section>
  );
}
