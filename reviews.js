/* 서평단 모집 목록 — tools/update_reviews.py 가 매일 새로 씁니다.
 *
 * 직접 추가하려면 아래 형식으로 한 줄을 넣고 source 를 "예스24" 말고 다른 이름으로 적으세요.
 * 그러면 자동 수집이 지우지 않고, 마감일이 지나면 사라집니다.
 *
 *  title 책 제목 / author 지은이 / publisher 출판사 / people 모집 인원(명, 모르면 0)
 *  start·end 신청 기간 (YYYY-MM-DD) / announce 발표일 / exam 수험서·문제집이면 true
 *  url 신청하는 글 / source 모집하는 곳
 */
window.REVIEWS_UPDATED = "2026-12-17";
window.REVIEWS = [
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
  {"title": "퍼스트무버의 오답노트", "author": "백승엽", "publisher": "낫노코북스", "people": 20, "announce": "2026-12-24", "start": "2026-12-15", "end": "2026-12-19", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22616882", "source": "예스24"},
  {"title": "AI는 어디서 돈을 버는가", "author": "이소연", "publisher": "성장출판", "people": 20, "announce": "2026-12-24", "start": "2026-12-16", "end": "2026-12-20", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22619504", "source": "예스24"},
  {"title": "내 손 안에 스도쿠 1", "author": "브레인 로직", "publisher": "수피아", "people": 10, "announce": "2026-12-24", "start": "2026-12-16", "end": "2026-12-20", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22619506", "source": "예스24"},
  {"title": "드로잉", "author": "최미건", "publisher": "나루서가", "people": 15, "announce": "2026-12-24", "start": "2026-12-16", "end": "2026-12-20", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22619505", "source": "예스24"},
  {"title": "마감설계자", "author": "윤상혁, 임홍택", "publisher": "십일프로(11%)", "people": 30, "announce": "2026-12-24", "start": "2026-12-16", "end": "2026-12-20", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22619518", "source": "예스24"},
  {"title": "물려받은 것 없는 너에게", "author": "박종경", "publisher": "토네이도", "people": 5, "announce": "2026-12-24", "start": "2026-12-16", "end": "2026-12-20", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22619524", "source": "예스24"},
  {"title": "버핏은 떠났고 원칙은 남았다", "author": "파남", "publisher": "성장출판", "people": 20, "announce": "2026-12-24", "start": "2026-12-16", "end": "2026-12-20", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22619501", "source": "예스24"},
  {"title": "부의 급행차선", "author": "임홍택 저/양경수 그림", "publisher": "십일프로(11%)", "people": 20, "announce": "2026-12-24", "start": "2026-12-16", "end": "2026-12-20", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22619516", "source": "예스24"},
  {"title": "주식 차트 최강 예측 투자", "author": "아이바 시로 저/이정미 역", "publisher": "지상사", "people": 10, "announce": "2026-12-24", "start": "2026-12-16", "end": "2026-12-20", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22619522", "source": "예스24"},
  {"title": "2027 원큐패스 요양보호사 실전모의고사 15회", "author": "박지원", "publisher": "다락원", "people": 10, "announce": "2026-12-24", "start": "2026-12-17", "end": "2026-12-21", "exam": true, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22622076", "source": "예스24"},
  {"title": "AI 체임버", "author": "김성규", "publisher": "책이라는신화", "people": 20, "announce": "2026-12-24", "start": "2026-12-17", "end": "2026-12-21", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22622070", "source": "예스24"},
  {"title": "로빈슨 크루소", "author": "대니얼 디포 원저", "publisher": "퍼플온", "people": 20, "announce": "2026-12-24", "start": "2026-12-17", "end": "2026-12-21", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22622075", "source": "예스24"},
  {"title": "민초 남매의 킁킁 냄새 과학", "author": "정윤선 글/우지현 그림", "publisher": "사과잼롱롱", "people": 20, "announce": "2026-12-24", "start": "2026-12-17", "end": "2026-12-21", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22622079", "source": "예스24"},
  {"title": "부의 3단계", "author": "김병권", "publisher": "진서원", "people": 5, "announce": "2026-12-24", "start": "2026-12-17", "end": "2026-12-21", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22622073", "source": "예스24"},
  {"title": "쥬얼스타 캐치! 티니핑 마음이 설레는 동화 1 : 개막! 이모션 페스티벌", "author": "SAMG 원저/아이휴먼 편집부 편", "publisher": "아이휴먼", "people": 20, "announce": "2026-12-24", "start": "2026-12-17", "end": "2026-12-21", "exam": false, "url": "https://sarak.yes24.com/blog/reviewers/post-view/22622081", "source": "예스24"}
];
