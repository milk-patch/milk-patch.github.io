멸균우유 팩토리 - 사용 안내

[내 PC에서 보기]
index.html 을 두 번 누르면 바로 열립니다.

[내용 고치기]
js/games.js 하나만 메모장으로 고치면 됩니다. (저장할 때 인코딩은 UTF-8)
- 문의 이메일, 홈의 대표 작품 : 맨 위 SITE
- 공지사항                     : NOTICES
- 게임 정보와 패치             : GAMES
칸을 비워 두면 그 부분은 화면에 나오지 않거나 "등록 예정"으로 나옵니다.

[패치 공개하기]
1. 패치 파일을 files 폴더에 넣고 해당 게임의 file 칸에 파일 이름을 적습니다.
2. version, date, size, crc32, sha1 을 채웁니다.
   crc32와 sha1은 7-Zip(파일 오른쪽 버튼 > CRC SHA)으로 볼 수 있습니다. 웹패치를 켜 두었으면 그 페이지에서도 나옵니다.

[웹패치 - 지금은 꺼 두었습니다]
games.js 의 SITE 에서 webpatch 를 true 로 바꾸면 메뉴와 게임 페이지에 다시 나타납니다.
패치가 .bps .ips .xdelta 이고 crc32 칸을 채웠으면 저절로 켜집니다. 자세한 칸 설명은 games.js 맨 위에 있습니다.
내 PC에서 index.html 을 바로 연 상태에서는 패치를 불러올 수 없고, 인터넷에 올린 뒤 동작합니다.

[다운로드 수 표시하기 - GitHub를 쓸 때]
1. 같은 패치를 GitHub 저장소의 Releases 에도 올립니다. (files 폴더의 파일은 웹패치가 쓰므로 그대로 둡니다)
   파일 이름은 "게임id-" 로 시작해야 합니다. 예) portopia-v1.0.bps
2. SITE 의 repo 칸에 "아이디/저장소이름" 을 적습니다.

[GitHub Pages에 올리기]
1. "아이디.github.io" 라는 이름의 공개(Public) 저장소를 만듭니다.
2. Add file > Upload files 에 이 폴더 안의 파일과 폴더를 모두 끌어다 놓고 Commit 합니다.
3. Settings > Pages 에서 브랜치를 main, 폴더를 / (root) 로 고르고 저장합니다.
반영까지 최대 10분쯤 걸립니다.

원본 롬, 디스크 이미지, 게임 실행 파일은 절대 올리지 마세요.

[글꼴]
Pretendard - SIL Open Font License 1.1 (fonts/LICENSE.txt)
