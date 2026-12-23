/* 서평단 모집 목록 — tools/update_reviews.py 가 매일 새로 씁니다.
 *
 * 직접 추가하려면 아래 형식으로 한 줄을 넣고 source 를 "예스24" 말고 다른 이름으로 적으세요.
 * 그러면 자동 수집이 지우지 않고, 마감일이 지나면 사라집니다.
 *
 *  title 책 제목 / author 지은이 / publisher 출판사 / people 모집 인원(명, 모르면 0)
 *  start·end 신청 기간 (YYYY-MM-DD) / announce 발표일 / exam 수험서·문제집이면 true
 *  url 신청하는 글 / source 모집하는 곳
 */
window.REVIEWS_UPDATED = "2026-12-23";
window.REVIEWS = [
  {"title": "2027 원큐패스 조경기능사 실기", "author": "현병희, 이찬호", "publisher": "다락원", "people": 10, "announce": "2026-12-31", "start": "2026-12-21", "end": "2026-12-25", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22632185", "source": "예스24"},
  {"title": "도서관이 준 선물", "author": "케이트 앨버스 글/김영옥 역", "publisher": "불광출판사", "people": 10, "announce": "2026-12-31", "start": "2026-12-21", "end": "2026-12-25", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22632247", "source": "예스24"},
  {"title": "디스 이즈 나고야", "author": "정선주, 호밀씨, 김민정", "publisher": "테라(TERRA)", "people": 10, "announce": "2026-12-31", "start": "2026-12-21", "end": "2026-12-25", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22632200", "source": "예스24"},
  {"title": "신중년 생애전환 스토리북", "author": "조기훈, 염인숙", "publisher": "보민출판사", "people": 10, "announce": "2026-12-31", "start": "2026-12-21", "end": "2026-12-25", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22632209", "source": "예스24"},
  {"title": "신중년 생애전환 플레이북", "author": "염인숙", "publisher": "보민출판사", "people": 10, "announce": "2026-12-31", "start": "2026-12-21", "end": "2026-12-25", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22632213", "source": "예스24"},
  {"title": "융합&통합 초등국어 수능독해 1단계", "author": "꿈틀국어연구소", "publisher": "꿈을담는틀", "people": 5, "announce": "2026-12-31", "start": "2026-12-21", "end": "2026-12-25", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22632250", "source": "예스24"},
  {"title": "융합&통합 초등국어 수능독해 2단계", "author": "꿈틀국어연구소", "publisher": "꿈을담는틀", "people": 5, "announce": "2026-12-31", "start": "2026-12-21", "end": "2026-12-25", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22632253", "source": "예스24"},
  {"title": "융합&통합 초등국어 수능독해 3단계", "author": "꿈틀국어연구소", "publisher": "꿈을담는틀", "people": 5, "announce": "2026-12-31", "start": "2026-12-21", "end": "2026-12-25", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22632256", "source": "예스24"},
  {"title": "NF 성장 보고서", "author": "주강", "publisher": "고유성장연구소", "people": 20, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634942", "source": "예스24"},
  {"title": "가방 속 책 한 권이면", "author": "버지니아 리드 에스코발 글/루시아 스포르자 그림/김정하 역", "publisher": "도토리숲", "people": 10, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634924", "source": "예스24"},
  {"title": "격동의 한반도 1990~1992", "author": "이마니시 미쓰오 저/이영조 역", "publisher": "니어북스", "people": 10, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634934", "source": "예스24"},
  {"title": "동물 사랑이 전해지는 수인 그리기 입문", "author": "사이드런치 저/김정규 역", "publisher": "길찾기", "people": 5, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634937", "source": "예스24"},
  {"title": "명화와 함께 100일 영어 필사 : 꽃을든소녀 편", "author": "Just Space 편", "publisher": "더블엔", "people": 10, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634929", "source": "예스24"},
  {"title": "숲속 야시장", "author": "강경진 글그림", "publisher": "한솔수북", "people": 10, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634919", "source": "예스24"},
  {"title": "융합&통합 초등국어 수능독해 4단계", "author": "꿈틀국어연구소", "publisher": "꿈을담는틀", "people": 5, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634895", "source": "예스24"},
  {"title": "융합&통합 초등국어 수능독해 5단계", "author": "꿈틀국어연구소", "publisher": "꿈을담는틀", "people": 5, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634912", "source": "예스24"},
  {"title": "융합&통합 초등국어 수능독해 6단계", "author": "꿈틀국어연구소", "publisher": "꿈을담는틀", "people": 5, "announce": "2026-12-31", "start": "2026-12-22", "end": "2026-12-26", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22634915", "source": "예스24"},
  {"title": "세상은 생각보다 수학적이야", "author": "서지원", "publisher": "봄마중", "people": 10, "announce": "2026-12-31", "start": "2026-12-23", "end": "2026-12-27", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22637476", "source": "예스24"},
  {"title": "수학을 쓰다 : 공통수학1", "author": "정은주", "publisher": "쥬쓰", "people": 5, "announce": "2026-12-31", "start": "2026-12-23", "end": "2026-12-27", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22637469", "source": "예스24"},
  {"title": "수학을 쓰다 : 공통수학2", "author": "정은주", "publisher": "쥬쓰", "people": 5, "announce": "2026-12-31", "start": "2026-12-23", "end": "2026-12-27", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22637470", "source": "예스24"},
  {"title": "수학을 쓰다 : 대수", "author": "정은주", "publisher": "쥬쓰", "people": 5, "announce": "2026-12-31", "start": "2026-12-23", "end": "2026-12-27", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22637471", "source": "예스24"},
  {"title": "수학을 쓰다 : 미적분1", "author": "정은주", "publisher": "쥬쓰", "people": 5, "announce": "2026-12-31", "start": "2026-12-23", "end": "2026-12-27", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22637472", "source": "예스24"},
  {"title": "수학을 쓰다 : 확률과 통계", "author": "정은주", "publisher": "쥬쓰", "people": 5, "announce": "2026-12-31", "start": "2026-12-23", "end": "2026-12-27", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22637475", "source": "예스24"},
  {"title": "우리 안에는 여러 세계가 산다", "author": "석경원", "publisher": "봄마중", "people": 10, "announce": "2026-12-31", "start": "2026-12-23", "end": "2026-12-27", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22637479", "source": "예스24"},
  {"title": "탈탈탈", "author": "", "publisher": "", "people": 20, "announce": "2026-12-31", "start": "2026-12-23", "end": "2026-12-27", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22637483", "source": "예스24"}
];
