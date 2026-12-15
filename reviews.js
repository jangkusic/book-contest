/* 서평단 모집 목록 — tools/update_reviews.py 가 매일 새로 씁니다.
 *
 * 직접 추가하려면 아래 형식으로 한 줄을 넣고 source 를 "예스24" 말고 다른 이름으로 적으세요.
 * 그러면 자동 수집이 지우지 않고, 마감일이 지나면 사라집니다.
 *
 *  title 책 제목 / author 지은이 / publisher 출판사 / people 모집 인원(명, 모르면 0)
 *  start·end 신청 기간 (YYYY-MM-DD) / announce 발표일 / exam 수험서·문제집이면 true
 *  url 신청하는 글 / source 모집하는 곳
 */
window.REVIEWS_UPDATED = "2026-12-15";
window.REVIEWS = [
  {"title": "2027 박문각 공무원 진가영 영어 독해 끝판왕 500제", "author": "진가영", "publisher": "박문각", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606743", "source": "예스24"},
  {"title": "2027 박문각 공인중개사 김백중 필수서 1차 부동산학개론", "author": "김백중", "publisher": "박문각", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606750", "source": "예스24"},
  {"title": "2027 박문각 공인중개사 김희상 필수서 2차 부동산공법", "author": "김희상", "publisher": "박문각", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606761", "source": "예스24"},
  {"title": "2027 박문각 공인중개사 박윤모 필수서 2차 부동산공시법령", "author": "박윤모", "publisher": "박문각", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606764", "source": "예스24"},
  {"title": "2027 박문각 공인중개사 이영섭 필수서 1차 부동산학개론", "author": "이영섭", "publisher": "박문각", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606746", "source": "예스24"},
  {"title": "2027 박문각 공인중개사 정지웅 필수서 2차 공인중개사법·중개실무", "author": "정지웅", "publisher": "박문각", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606747", "source": "예스24"},
  {"title": "2027 박문각 떡제조기능사 필기+실기 8개년 기출문제집", "author": "안지현", "publisher": "박문각", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606741", "source": "예스24"},
  {"title": "2027 박문각 주택관리사 기본서 2차 주택관리관계법규", "author": "이경철, 박문각 주택관리연구소", "publisher": "박문각", "people": 10, "announce": "2026-12-19", "start": "2026-12-10", "end": "2026-12-15", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22604123", "source": "예스24"},
  {"title": "그림책 옆에서의 말들", "author": "장영아", "publisher": "미문사", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606785", "source": "예스24"},
  {"title": "근거로 답하는 안방주치의 모두백과 : 척추관절편", "author": "김정관, 조우인", "publisher": "물결서재", "people": 30, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606768", "source": "예스24"},
  {"title": "라파누이에서 만나자", "author": "씬디", "publisher": "보민출판사", "people": 20, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606789", "source": "예스24"},
  {"title": "어떻게 늙어갈 것인가", "author": "황보연", "publisher": "돌베개", "people": 10, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606773", "source": "예스24"},
  {"title": "주식이 나에게 남긴 청구서", "author": "김사공", "publisher": "진정성", "people": 20, "announce": "2026-12-17", "start": "2026-12-11", "end": "2026-12-15", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22606796", "source": "예스24"},
  {"title": "2027 AI 비즈니스 활용능력 AIBT 초단기완성 1급(+전 과목 무료동영상)", "author": "김승진, 손정수", "publisher": "예문에듀", "people": 5, "announce": "2026-12-24", "start": "2026-12-14", "end": "2026-12-18", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22614425", "source": "예스24"},
  {"title": "2027 AI 비즈니스 활용능력 AIBT 초단기완성 2급(+전 과목 무료동영상)", "author": "김승진, 손정수", "publisher": "예문에듀", "people": 5, "announce": "2026-12-24", "start": "2026-12-14", "end": "2026-12-18", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22614427", "source": "예스24"},
  {"title": "2027 AI 프롬프트 활용능력 AI-POT 초단기완성 2급(+전 과목 무료동영상)", "author": "김승진", "publisher": "예문에듀", "people": 5, "announce": "2026-12-24", "start": "2026-12-14", "end": "2026-12-18", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22614420", "source": "예스24"},
  {"title": "2027~2028 신용분석사 1부+전 과목 무료동영상", "author": "이대열", "publisher": "예문에듀", "people": 5, "announce": "2026-12-24", "start": "2026-12-14", "end": "2026-12-18", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22614432", "source": "예스24"},
  {"title": "2027~2028 신용분석사 2부+전 과목 무료동영상", "author": "이대열", "publisher": "예문에듀", "people": 5, "announce": "2026-12-24", "start": "2026-12-14", "end": "2026-12-18", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22614433", "source": "예스24"},
  {"title": "만천 도사의 귀신 카페 삼도방", "author": "이혜정 글/쏘우주 그림", "publisher": "한솔수북", "people": 10, "announce": "2026-12-24", "start": "2026-12-14", "end": "2026-12-18", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22614436", "source": "예스24"},
  {"title": "일순위 기본응용 5-1 (2027년)", "author": "이젠수학연구소", "publisher": "이젠교육", "people": 5, "announce": "2026-12-24", "start": "2026-12-14", "end": "2026-12-18", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22614416", "source": "예스24"},
  {"title": "2027 go來 공조냉동기계기사 필기+전 과목 무료동영상", "author": "양경엽", "publisher": "예문사", "people": 5, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616871", "source": "예스24"},
  {"title": "2027 최신판 짧,굵 한국실용글쓰기 7일끝장", "author": "한국실용글쓰기 합격콘텐츠연구소", "publisher": "김영북스", "people": 10, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616888", "source": "예스24"},
  {"title": "37초", "author": "황민, 클로드", "publisher": "리아북스", "people": 5, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616855", "source": "예스24"},
  {"title": "굿바이 마이 유방", "author": "노가흘", "publisher": "고몽조몽", "people": 30, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616863", "source": "예스24"},
  {"title": "정말 좋겠네", "author": "이루리 글/모지애 그림", "publisher": "이루리북스", "people": 20, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616886", "source": "예스24"},
  {"title": "젠스파크가 다 해줌", "author": "이승원", "publisher": "한빛미디어", "people": 5, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616869", "source": "예스24"},
  {"title": "클로드로 일하는 법", "author": "오정민", "publisher": "이지스퍼블리싱", "people": 10, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616860", "source": "예스24"},
  {"title": "퍼스트무버의 오답노트", "author": "백승엽", "publisher": "낫노코북스", "people": 20, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616882", "source": "예스24"}
];
