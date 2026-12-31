/* ============================================================
   멸균우유 팩토리 - 사이트 내용 파일
   메모장으로 이 파일만 고치면 사이트 전체가 바뀝니다.

   패치를 공개하는 방법
   1) 패치 파일을 files 폴더에 넣습니다.      예) files/portopia-v1.0.bps
   2) 아래에서 해당 게임을 찾아 file 칸에 적습니다.  예) file: "portopia-v1.0.bps"
   3) version, date, size, crc32, sha1 을 채웁니다.
   file 칸이 비어 있으면 "공개 예정"으로 표시됩니다.
   작업 중인 게임은 progress 칸에 진행률(1~99)을 적으면 홈의 "진행 중인 작업"에 나옵니다.

   웹패치 (원본을 넣으면 바로 한글판으로 바꿔 주는 기능) - 지금은 꺼 두었습니다.
   아래 SITE 의 webpatch 를 true 로 바꾸면 켜집니다. crc32, result 는 꺼져 있어도 채워 두세요.
   file 에 적은 패치가 .bps .ips .xdelta 이고 crc32 칸이 채워져 있으면 저절로 켜집니다.
   - file 이 .zip 이면, 압축하지 않은 패치도 files 폴더에 넣고 web 칸을 추가합니다.  예) web: "portopia.bps"
   - header : 패미컴 원본의 앞 16바이트. 적어 두면 헤더만 다른 롬도 고쳐서 적용합니다.
   - result : 패치를 적용한 파일의 CRC32. 적어 두면 결과를 한 번 더 검사합니다.
   - targets : 원본이 여러 가지일 때 추가합니다.  예) targets: [{ crc32: "값", web: "파일.bps", result: "값" }]
   crc32, sha1, header 값은 웹패치 페이지에 내 원본을 넣으면 나옵니다.
   xdelta 패치는 반드시 -S none 을 붙여 만드세요.  xdelta3 -e -9 -S none -s 원본 결과 패치.xdelta

   다운로드 수를 표시하려면
   같은 패치를 GitHub 저장소의 Releases 에도 올리고, 아래 repo 칸을 채웁니다. (웹패치에는 files 폴더의 것을 씁니다)
   파일 이름은 반드시 "게임id-" 로 시작해야 합니다.  예) portopia-v1.0.bps
   따옴표(" ")와 쉼표(,)는 지우지 마세요.
   ============================================================ */

const SITE = {
  webpatch: false,     // 웹패치 기능. true 로 바꾸면 메뉴와 게임 페이지에 다시 나타납니다.
  name: "멸균우유 팩토리",
  email: "",           // 권리자와 이용자가 연락할 이메일
  featured: "metalslader",   // 홈 화면 맨 위에 크게 보여 줄 게임의 id (스크린샷이 있어야 나옵니다)
  repo: ""             // GitHub 저장소. 예) "아이디/저장소이름"  적으면 다운로드 수가 표시됩니다.
};

/* 공지사항. 맨 위 하나가 홈과 패치 목록에 보입니다.
   예) { date: "2027-01-10", title: "사이트를 열었습니다", text: "내용" } */
const NOTICES = [];

const GAMES = [
  {
    id: "asteka", title: "태양의 신전 - 아스테카 Ⅱ", cover: "title-asteka.png", orig: "太陽の神殿 アステカII",
    platform: "FC", genre: "어드벤처", year: 1988, maker: "일본 팔콤, 컴파일", publisher: "도쿄서적",
    summary: "마야 유적 치첸이트사를 돌며 태양의 열쇠를 찾는 어드벤처입니다. 패미컴판에는 롤플레잉 요소와 새 음악이 더해졌습니다.",
    version: "v1.0.0", date: "2026-12-31", file: "asteka-v1.0.0.bps", saveas: "azteca_kr_v1.0.0.bps", size: "65 KB", 
    rom: "일본판", romsize: "262,160바이트 (iNES 헤더 16바이트 포함)",
    crc32: "DFE39C1E", md5: "5d5d51c53f8a2d39acc9fc9e59533619", sha1: "",
    sha256: "75777ae2d8a47465be209d2675d0a253d51a30fe5a0742b449b3360a76427112", header: "", 
    result: "106DD720", resultsize: "262,160바이트", resultmd5: "977a84695446bafe91205f2529b6bc94",
    resultsha256: "e5f8f53b4d42ca322c18109963ee97d871dacfce0008d7013f1b22ecb7252da1",
    progress: 0, 
    scope: "타이틀의 ASTEKA와 cm, Lv, Hp를 제외한 모든 텍스트",
    tested: "모바일 RetroArch v1.22.2 + Mesen 코어 v0.9.9에서 오프닝부터 엔딩, 스태프롤까지 진행 확인. 그 밖의 에뮬레이터와 실기는 확인하지 않았습니다.",
    issues: [
      "기도의 말(패스워드)은 원작 일본판과 서로 호환되지 않습니다. 한글판에서 만든 기도의 말은 한글판에서만 쓸 수 있습니다.",
      "이름은 게임에 들어 있는 한글 음절로만 만들 수 있습니다. 닭, 값처럼 드문 글자는 입력되지 않습니다."
    ],
    howto: [
      ["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."],
      ["Floating IPS(Flips) 등 BPS 지원 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."],
      ["RetroArch 소프트패치", "롬 파일을 바꾸지 않는 방법입니다. 패치 파일 이름을 롬과 같게 바꿔(확장자만 .bps) 같은 폴더에 두면, 롬을 불러올 때 자동으로 적용됩니다."]
    ],
    notice: "BPS 패치는 원본의 CRC32를 스스로 확인하며, 다른 판본이나 다른 덤프에는 적용되지 않습니다. 헤더가 없는 롬(262,144바이트)은 iNES 헤더가 붙은 판으로 준비해야 합니다.",
    tips: [
      "B를 누르면 시간을 보낼 수 있습니다.",
      "전투 전에 악령을 보면 진행 순서가 맞는지 확인하고 약점을 파악할 수 있습니다.",
      "'조합'은 신중하게, 세이브는 매 순간 다르게."
    ],
    credits: "원작 「太陽の神殿」의 저작권은 각 권리자에게 있습니다. 이 패치는 비공식 팬 번역이며 원작사와 관계가 없습니다. 롬 파일을 배포하거나 공유하지 말아 주세요.\n한글 글꼴: Galmuri, Copyright (c) 2019–2025 Lee Minseo (quiple@quiple.dev), SIL Open Font License 1.1",
    docs: [["README", "asteka-README.txt"], ["Galmuri 글꼴 라이선스", "Galmuri-LICENSE.txt"]],
    readme: "", guides: [], history: [["v1.0.0", "2026-12-31", "첫 공개"]], shots: []
  },
  {
    id: "blackthorne", title: "블랙쏜", orig: "Blackthorne",
    platform: "DOS", genre: "액션", year: 1994, maker: "블리자드", publisher: "인터플레이",
    summary: "산탄총을 든 주인공이 동족을 구하러 적진을 헤쳐 나가는 시네마틱 플랫폼 액션입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "dejavu", title: "데자뷔", orig: "Déjà Vu / ディジャブ",
    platform: "FC", genre: "어드벤처", year: 1988, maker: "ICOM, 켐코", publisher: "켐코",
    summary: "1941년 시카고, 기억을 잃은 채 깨어난 남자가 자신에게 씌워진 살인 누명을 벗어야 하는 추리 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "friday13", title: "13일의 금요일", orig: "Friday the 13th",
    platform: "FC", genre: "액션", year: 1989, maker: "아틀러스", publisher: "LJN",
    summary: "호숫가 캠프장을 돌며 아이들과 동료를 지키는 공포 액션입니다. 북미에서만 발매되었습니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "metalslader", title: "메탈 슬레이더 글로리", orig: "メタルスレイダーグローリー",
    platform: "FC", genre: "어드벤처", year: 1991, maker: "HAL 연구소", publisher: "HAL 연구소",
    summary: "우연히 손에 넣은 인형 병기의 비밀을 좇는 SF 어드벤처입니다. 패미컴 후기의 정교한 그래픽으로 유명합니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "portopia", title: "포토피아 연속 살인사건", orig: "ポートピア連続殺人事件",
    platform: "FC", genre: "추리", year: 1985, maker: "춘소프트", publisher: "에닉스",
    summary: "항구 도시 고베에서 벌어진 사건을 부하 형사와 함께 수사하는, 패미컴 최초의 어드벤처 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "shadowgate", title: "섀도우 게이트", orig: "Shadowgate / シャドウゲイト",
    platform: "FC", genre: "어드벤처", year: 1989, maker: "ICOM, 켐코", publisher: "켐코",
    summary: "횃불이 꺼지기 전에 함정투성이 성을 돌파해야 하는 판타지 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "uninvited", title: "언인바이티드", orig: "Uninvited / 悪魔の招待状",
    platform: "FC", genre: "어드벤처", year: 1989, maker: "ICOM, 켐코", publisher: "켐코",
    summary: "교통사고 뒤 사라진 가족을 찾아 불길한 저택으로 들어가는 공포 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "wildarms", title: "와일드 암즈", orig: "ワイルドアームズ",
    platform: "PS1", genre: "RPG", year: 1996, maker: "미디어비전", publisher: "소니 컴퓨터 엔터테인먼트",
    summary: "황야로 변해 가는 세계를 세 명의 주인공이 여행하는, 서부극 분위기의 롤플레잉 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "bluetrain", title: "니시무라 교타로 미스터리 - 블루 트레인 살인사건", orig: "西村京太郎ミステリー ブルートレイン殺人事件",
    platform: "FC", genre: "추리", year: 1989, maker: "토세", publisher: "아이렘",
    summary: "침대 열차에서 벌어진 살인사건을 세 수사관의 시점으로 풀어 가는 철도 추리물입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "superexpress", title: "니시무라 교타로 미스터리 - 슈퍼익스프레스 살인사건", orig: "西村京太郎ミステリー スーパーエクスプレス殺人事件",
    platform: "FC", genre: "추리", year: 1990, maker: "토세", publisher: "아이렘",
    summary: "블루 트레인 살인사건의 후속작으로, 이번에는 고속 열차를 무대로 수사가 펼쳐집니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "wallstreet", title: "월 스트리트 키드", orig: "Wall Street Kid",
    platform: "FC", genre: "시뮬레이션", year: 1990, maker: "SOFEL", publisher: "SOFEL",
    summary: "주식으로 돈을 불려 막대한 유산을 물려받을 자격을 증명하는 투자 시뮬레이션입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  }
];

/* 채워 넣은 예시 (참고용)
    version: "v1.0", date: "2027-01-10", file: "portopia-v1.0.bps", size: "32 KB",
    crc32: "1A2B3C4D", sha1: "40자리 값",
    scope: "대사, 메뉴, 엔딩", tested: "Mesen, 실기", issues: "없음",
    history: [["v1.1", "2027-02-01", "오타 수정"], ["v1.0", "2027-01-10", "첫 공개"]],
    readme: "저장 방법이나 주의할 점. 줄을 바꿀 때는 \\n 을 씁니다.",
    guides: [["완전 공략집", "portopia-guide.pdf", "3 MB"]],     <- 직접 만든 공략
    shots: ["portopia-1.png", "portopia-2.png"]      <- files 폴더에 넣은 화면 그림
   README의 내용은 위 "태양의 신전"처럼 나눠 적습니다. 없는 칸은 빼도 됩니다.
     rom, romsize, crc32, md5, sha1, sha256      원본 정보
     result, resultsize, resultmd5, resultsha256  패치 후 정보
     howto 적용 방법, notice 주의, issues 알려진 문제, tips 게임 팁, credits 저작권, docs 함께 받는 문서
     saveas 내려받을 때의 파일 이름
   대표 이미지를 바꾸려면 그림을 img 폴더에 넣고 cover 칸에 이름을 적습니다.  예) cover: "title-portopia.png" */
