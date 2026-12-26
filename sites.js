const BASE = 'https://dlrka0131-cyber.github.io/';
// 맨 위 탭 — part 값이 GROUPS 의 part 와 짝
const PARTS = [
  { id: 'chang', name: '창체', k: '#cdbfe8' },
  { id: 'low', name: '방과후 저학년', k: '#f5d87b' },
  { id: 'high', name: '방과후 고학년', k: '#b5dcc6' },
  { id: 'event', name: '이벤트', k: '#f4b3b3' },
  { id: 'teacher', name: '선생님', k: '#b7d5f0', apart: true },
];
// 같은 사이트를 저학년·고학년 둘 다 넣어도 됨 (찾기에서는 하나만 보임)
const S = {
  playground: { title: '코딩 놀이터', repo: 'coding-playground-V2', tag: '연습', desc: '마우스·키보드, 좌표·엔트리 블록·코드 바꾸기 연습 모음', icon: 'play' },
  crayon: { title: '크레용 스케치북', repo: 'crayon-sketchbook', tag: '그림판 연습', desc: '연필·지우개·도형·채우기·글자 도구를 미션 11개로 익히고 자유롭게 그리기 (1~2학년)', icon: 'crayon' },
  macaron: { title: '마카롱 타자연습', repo: 'macaron-typing-V2', tag: '연습', desc: '한글·영어 자리 익히기와 긴 글 타자', icon: 'keyboard' },
  koko: { title: '코코의 코드 탐험', repo: 'koko-code', tag: '3D 게임', desc: '네모 상자 코코와 블록 기차로 사계절 섬 50단계를 여행하는 코딩 게임 (1~2학년)', icon: 'robot' },
  dotori: { title: '도토리 코딩', repo: 'block-class', tag: '수업', desc: '블록을 끼워 맞추며 엔트리 코딩 배우기 (2학년)', icon: 'acorn' },
  craft: { title: '블록크래프트', repo: 'blockcraft', tag: '게임', desc: '3D 블록 세상을 짓고 탐험하는 게임', icon: 'cube' },
  joseon: { title: '블록크래프트 조선 탐험대', repo: 'blockcraft/joseon', tag: '퀘스트 게임', desc: '요괴가 사는 조선 땅 천년누리에서 6장 퀘스트를 풀고 이무기를 용으로 (약 40분)', icon: 'giwa' },
  craftCoding: { title: '블록크래프트 기초코딩', repo: 'blockcraft/coding', tag: '저학년 연습', desc: '걷기·점프·만들기를 블록 코딩으로 해 보기', icon: 'puzzle' },
  craftCmd: { title: '블록크래프트 명령어 연습', repo: 'blockcraft/command', tag: '고학년 연습', desc: '치트 명령어와 xyz 좌표를 문제로 익히기', icon: 'terminal' },
  quiz: { title: '코딩 넌센스 퀴즈', repo: 'lastclass-quiz', tag: '종강 이벤트', desc: '모두 함께 푸는 실시간 퀴즈 — 30초 문제, 점수로 코딩 마스터·고수·탐험가·새싹 등급', icon: 'quiz' },
  words: { title: '코딩 낱말 예습', repo: 'lastclass-quiz', url: BASE + 'lastclass-quiz/study.html', tag: '예습', desc: '버그·디버깅·웹·클라우드 같은 낱말을 그림으로 미리 배우기 (저학년·고학년)', icon: 'book' },
};
const GROUPS = [
  // 창체
  { part: 'chang', k: '#cdbfe8', name: 'AI 수업', note: '5~6학년', sites: [
    { title: '신나는 AI 코딩 캠프', repo: 'AI_Class', tag: '5학년 수업', desc: '8차시 AI 캠프 — 클린봇·모럴 머신·미래 직업 번역기 등 차시별 활동', icon: 'spark' },
    { title: 'AI 디지털 리터러시', repo: 'AI_literacy', tag: '6학년 수업', desc: 'AI·디지털 세상을 바르게 쓰는 법 수업', icon: 'book' },
  ]},
  // 방과후 저학년 — 3월 순서: 마우스·키보드 → 그림판(크레용 스케치북) → 타자 → 코코 → (스크래치주니어) → 도토리
  { part: 'low', k: '#f5d87b', name: '블록 코딩·타자', note: '순서대로', sites: [S.playground, S.crayon, S.macaron, S.koko, S.dotori] },
  { part: 'low', k: '#f6bf98', name: '블록크래프트', note: '3D 블록 게임', sites: [S.craft, S.joseon, S.craftCoding] },
  // 방과후 고학년
  { part: 'high', k: '#b5dcc6', name: '파이썬 거북이', note: '', sites: [
    { title: '거북이 코딩 놀이터 (공개판)', repo: 'turtle-playground', tag: '연습', desc: '차시별 미션을 풀며 거북이 코딩 연습', icon: 'turtle' },
  ]},
  { part: 'high', k: '#f6bf98', name: '블록크래프트', note: '3D 블록 게임', sites: [S.craft, S.joseon, S.craftCmd] },
  { part: 'high', k: '#b9d3ee', name: '게임 만들기', note: '', sites: [
    { title: '게임 공작소', repo: 'game-workshop', tag: '게임 기획', desc: '게임 기획서를 써서 선생님 도장을 받으면 진짜 게임으로 만들어지고, 해 보고 고쳐서 새 버전 내기', icon: 'pencil' },
  ]},
  { part: 'high', k: '#f5d87b', name: '타자', note: '', sites: [S.macaron] },
  // 이벤트
  { part: 'event', k: '#f4b3b3', name: '종강 이벤트', note: '2026 겨울', sites: [
    S.quiz, S.words,
    { title: '퀴즈 참여 방법 안내', repo: 'lastclass-quiz', url: BASE + 'lastclass-quiz/how.html', tag: 'TV 안내', desc: '접속·이름 쓰기·정답 내기·점수 규칙을 TV로 보여 주는 슬라이드', icon: 'play' },
  ]},
  { part: 'event', k: '#b8dcb0', name: '크리스마스 이벤트', note: '2026 겨울', sites: [
    { title: '크리스마스 카드 만들기', repo: 'christmas-card', url: BASE + 'christmas-card/', tag: '학생용', desc: '학교와 학년을 고르고, 내 얼굴과 편지로 팝업 카드를 코딩하기', icon: 'gift' },
    { title: '크리스마스 카드 모아보기', repo: 'christmas-card', url: BASE + 'christmas-card/teacher.html', tag: '선생님용', desc: '학교별로 학생 카드를 모아 보고, 학부모님께 보낼 문자와 주소를 복사하기', icon: 'grid' },
  ]},
  // 선생님 — 관리 도구만
  { part: 'teacher', k: '#b7d5f0', name: '관리', note: '', sites: [
    { title: '코딩 교실 통합 관리', repo: 'coding-class-manager', tag: '선생님용', desc: '반·학생·수업을 한곳에서 관리', icon: 'grid' },
    { title: '게임 공작소 검토실', repo: 'game-workshop', url: BASE + 'game-workshop/teacher.html', tag: '선생님용', desc: '학생 기획서와 수정 요청을 항목별로 검토하고, 만든 게임을 등록하기', icon: 'pencil' },
    { title: '2027 창체 코딩 스케줄러', repo: 'coding-schedule', tag: '선생님용', desc: '창체 코딩 수업 일정 짜기', icon: 'calendar' },
  ]},
];

const ICONS = {
  crayon: '<path d="M14.5 4.5l5 5L9 20H4v-5z"/><path d="M12 7l5 5"/><path d="M4 15l5 5"/>',
  acorn: '<path d="M6 10h12"/><path d="M7 10c0 6 3 10 5 10s5-4 5-10"/><path d="M6 10c0-3 3-5 6-5s6 2 6 5"/><path d="M12 5V3"/>',
  giwa: '<path d="M2 9c3 1 5-2 10-5 5 3 7 6 10 5"/><path d="M5 9v11M19 9v11M3 20h18M9 20v-6h6v6"/>',
  cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
  keyboard: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',
  turtle: '<ellipse cx="12" cy="13" rx="6" ry="4.5"/><circle cx="19.5" cy="12" r="1.8"/><path d="M8 17l-1 2M16 17l1 2M8 9l-1-2M16 9l1-2M6 13H4"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  scale: '<path d="M12 4v16M6 20h12M5 8h14"/><path d="M5 8l-2 6h4zM19 8l-2 6h4z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
  pencil: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  puzzle: '<rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/><rect x="8.5" y="4" width="7" height="7" rx="1.5"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V5M12 5h.01M9.5 13h.01M14.5 13h.01M9.5 16h5M3 12v3M21 12v3"/>',
  gift: '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
};
var ARROW = '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>';


// 12-26 lalaclass 조직으로 옮긴 저장소 — 여기 적힌 것은 새 주소로 연결됨. 나머지도 옮기면 이름만 추가
const LALA = ['coding-club', 'block-class', 'coding-playground-V2', 'macaron-typing-V2', 'typing-parkour', 'crayon-sketchbook', 'koko-code', 'ramen-shop', 'world-maker', 'turtle-playground', 'blockcraft'];
GROUPS.forEach(g => g.sites.forEach(s => {
  if (LALA.includes(s.repo.split('/')[0])) s.url = (s.url || BASE + s.repo + '/').replace(BASE, 'https://lalaclass.github.io/');
}));
