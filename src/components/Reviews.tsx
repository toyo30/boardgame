import './Reviews.css';

interface Review {
  id: number;
  name: string;
  department: string;
  rating: number;
  text: string;
  avatar: string;
  highlight?: boolean;
}

const reviews: Review[] = [
  {
    id: 1,
    name: '김민수',
    department: '컴퓨터공학과',
    rating: 5,
    text: '처음 왔을 때 긴장했는데, 다들 너무 친절하게 알려주셔서 금방 적응했어요. 이제는 매주 토요일이 기다려집니다!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=minsu',
    highlight: true,
  },
  {
    id: 2,
    name: '이서연',
    department: '경영학과',
    rating: 5,
    text: '보드게임을 통해 새로운 친구들도 사귀고, 스트레스도 풀 수 있어서 일석이조예요. 강력 추천합니다!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=seoyeon',
  },
  {
    id: 3,
    name: '박지훈',
    department: '전자공학과',
    rating: 5,
    text: '다양한 종류의 보드게임을 체험할 수 있어서 좋아요. 특히 전략 게임 토너먼트가 진짜 재밌었습니다.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jihun',
  },
  {
    id: 4,
    name: '최유진',
    department: '디자인학과',
    rating: 5,
    text: '분위기가 정말 좋아요! 게임 외에도 대화도 많이 나누고, 진짜 커뮤니티 같은 느낌이에요.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yujin',
    highlight: true,
  },
  {
    id: 5,
    name: '정현우',
    department: '수학과',
    rating: 4,
    text: '매달 새로운 게임을 소개해줘서 질리지 않아요. 덕분에 보드게임 취미가 생겼습니다.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hyunwoo',
  },
  {
    id: 6,
    name: '한소희',
    department: '영문학과',
    rating: 5,
    text: '혼자 가도 전혀 어색하지 않아요. 자연스럽게 팀이 만들어지고 게임을 즐길 수 있어요!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sohee',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`star ${star <= rating ? 'star-filled' : 'star-empty'}`}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={star <= rating ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="reviews-header">
        <span className="reviews-tag">TESTIMONIALS</span>
        <h2 className="reviews-title">참가자 후기</h2>
        <p className="reviews-subtitle">
          실제 참가자들의 생생한 후기를 확인하세요
        </p>
      </div>

      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <div
            key={review.id}
            className={`review-card ${review.highlight ? 'review-card-highlight' : ''}`}
            style={{ '--delay': `${index * 0.1}s` } as React.CSSProperties}
          >
            <div className="review-card-header">
              <div className="review-avatar">
                <img src={review.avatar} alt={review.name} />
              </div>
              <div className="review-info">
                <h4 className="review-name">{review.name}</h4>
                <span className="review-department">{review.department}</span>
              </div>
              <StarRating rating={review.rating} />
            </div>
            <p className="review-text">{review.text}</p>
            <div className="review-quote">"</div>
          </div>
        ))}
      </div>

      <div className="reviews-stats">
        <div className="reviews-stat">
          <span className="reviews-stat-value">4.9</span>
          <div className="reviews-stat-label">
            <StarRating rating={5} />
            <span>평균 평점</span>
          </div>
        </div>
        <div className="reviews-stat">
          <span className="reviews-stat-value">200+</span>
          <span className="reviews-stat-label">행복한 참가자</span>
        </div>
        <div className="reviews-stat">
          <span className="reviews-stat-value">98%</span>
          <span className="reviews-stat-label">재참여율</span>
        </div>
      </div>
    </section>
  );
}
