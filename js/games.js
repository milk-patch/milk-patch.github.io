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
  email: "auto.xhot@gmail.com",           // 권리자와 이용자가 연락할 이메일
  featured: "",   // 홈 화면 맨 위에 크게 보여 줄 게임의 id (스크린샷이 있어야 나옵니다)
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
    id: "dejavu", title: "데자뷔", cover: "title-dejavu.png", orig: "Déjà Vu / ディジャブ",
    platform: "FC", genre: "어드벤처", year: 1988, maker: "ICOM, 켐코", publisher: "켐코",
    summary: "1941년 시카고, 기억을 잃은 채 깨어난 남자가 자신에게 씌워진 살인 누명을 벗어야 하는 추리 어드벤처입니다.",
    version: "v1.0.1",
    date: "2026-12-31",
    file: "dejavu-v1.0.1.bps",
    saveas: "dejavu_kr_v1.0.1.bps",
    size: "116 KB",
    rom: "일본판",
    romsize: "393,232 바이트 (iNES 헤더 16 바이트 포함)",
    crc32: "1AE28A7C",
    sha256: "f857746d2c855a7c0d027370871be12232bb9be3aa5e2e24dab8fde8e4f4ad58",
    result: "E367AF8F",
    resultsize: "655,376 바이트",
    resultsha256: "a3fac091bc19d56d65f9b3de12b4dc2900d9703fa08da31103b74bc4877b2f90",
    notice: "v1.0.0 패치를 이미 적용했다면, 원본 롬에 v1.0.1 을 새로 적용하세요. 패치끼리 겹쳐 적용하지 않습니다.\n일본판에만 적용됩니다. 북미판(USA)·스웨덴판에는 적용되지 않습니다.\nBPS 패치는 원본의 CRC32 를 스스로 확인하며, 값이 다르면 적용을 거부합니다.\n헤더가 없는 롬(393,216 바이트)이면 iNES 헤더가 붙은 판으로 준비해야 합니다.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips), beat 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    progress: 0,
    scope: ["대사 전부", "오프닝·엔딩·감사장", "명령 메뉴·소지품 패널(물건 이름·개수·주소 카드)·표시 속도 메뉴", "세이브·파일 선택 메뉴 문구", "물건 이름이 끼는 문장의 조사(을/를·은/는·이/가)는 이름 받침에 맞게 바뀝니다."],
    env: ["모바일 · RetroArch v1.22.2 + Mesen 코어 v0.9.9 — 오프닝부터 엔딩·스태프롤까지 진행 확인.", "제작 중에는 Mesen 2 에서 확인했습니다.", "패치하면 매퍼가 MMC3(4)에서 매퍼 12 로 바뀌고 CHR 이 512KB 로 늘어나므로, 매퍼 12 를 지원하는 에뮬레이터가 필요합니다.", "FCEUX·Nestopia·puNES 등도 매퍼 12 를 지원하지만 이 패치로는 확인하지 않았습니다.", "그 밖의 에뮬레이터·실기는 확인하지 않았습니다."],
    tips: ["셀렉트 버튼을 누르면 메시지 속도를 조절할 수 있습니다."],
    credits: "원작 「Deja Vu」 © 1985 · 1988 ICOM Simulations, Inc. 저작권은 각 권리자에게 있으며,\n이 패치는 비공식 팬 번역이며 원작사·발매사와 관계가 없습니다.\n롬 파일을 배포하거나 공유하지 말기 바랍니다.\n정품을 소유한 분이 개인적으로 사용하는 것을 전제로 합니다.",
    docs: [["README", "dejavu-README.txt"]],
    guides: [],
    history: [["v1.0.1", "2026-12-31", "사이트 첫 공개"]],
    shots: []
  },
  {
    id: "friday13", title: "13일의 금요일", cover: "title-friday13.png", orig: "Friday the 13th",
    platform: "FC", genre: "액션", year: 1989, maker: "아틀러스", publisher: "LJN",
    summary: "호숫가 캠프장을 돌며 아이들과 동료를 지키는 공포 액션입니다. 북미에서만 발매되었습니다.",
    version: "v2.1.0",
    date: "2026-12-31",
    file: "friday13-v2.1.0.bps",
    saveas: "f13_kr_v2.1.0.bps",
    size: "2 KB",
    rom: "북미판",
    romsize: "65,552 바이트 (iNES 헤더 16 바이트 포함)",
    crc32: "DF4D7414",
    md5: "0dcbc3994e5f4ae7eb0cca32e54398a3",
    sha1: "8e79948042cbe4c1f03f432c5d99e25f6a07feb5",
    result: "38DCF231",
    resultsize: "163,856 바이트 (CHR 을 32KB 에서 128KB 로 확장)",
    resultmd5: "dadd792988f40f3da0036cefd68299d3",
    resultsha1: "be8703a480e7c61bd72e933e885c9f667af2f4e5",
    notice: "이 해시가 아닌 롬에는 적용하지 마세요. BPS 패치는 원본의 CRC32 를 스스로 확인하며, 다른 롬이면 적용을 거부합니다.\n헤더가 없는 롬이면 iNES 헤더가 붙은 판으로 준비해야 합니다.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips), beat 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    docs: [["README", "friday13-README.txt"]],
    progress: 0,
    scope: ["타이틀 「스타트 버튼을 누르시오」, 로고 아래 한글화 크레딧", "힌트 15건 (게임 중 14건, 시작 힌트 1건)", "제이슨 퇴치 문구, 경고 2건, 엔딩, 게임 오버 2건", "카운슬러 이름 6명, 명령 메뉴(교체/전달/치료/줍기), 아이들, 제이슨", "오두막 안 친구 인사 「고마워」", "저작권 화면은 법적 고지라 원문(영문) 그대로 둡니다."],
    env: ["매퍼 3(CNROM)의 CHR 을 16 뱅크로 늘렸습니다.", "에뮬레이터·플래시카트는 문제없지만, 실물 CNROM 카트리지에는 들어가지 않습니다."],
    credits: "원작 © Paramount / LJN Toys\n이 패치는 원본 롬을 포함하지 않는 차분 패치입니다.\n정당하게 소유한 롬에 적용해 개인적으로 즐기는 용도로만 사용하시기 바랍니다.",
    guides: [],
    history: [["v2.1.0", "2026-12-31", "사이트 첫 공개"]],
    shots: []
  },
  {
    id: "metalslader", title: "메탈 슬레이더 글로리", cover: "title-metalslader.png", orig: "メタルスレイダーグローリー",
    platform: "FC", genre: "어드벤처", year: 1991, maker: "HAL 연구소", publisher: "HAL 연구소",
    summary: "우연히 손에 넣은 인형 병기의 비밀을 좇는 SF 어드벤처입니다. 패미컴 후기의 정교한 그래픽으로 유명합니다.",
    version: "v1.0.0",
    date: "2026-12-31",
    file: "metalslader-v1.0.0.bps",
    saveas: "메탈슬라이더 글로리_v1.0.0.bps",
    size: "644 KB",
    rom: "일본판",
    romsize: "1,048,592 바이트 (iNES 헤더 16 바이트 포함)",
    crc32: "8CE3504C",
    sha256: "936126ea727bce3e58ca3f511ffcdae71db0c9b376ced74f70d179f88dec3dd2",
    result: "05F13516",
    resultsize: "2,097,168 바이트",
    resultsha256: "bc106523bdf3f3942766b49bfbd0dcfcfab9ea1c797d859c85b56be2202fa835",
    notice: "다른 덤프(헤더 차이·영문 패치판 등)에는 적용되지 않습니다.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips) 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    progress: 0,
    env: ["MMC5 확장(PRG 1MB·CHR 1MB)을 쓰므로, MMC5 를 제대로 지원하는 에뮬레이터가 필요합니다. (Mesen 계열 권장)"],
    issues: ["원작의 「화면 타이밍 조정」 메뉴(전원 직후 저작권 화면에서 SELECT)를 없앴습니다. 한글 글꼴과 충돌해 화면이 깨지고, 조정값을 바꾸면 한글 대사창 표시가 어긋날 수 있어서입니다. 원작도 이 값을 저장하지 않으므로 진행에는 영향이 없습니다.", "부팅 저작권 화면·타이틀·게임 오버(TADASHI IS DEAD)·엔딩 스태프롤은 원작도 영어라 그대로 두었습니다.", "그림과 대사창 경계의 가는 가로줄은 원작에도 있는 현상입니다. 그중 일부를 회색으로 다듬었습니다.", "대사가 한 화면(4줄)을 넘는 일부 장면은 원작처럼 버튼 없이 위로 밀려 올라갑니다. (예: 최종전 T-스토크 초읽기 직전 대화)", "기상 암호는 일본어 문장 대신 두 자리 번호로 입력합니다. (엘리나가 알려 주는 번호)"],
    credits: "원작 「メタルスレイダーグローリー」의 저작권은 각 권리자에게 있으며,\n이 패치는 개인적 연구와 비영리 팬 번역 목적으로 만든 비공식 패치입니다.\n원작 권리사의 요청이 있으면 예고 없이 배포를 중단하거나 삭제할 수 있습니다.\n롬 파일을 배포하거나 공유하지 말기 바랍니다. 원본 롬의 공유 요청에는 응하지 않습니다.\n상업적 이용(판매, 대여, 유료 리워드 제공 등)과 재가공·합본 제작을 금지합니다.\n패치 사용으로 생기는 데이터 손상, 기기 오작동, 분쟁 등에 대해 제작자는 책임지지 않습니다.",
    docs: [["README", "metalslader-README.txt"]],
    guides: [],
    history: [["v1.0.0", "2026-12-31", "사이트 첫 공개"]],
    shots: []
  },
  {
    id: "portopia", title: "포토피아 연속 살인사건", cover: "title-portopia.png", orig: "ポートピア連続殺人事件",
    platform: "FC", genre: "추리", year: 1985, maker: "춘소프트", publisher: "에닉스",
    summary: "항구 도시 고베에서 벌어진 사건을 부하 형사와 함께 수사하는, 패미컴 최초의 어드벤처 게임입니다.",
    version: "v1.1",
    date: "2026-12-31",
    file: "portopia-v1.1.bps",
    saveas: "Portopia_Korean_v1.1.bps",
    size: "29 KB",
    rom: "일본판",
    romsize: "40,976 바이트",
    crc32: "0633BA05",
    md5: "8bea5c0a89dd03e3eff01425a48ae05f",
    sha1: "e88b51fd280c366a47081cdf0ed072d1a69dbfec",
    result: "3BF3BB5F",
    resultsize: "213,008 바이트 (원본보다 큰 것이 정상)",
    resultmd5: "5a281670e31d9acef69cce1ba8bc3b2e",
    resultsha1: "c431761fba2b09dc9497ecf14cfc523a0eba4d1e",
    notice: "BPS 패치는 원본의 CRC32 를 스스로 확인하며, 값이 다르면 적용되지 않습니다.\n헤더가 없는 롬(40,960 바이트)이나 이미 다른 패치를 적용한 롬에는 적용하지 마세요.\nv1.0 을 적용한 롬에 겹쳐 적용해도 안 됩니다. 원본에 적용하세요.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips) 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    docs: [["README", "portopia-README.txt"]],
    progress: 0,
    env: ["Mesen / Mesen2, Nestopia, RetroArch", "패치하면 매퍼가 NROM 에서 MMC3(매퍼 4)로 바뀌고, 그래픽 영역 크기가 2의 거듭제곱이 아니게 됩니다.", "NES 2.0 헤더를 제대로 읽는 에뮬레이터에서는 문제가 없습니다.", "오래된 에뮬레이터와 실기 플래시카트는 확인하지 못했으며, 문제가 생길 수 있습니다."],
    issues: ["현재 확인된 문제는 없습니다. 게임 전체를 끝까지 훑어본 것은 아니므로 남아 있는 문제가 있을 수 있습니다.", "글자가 깨져 보이면 어느 장면에서 무엇이 어떤 글자로 나왔는지 알려 주세요."],
    credits: "원작 : 호리이 유지 / 개발 : 춘소프트 / 제작 : 에닉스\n이 패치는 비영리 팬 번역이며 롬 이미지는 포함하지 않습니다.\n패치 파일 자체의 재배포는 자유이나, 내용을 고쳐 배포할 때에는 원 제작자를 밝혀 주십시오.",
    guides: [],
    history: [["v1.1", "2026-12-31", "사이트 첫 공개. v1.0에서 물건 이름과 화제 목록의 글자가 깨지던 문제를 고친 판입니다."]],
    shots: []
  },
  {
    id: "shadowgate", title: "섀도우 게이트", cover: "title-shadowgate.png", orig: "Shadowgate / シャドウゲイト",
    platform: "FC", genre: "어드벤처", year: 1989, maker: "ICOM, 켐코", publisher: "켐코",
    summary: "횃불이 꺼지기 전에 함정투성이 성을 돌파해야 하는 판타지 어드벤처입니다.",
    version: "v1.0.0",
    date: "2026-12-31",
    file: "shadowgate-v1.0.0.bps",
    saveas: "shadowgate_kr_v1.0.0.bps",
    size: "163 KB",
    rom: "일본판",
    romsize: "262,160 바이트",
    crc32: "B44E8FFA",
    md5: "714536f0d0fd13b00e1752880e5d792a",
    sha256: "3129ab7450dd7900a1edbc0b907dfdd17739a83f7fe853931511f877806f0965",
    result: "026E827B",
    resultsize: "393,232 바이트 (원본보다 큰 것이 정상)",
    resultmd5: "48c85c72df110e34256727dd41c20fb6",
    notice: "위 값과 정확히 일치하는 롬에만 적용됩니다. 다른 롬이면 패치 도구가 거부합니다.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips) 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    progress: 0,
    scope: ["대사 전체 (639 슬롯)", "아이템·구조물 이름 (161개) — 소지품 패널, 대사창", "명령 메뉴·소지품/주문 패널·타이틀·파일 선택·저장·불러오기·엔딩", "방 안 간판 등 그림 속 글자", "번역은 영문(USA)판을 기준으로 일본판의 묘사를 섞었습니다.", "일본판의 커서 이동 속도를 영문판에 맞게 고쳤습니다. (자유 이동만 2배, 메뉴 커서는 원본 그대로)"],
    env: ["Mesen2 — 방 간판, 저장/불러오기, 아이템 이름, 소지품 패널, 이펙트 이후 대사, 엔딩과 크레딧 확인.", "매퍼는 원본 그대로(MMC3)이고 CHR 만 128KB 에서 256KB 로 늘었습니다.", "FCEUX·Nestopia 등 일반적인 에뮬레이터에서도 동작합니다."],
    issues: ["서랍을 열어 둔 채 예언서를 집으면 카드(패널)가 무한히 넘어가는 증상 (미확정) 테스트 중 발견했으나 이후 패치에서는 재현되지 않았습니다. 원인이 확인되지 않아 적어 둡니다."],
    credits: "원작 © ICOM Simulations / Kemco\n이 패치는 원본 롬을 포함하지 않는 차분 패치입니다.\n정당하게 소유한 롬에 적용해 개인적으로 즐기는 용도로만 사용하시기 바랍니다.\n한글 글꼴: 직접 제작 (8x8 한글, 게임 화면 격자에 맞춰 새로 그림)",
    docs: [["README", "shadowgate-README.txt"]],
    guides: [],
    history: [["v1.0.0", "2026-12-31", "사이트 첫 공개"]],
    shots: []
  },
  {
    id: "uninvited", title: "언인바이티드", cover: "title-uninvited.png", orig: "Uninvited",
    platform: "FC", genre: "어드벤처", year: 1991, maker: "ICOM, 켐코", publisher: "켐코",
    summary: "교통사고 뒤 사라진 가족을 찾아 불길한 저택으로 들어가는 공포 어드벤처입니다.",
    version: "v1.0.0",
    date: "2026-12-31",
    file: "uninvited-v1.0.0.bps",
    saveas: "Uninvited_kr_v1.0.0.bps",
    size: "154 KB",
    rom: "북미판",
    romsize: "262,160 바이트 (헤더 16 바이트 포함)",
    crc32: "E0A24DD0",
    sha256: "1fae8d1e161eb88b55e57a952667b2c340650d5aa407d63887fa1d42e2f533e0",
    result: "2515F518",
    resultsize: "393,232 바이트",
    resultmd5: "34a84136d95106d57a5293a698e06966",
    resultsha256: "f54c11edcf3d9243efff6be20bc9b1f211400df8dcf19341c0842bc4b061c9c1",
    notice: "다른 판본(일본판 Akuma no Shoutaijou, 유럽판, 개조판, 헤더가 다른 덤프)에는 적용되지 않습니다.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips), beat 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    progress: 0,
    scope: ["대사 전체 (647건, 843쪽)", "소지품·주문 패널 이름 (122건)", "명령 메뉴 12개 : 이동 조사 열기 사용 버리기 집기 닫기 치기 말하기 메모 자신 저장"],
    env: ["Nestopia — 오프닝, 방 이동, 조사/사용 대사, 주문, 소지품/주문 패널, 명령 메뉴, 화면 전환 확인.", "Mesen2 등 매퍼 4(MMC3)와 256KB CHR 을 지원하는 에뮬레이터라면 동작합니다.", "매퍼·PRG 크기·배터리 설정은 원본 그대로이고 CHR 만 128KB 에서 256KB 로 늘었습니다.", "실기(카트리지)는 확인하지 않았습니다."],
    issues: ["타이틀 화면은 영문 그대로입니다.", "저장/불러오기 화면의 FILE, NEW, YES, NO 와 파일 번호는 영문·숫자 그대로입니다.", "깨진 글자가 보이면 보이는 글자를 그대로 적어 제보해 주세요."],
    credits: "원작 © ICOM Simulations / Kemco\n이 패치는 원본 롬을 포함하지 않는 차분 패치이며, 개인이 만든 비공식 한글화 결과물입니다.\n정당하게 소유한 롬에 적용해 개인적으로 즐기는 용도로만 사용하시기 바랍니다.\n패치 파일을 재배포할 때는 이 문서를 함께 두세요.",
    docs: [["README", "uninvited-README.txt"]],
    guides: [],
    history: [["v1.0.0", "2026-12-31", "사이트 첫 공개"]],
    shots: []
  },
  {
    id: "wildarms", title: "와일드 암즈", orig: "ワイルドアームズ",
    platform: "PS1", genre: "RPG", year: 1996, maker: "미디어비전", publisher: "소니 컴퓨터 엔터테인먼트",
    summary: "황야로 변해 가는 세계를 세 명의 주인공이 여행하는, 서부극 분위기의 롤플레잉 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "bluetrain", title: "니시무라 교타로 미스터리 - 블루 트레인 살인사건", cover: "title-bluetrain.png", orig: "西村京太郎ミステリー ブルートレイン殺人事件",
    platform: "FC", genre: "추리", year: 1989, maker: "토세", publisher: "아이렘",
    summary: "침대 열차에서 벌어진 살인사건을 세 수사관의 시점으로 풀어 가는 철도 추리물입니다.",
    version: "v1.0.1",
    date: "2026-12-31",
    file: "bluetrain-v1.0.1.bps",
    saveas: "니시무라 교타로 미스터리_블루트레인 살인사건_v1.0.1.bps",
    size: "62 KB",
    more: [{"label": "「침대특급 살인사건」 타이틀판 v1.0.1b", "file": "bluetrain-v1.0.1b.bps", "saveas": "니시무라 교타로 미스터리_침대특급 살인사건_v1.0.1b.bps", "size": "62 KB", "result": "6ACB7D94"}],
    pick: "두 패치는 타이틀 이미지만 다르고, 같은 원본에 적용합니다. 하나만 고르세요.",
    rom: "일본판",
    romsize: "393,232 바이트 (iNES 헤더 16 바이트 포함)",
    crc32: "FAD3A626",
    sha1: "bc6a66652b19bfb83d642772d59b0ba77f99233d",
    result: "CE407432",
    resultsize: "524,304 바이트 (512KB + 헤더)",
    notice: "헤더 제외 CRC32 : A851CAE9\n헤더 제외 SHA-1 : 787b087959eb837200648484cf609a6d035ed4cf\n\nBPS 패치는 원본의 CRC32 를 스스로 확인하며, 값이 다르면 적용되지 않습니다.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips), beat 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    progress: 0,
    scope: ["전체 대사·메뉴·메모·편성표 (8x16 한글 글꼴)", "타이틀 로고, 오프닝, 장면 그림·간판, 엔딩 크레딧, 니시무라 교타로 프로필", "패스워드 입력"],
    env: ["권장 : Mesen 2, RetroArch (FCEUmm / Mesen 코어)", "패치하면 매퍼 192 로 바뀌므로, 매퍼 192 를 지원하는 에뮬레이터가 필요합니다.", "실기(플래시 카트)는 매퍼 192 지원 여부에 따라 다르며 확인하지 않았습니다."],
    issues: ["원본(일본판)과 패스워드가 호환되지 않을 수 있습니다."],
    credits: "원작의 저작권은 각 권리자에게 있으며,\n이 패치는 개인적 연구와 비영리 팬 번역 목적으로 만든 비공식 패치입니다.\n원작 권리사의 요청이 있으면 예고 없이 배포를 중단하거나 삭제할 수 있습니다.\n롬 파일을 배포하거나 공유하지 말기 바랍니다. 원본 롬의 공유 요청에는 응하지 않습니다.\n상업적 이용(판매, 대여, 유료 리워드 제공 등)과 재가공·합본 제작을 금지합니다.\n패치 사용으로 생기는 데이터 손상, 기기 오작동, 분쟁 등에 대해 제작자는 책임지지 않습니다.\n패치 파일만 배포할 수 있으며, 패치를 적용한 롬의 배포는 금지합니다.",
    docs: [["README", "bluetrain-README.txt"]],
    guides: [],
    history: [["v1.0.1", "2026-12-31", "사이트 첫 공개"]],
    shots: []
  },
  {
    id: "superexpress", title: "니시무라 교타로 미스터리 - 슈퍼익스프레스 살인사건", cover: "title-superexpress.png", orig: "西村京太郎ミステリー スーパーエクスプレス殺人事件",
    platform: "FC", genre: "추리", year: 1990, maker: "토세", publisher: "아이렘",
    summary: "블루 트레인 살인사건의 후속작으로, 이번에는 고속 열차를 무대로 수사가 펼쳐집니다.",
    version: "v1.0.1",
    date: "2026-12-31",
    file: "superexpress-v1.0.1.bps",
    saveas: "니시무라 교타로 미스터리_슈퍼익스프레스 살인사건_v1.0.1.bps",
    size: "77 KB",
    rom: "일본판",
    romsize: "262,160 바이트 (iNES 헤더 16 바이트 포함)",
    crc32: "4ED8D7FA",
    md5: "41fb8ecf16f5090fd2fcf0cf6ab334d3",
    sha1: "85317af94b23efc4bfc513742d19c057227e8406",
    result: "98CC5269",
    resultsize: "393,232 바이트",
    notice: "다른 덤프(헤더가 다르거나 파일이 다름)에는 패치가 적용되지 않습니다.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips) 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    progress: 0,
    scope: ["대사(수사 중 대화) 전체", "메뉴(화제·장소·물건·동사)", "메모, 열차 시각표, 면책 문구", "종료 확인, 패스워드 입력·표시 화면 (원작 패스워드 체계는 그대로 유지)"],
    env: ["Mesen (Mesen2), RetroArch FCEUmm 코어에서 확인했습니다.", "매퍼 192(MMC3 + CHR-RAM)를 사용하므로, 매퍼 192 를 지원하는 에뮬레이터가 필요합니다."],
    credits: "원작 「西村京太郎ミステリー スーパーエクスプレス殺人事件」(IREM)의 저작권은 각 권리자에게 있으며,\n이 패치는 개인적 연구와 비영리 팬 번역 목적으로 만든 비공식 패치입니다.\n원작 권리사의 요청이 있으면 예고 없이 배포를 중단하거나 삭제할 수 있습니다.\n롬 파일을 배포하거나 공유하지 말기 바랍니다. 원본 롬의 공유 요청에는 응하지 않습니다.\n상업적 이용(판매, 대여, 유료 리워드 제공 등)과 재가공·합본 제작을 금지합니다.\n패치 사용으로 생기는 데이터 손상, 기기 오작동, 분쟁 등에 대해 제작자는 책임지지 않습니다.\n한글 글꼴: Galmuri, Copyright (c) 2019–2025 Lee Minseo (quiple@quiple.dev), SIL Open Font License 1.1",
    docs: [["README", "superexpress-README.txt"], ["Galmuri 글꼴 라이선스", "Galmuri-LICENSE.txt"]],
    guides: [],
    history: [["v1.0.1", "2026-12-31", "사이트 첫 공개"]],
    shots: []
  },
  {
    id: "wallstreet", title: "월 스트리트 키드", cover: "title-wallstreet.png", orig: "Wall Street Kid",
    platform: "FC", genre: "시뮬레이션", year: 1990, maker: "SOFEL", publisher: "SOFEL",
    summary: "주식으로 돈을 불려 막대한 유산을 물려받을 자격을 증명하는 투자 시뮬레이션입니다.",
    version: "v1.1.7",
    date: "2026-12-31",
    file: "wallstreet-v1.1.7.bps",
    saveas: "Wall_Street_Kid_kr_v1.1.7.bps",
    size: "31 KB",
    rom: "북미판",
    romsize: "131,088 바이트 (iNES 헤더 16 바이트 포함)",
    crc32: "E256AED4",
    sha1: "caba8f34159eba1ecff38dd7097218c63c240ad7",
    result: "13EA132D",
    resultsize: "262,160 바이트 (256KB + 헤더)",
    notice: "헤더 제외 CRC32 : B6661BDA\n헤더 제외 SHA-1 : c260d62429f2ae3a49c1f969f664d17f44319165\n\nBPS 패치는 원본의 CRC32 를 스스로 확인하며, 값이 다르면 적용되지 않습니다.",
    howto: [["Rom Patcher JS (웹 브라우저)", "ROM 파일에 원본 롬, Patch 파일에 받은 BPS 파일을 넣고 Apply patch를 누릅니다."], ["Floating IPS (Flips), beat 등 BPS를 지원하는 프로그램", "Apply Patch를 누르고 BPS 파일과 원본 롬을 차례로 고른 뒤 저장할 이름을 정합니다."]],
    progress: 0,
    scope: ["대사, 뉴스, 종목 설명, 메뉴, 매매 화면, 상태창, 패스워드 화면 안내", "타이틀 메뉴와 인물 소개, 엔딩 대사", "대사와 주요 화면은 8x16 글꼴, 좁은 화면은 8x8 글꼴", "엔딩 스태프롤 끝에 한글화 표기 추가 (스태프 이름은 원문 영어 유지)"],
    env: ["Mesen 2 에서 확인했습니다. 결과 롬은 매퍼 2(UxROM)입니다.", "다른 에뮬레이터와 실기는 확인하지 않았습니다."],
    issues: ["타이틀 로고, 매수·매도 목록의 종목명, 확인창의 \"OK? YES NO\" 등 일부는 영문입니다.", "모든 이벤트와 게임 오버 분기를 실제 진행으로 확인하지는 못했습니다."],
    credits: "원작의 저작권은 각 권리자에게 있으며, 이 패치는 비공식 팬 번역입니다.\n패치 파일만 배포할 수 있으며, 패치를 적용한 롬의 배포는 금지합니다.\n한글 글꼴: Galmuri, Copyright (c) 2019–2025 Lee Minseo (quiple@quiple.dev), SIL Open Font License 1.1",
    docs: [["README", "wallstreet-README.txt"], ["Galmuri 글꼴 라이선스", "Galmuri-LICENSE.txt"]],
    guides: [],
    history: [["v1.1.7", "2026-12-31", "사이트 첫 공개"]],
    shots: []
  },
  {
    id: "yuureiressha", title: "아카가와 지로의 유령열차", orig: "赤川次郎の幽霊列車",
    platform: "FC", genre: "어드벤처", year: 1991, maker: "마이티 크래프트", publisher: "킹 레코드",
    summary: "유령열차 소문이 도는 외딴 마을에서 여덟 사람이 사라진 사건을 쫓는 추리 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "businesswars", title: "비즈니스 워즈 - 최강 7대 상사", orig: "ビジネスウォーズ 最強七大商社",
    platform: "FC", genre: "시뮬레이션", year: 1992, maker: "헥트", publisher: "헥트",
    summary: "상사의 일원이 되어 협상과 경영 판단을 거듭하는 비즈니스 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "darklord", title: "다크 로드", orig: "ダークロード",
    platform: "FC", genre: "RPG", year: 1991, maker: "데이터 이스트", publisher: "데이터 이스트",
    summary: "데이터 이스트가 패미컴으로 내놓은 판타지 롤플레잉 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "toukon", title: "격투 프로레슬링!! - 투혼전설", orig: "激闘プロレス!! 闘魂伝説",
    platform: "FC", genre: "스포츠", year: 1989, maker: "테크모", publisher: "테크모",
    summary: "개성 있는 레슬러를 골라 링 위에서 겨루는 프로레슬링 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "gingaeiyuu", title: "은하영웅전설", orig: "銀河英雄伝説",
    platform: "FC", genre: "시뮬레이션", year: 1988, maker: "도쿠마 쇼텐", publisher: "켐코",
    summary: "다나카 요시키의 소설을 바탕으로 우주 함대를 지휘하는 전략 시뮬레이션입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "gunhed", title: "건헤드 - 새로운 전투", orig: "ガンヘッド 新たなる戦い",
    platform: "FC", genre: "시뮬레이션", year: 1990, maker: "도호", publisher: "바리에",
    summary: "영화 「건헤드」의 세계를 바탕으로 한 전략 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "haja", title: "패사의 봉인", orig: "覇邪の封印",
    platform: "FC", genre: "RPG", year: 1987, maker: "코가도 스튜디오", publisher: "아스키",
    summary: "봉인에서 풀려난 마왕을 물리치기 위해 동료를 모아 떠나는 롤플레잉 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "okhotsk", title: "홋카이도 연쇄 살인 - 오호츠크에 사라지다", orig: "北海道連鎖殺人 オホーツクに消ゆ",
    platform: "FC", genre: "추리", year: 1987, maker: "팍스 소프트니카", publisher: "로그인 소프트(아스키)",
    summary: "도쿄에서 시작된 사건을 따라 홋카이도 곳곳을 수사하는 추리 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "idolhakken", title: "아이돌 팔견전", orig: "アイドル八犬伝",
    platform: "FC", genre: "어드벤처", year: 1989, maker: "나츠메", publisher: "토와치키",
    summary: "유산을 걸고 정해진 기간 안에 아이돌로 성공해야 하는 코믹 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "kyotohana", title: "야마무라 미사 서스펜스 - 교토 꽃의 밀실 살인사건", orig: "山村美紗サスペンス 京都花の密室殺人事件",
    platform: "FC", genre: "추리", year: 1989, maker: "토세", publisher: "타이토",
    summary: "교토를 무대로 꽃에 얽힌 밀실 살인의 수수께끼를 푸는 추리 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "maharaja", title: "마하라자", orig: "マハラジャ",
    platform: "FC", genre: "어드벤처", year: 1989, maker: "퀘스트", publisher: "선소프트",
    summary: "인도풍 세계를 무대로 한 어드벤처 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "minkymomo", title: "마법의 프린세스 밍키 모모 - 리멤버 드림", orig: "魔法のプリンセス ミンキーモモ リメンバードリーム",
    platform: "FC", genre: "캐릭터 게임", year: 1992, maker: "비츠 래버러토리", publisher: "유타카",
    summary: "애니메이션 「마법의 프린세스 밍키 모모」를 소재로 한 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "maisonikkoku", title: "메종일각 - 추억의 포토그래프", orig: "めぞん一刻 想い出のフォトグラフ",
    platform: "FC", genre: "어드벤처", year: 1988, maker: "보스텍", publisher: "보스텍",
    summary: "낡은 하숙집 일각관을 무대로 한, 같은 이름의 만화 원작 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "marusa", title: "마루사의 여자", orig: "マルサの女",
    platform: "FC", genre: "어드벤처", year: 1989, maker: "캡콤", publisher: "캡콤",
    summary: "이타미 주조 감독의 영화를 바탕으로 탈세 사건을 조사하는 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "wataru", title: "마신영웅전 와타루 외전", orig: "魔神英雄伝ワタル外伝",
    platform: "FC", genre: "RPG", year: 1990, maker: "웨스톤", publisher: "허드슨",
    summary: "애니메이션 「마신영웅전 와타루」를 바탕으로 한 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "oishinbo", title: "맛의 달인 - 궁극의 메뉴 3판 승부", orig: "美味しんぼ 究極のメニュー三本勝負",
    platform: "FC", genre: "어드벤처", year: 1989, maker: "토세", publisher: "신세이 공업",
    summary: "요리로 승부를 겨루는, 같은 이름의 만화 원작 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "royalblood", title: "로얄 블러드", orig: "ロイヤルブラッド",
    platform: "FC", genre: "시뮬레이션", year: 1991, maker: "코에이", publisher: "코에이",
    summary: "마법의 보석을 둘러싸고 영주들이 섬의 패권을 다투는 판타지 전략 시뮬레이션입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "tmnetwork", title: "TM 네트워크 - 라이브 인 파워 볼", orig: "TM NETWORK LIVE IN POWER BOWL",
    platform: "FC", genre: "어드벤처", year: 1989, maker: "", publisher: "CBS 소니",
    summary: "1999년에서 10년 전으로 돌아가 핵전쟁을 막는, 밴드 TM 네트워크 소재의 어드벤처입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "sanpei", title: "낚시광 산페이 - 블루 마린 편", orig: "釣りキチ三平 ブルーマーリン編",
    platform: "FC", genre: "스포츠", year: 1988, maker: "빅터 음악산업", publisher: "빅터 음악산업",
    summary: "대형 청새치에 도전하는, 같은 이름의 만화 원작 낚시 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
  {
    id: "ushiotora", title: "요괴소년 호야 - 심연의 대요", orig: "うしおととら 深淵の大妖",
    platform: "FC", genre: "RPG", year: 1993, maker: "픽셀, 톰 크리에이트", publisher: "유타카",
    summary: "요괴를 물리치는 창을 이어받은 소년의 싸움을 그린 만화 원작 롤플레잉 게임입니다.",
    version: "", date: "", file: "", size: "", crc32: "", sha1: "", header: "", result: "",
    progress: 0, scope: "", tested: "", issues: "", readme: "", guides: [], history: [], shots: []
  },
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
