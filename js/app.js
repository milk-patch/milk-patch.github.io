/* 화면을 그리는 코드입니다. 내용을 바꾸실 때는 games.js만 고치시면 됩니다. */
{
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const PLAT = { FC: 'FC/NES', PS1: 'PS1', DOS: 'DOS' };
const SOON = '등록 예정';
const WEB = SITE.webpatch === true;   // 웹패치 켜기, 끄기
const check = ['원본 해시를 확인합니다', (WEB ? '웹패치 페이지에 내 파일을 넣어 값을 비교합니다.' : '게임 페이지에 적힌 CRC32와 내 파일의 값을 비교합니다. 7-Zip 같은 프로그램으로 볼 수 있습니다.') + ' 값이 다르면 진행하지 마세요.'];
const flips = ['패치 프로그램에서 두 파일을 고릅니다', 'Floating IPS 같은 프로그램에서 패치 파일과 원본 복사본을 차례로 고른 뒤 새 이름으로 저장합니다.'];
const run = ['에뮬레이터나 실기에서 실행합니다', '타이틀 화면과 첫 대사가 한글로 나오면 적용된 것입니다.'];
const GUIDE = {
  FC: { format: 'BPS 또는 IPS. BPS는 원본이 다르면 적용을 멈추므로 더 안전합니다.', source: '직접 소유한 카트리지에서 추출한 .nes 파일', fail: '.nes 파일 앞의 16바이트 헤더가 다른 경우입니다. 게임 내용이 같아도 해시가 달라집니다.', steps: [check, flips, run] },
  DOS: { format: '바뀐 부분만 담은 xdelta 또는 전용 패치 프로그램', source: '정상적으로 설치된 게임 폴더 전체', fail: '게임 버전이 다른 경우입니다. 디스켓판과 CD판의 실행 파일이 다를 수 있습니다.', steps: [['게임 폴더를 통째로 복사합니다', '문제가 생기면 되돌릴 수 있도록 복사한 폴더에서만 작업합니다.'], ['대상 파일의 버전을 확인합니다', '패치 페이지에 적힌 파일 이름, 크기, 해시를 내 파일과 비교합니다.'], ['패치를 적용합니다', '패치에 든 설명대로 각 파일에 적용하고, 새 파일을 게임 폴더에 넣습니다.'], ['DOSBox에서 실행합니다', '별도 실행 파일이 필요한 패치는 설명에 적힌 파일로 시작합니다.']] },
  PS1: { format: 'xdelta. 디스크 이미지처럼 큰 파일에 알맞습니다.', source: '직접 소유한 디스크에서 추출한 BIN/CUE 이미지', fail: '이미지 형식이 다른 경우입니다. ISO나 CHD로 바꾼 파일에는 BIN용 패치가 적용되지 않습니다.', steps: [['BIN 파일의 해시를 확인합니다', '트랙이 여러 개면 보통 데이터가 든 첫 번째 트랙이 대상입니다.'], ['xdelta 프로그램으로 적용합니다', '원본 BIN과 패치 파일을 고르고 새 BIN으로 저장합니다.'], ['CUE 파일을 맞춥니다', 'CUE 안에 적힌 BIN 파일 이름이 새 파일 이름과 같아야 합니다. 메모장으로 고칠 수 있습니다.'], ['CUE 파일로 실행합니다', 'BIN을 바로 열면 배경음악이 나오지 않을 수 있습니다.']] }
};
const st = { p: '', sort: 'new', q: '', guide: 'FC' };
const status = g => g.file ? '배포중' : g.progress ? '작업중' : '공개 예정';
const newest = (a, b) => (b.date || '').localeCompare(a.date || '') || a.title.localeCompare(b.title, 'ko');
const shot = g => g.cover ? 'img/' + encodeURIComponent(g.cover) : g.shots.length ? 'files/' + encodeURIComponent(g.shots[0]) : `img/cover-${esc(g.id)}.png`;
const main = $('#main');

/* ---------- 다운로드 수 (GitHub Releases) ---------- */
let assets = [];
async function loadCounts() {
  if (!SITE.repo) return;
  try {
    let c = null;
    try { c = JSON.parse(sessionStorage.getItem('dl')); } catch (e) { /* 저장소를 못 쓰면 새로 받습니다 */ }
    if (c && Date.now() - c.t < 600000) assets = c.a;
    else {
      const r = await fetch(`https://api.github.com/repos/${SITE.repo}/releases?per_page=100`);
      if (!r.ok) return;
      assets = (await r.json()).flatMap(x => x.assets).map(x => ({ n: x.name, c: x.download_count, u: x.browser_download_url }));
      try { sessionStorage.setItem('dl', JSON.stringify({ t: Date.now(), a: assets })); } catch (e) { /* 무시 */ }
    }
    drawStats();
    document.querySelectorAll('[data-count]').forEach(e => { e.textContent = count(e.dataset.count); });
    document.querySelectorAll('[data-file]').forEach(e => { e.href = fileUrl(e.dataset.file); });
  } catch (e) { /* 숫자를 못 받아도 사이트는 그대로 동작합니다 */ }
}
const total = id => assets.filter(a => a.n.startsWith(id + '-')).reduce((s, a) => s + a.c, 0);
const count = id => assets.length ? '받은 수 ' + total(id).toLocaleString() : '';
const fileUrl = f => (assets.find(a => a.n === f) || {}).u || 'files/' + encodeURIComponent(f);
function drawStats() {
  const n = GAMES.filter(g => g.file).length, d = GAMES.reduce((s, g) => s + total(g.id), 0);
  $('#stats').innerHTML = `<span>한글 패치<b>${GAMES.length}종</b></span><span>배포중<b>${n}종</b></span>` + (assets.length ? `<span>누적 다운로드<b>${d.toLocaleString()}</b></span>` : '');
}

/* ---------- 공통 부품 ---------- */
const card = g => `<a class="win card" href="#g-${esc(g.id)}"><img src="${shot(g)}" alt="" width="96" height="60" loading="lazy"><div>
  <div class="row"><span${g.file ? ' class="live"' : ''}>${status(g)}</span><span>${esc(g.file ? g.version : g.progress ? g.progress + '%' : '')}</span></div><h3>${esc(g.title)}</h3><small>${esc(g.orig)}</small>
  ${!g.file && g.progress ? `<div class="gauge"><i style="width:${Math.min(100, +g.progress || 0)}%"></i></div>` : ''}
  <div class="row"><span>${PLAT[g.platform]} · ${esc(g.genre)}</span>${g.file && SITE.repo ? `<span data-count="${esc(g.id)}">${count(g.id)}</span>` : `<span>${esc(g.year)}년</span>`}</div></div></a>`;
const sec = (t, n, more, inner) => `<section class="sec"><header><h2>${t}${n ? `<small>${n}</small>` : ''}</h2>${more ? `<a href="${more}">전체 보기</a>` : ''}</header>${inner}</section>`;
const notice = () => NOTICES.length ? `<details class="note"><summary><b>공지사항</b><span>${esc(NOTICES[0].title)}</span><time>${esc(NOTICES[0].date)}</time></summary><p>${esc(NOTICES[0].text)}</p></details>` : '';

/* ---------- 홈 ---------- */
function pageHome() {
  const f = GAMES.find(g => g.id === SITE.featured && (g.cover || g.shots.length)), out = GAMES.filter(g => g.file).sort(newest), work = GAMES.filter(g => !g.file && g.progress), soon = GAMES.filter(g => !g.file && !g.progress).sort(newest);
  const grid = l => `<div class="grid">${l.map(card).join('')}</div>`;
  main.innerHTML = (f ? `<a class="win feat" href="#g-${esc(f.id)}"><img src="${shot(f)}" alt="" width="500" height="312"><div><i>대표 작품 · ${PLAT[f.platform]}</i><h2>${esc(f.title)}</h2><p>${esc(f.summary)}</p><span class="btn">자세히 보기</span></div></a>` : '') + notice() +
    (work.length ? sec('진행 중인 작업', work.length + '종', '#patches', grid(work)) : '') +
    (out.length ? sec('최신 배포 한글 패치', out.length + '종', '#patches', grid(out.slice(0, 8))) : '') +
    (soon.length ? sec('공개를 앞둔 패치', soon.length + '종', '#patches', grid(soon.slice(0, out.length ? 4 : 8))) : '');
}

/* ---------- 패치 목록 ---------- */
const match = g => (g.title + ' ' + g.orig + ' ' + g.genre + ' ' + g.maker).toLowerCase().includes(st.q.trim().toLowerCase());
function pagePatches() {
  main.innerHTML = `<h1 class="title">한글 패치 저장소</h1><p class="lead">직접 작업한 한글 패치를 모아 둔 곳입니다. 패치 파일만 배포하며 원본은 제공하지 않습니다.</p>${notice()}
  <div class="bar"><div class="tabs" id="tabs" role="group" aria-label="기종"></div><div class="tools"><label class="sr" for="q">제목 검색</label><input id="q" type="search" placeholder="제목, 원제, 제작사" value="${esc(st.q)}">
  <label class="sr" for="sort">정렬</label><select id="sort"><option value="new">최근 공개순</option><option value="name">가나다순</option><option value="year">발매 연도순</option></select></div></div>
  <p class="count" id="lc" aria-live="polite"></p><div class="grid" id="list"></div>`;
  $('#sort').value = st.sort;
  $('#q').oninput = e => { st.q = e.target.value; drawList(); };
  $('#sort').onchange = e => { st.sort = e.target.value; drawList(); };
  $('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) { st.p = b.dataset.p; drawList(); $(`#tabs [data-p="${st.p}"]`).focus(); } };
  drawList();
}
function drawList() {
  const by = { new: newest, name: (a, b) => a.title.localeCompare(b.title, 'ko'), year: (a, b) => a.year - b.year };
  const found = GAMES.filter(match), l = found.filter(g => !st.p || g.platform === st.p).sort(by[st.sort]);
  $('#tabs').innerHTML = [['', '전체'], ...Object.entries(PLAT)].map(([k, n]) => `<button type="button" class="btn" data-p="${k}" aria-pressed="${st.p === k}">${n}<small>${found.filter(g => !k || g.platform === k).length}</small></button>`).join('');
  $('#lc').textContent = `${st.q.trim() ? `'${st.q.trim()}' 검색 결과 ` : ''}${l.length}종`;
  $('#list').innerHTML = l.map(card).join('') || '<div class="win none"><h3>찾으시는 패치가 없습니다</h3><p>기종을 전체로 바꾸거나 다른 낱말로 찾아보세요.</p></div>';
}

/* ---------- 게임 상세 ---------- */
function pageGame(g) {
  const s = (t, x) => `<section><h2>${t}</h2>${x}</section>`;
  const rows = l => `<dl>${l.filter(x => x[1]).map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl>`;
  const list = l => `<ul class="list">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const issues = [].concat(g.issues || []), scope = Array.isArray(g.scope) ? g.scope : [];
  main.innerHTML = `<div class="path"><a href="#home">홈</a> / <a href="#patches">한글 패치</a> / ${PLAT[g.platform]}</div>
  <section class="head"><img src="${shot(g)}" alt="" width="480" height="300"><div>
  <div class="badges"><span>${status(g)}</span>${g.version ? `<span>${esc(g.version)}</span>` : ''}${g.guides.length ? '<span>공략</span>' : ''}<span>${PLAT[g.platform]}</span><span>${esc(g.genre)}</span></div>
  <h1>${esc(g.title)}</h1><div>${esc(g.orig)}</div><p>${esc(g.summary)}</p>
  ${g.file ? `<a class="btn go" data-file="${esc(g.file)}" href="${esc(fileUrl(g.file))}" download="${esc(g.saveas || g.file)}">${esc(g.version)} 패치 받기</a><div>${esc([g.file.split('.').pop().toUpperCase(), g.size, g.date].filter(Boolean).join(' · '))} <span data-count="${esc(g.id)}">${count(g.id)}</span></div>${(g.more || []).map(m => `<div class="more"><a class="btn" data-file="${esc(m.file)}" href="${esc(fileUrl(m.file))}" download="${esc(m.saveas || m.file)}">${esc(m.label)} 받기</a></div>`).join('')}${g.pick ? `<p class="fine">${esc(g.pick)}</p>` : ''}` : g.progress ? `<div>작업 진행률 ${esc(g.progress)}%</div>` : '<div class="tag">아직 공개 전입니다. 공개되면 이 자리에 받기 버튼이 생깁니다.</div>'}</div></section>
  <div class="cols"><div>
  ${g.shots.length ? s('스크린샷', `<div class="film" id="film" tabindex="0" aria-label="화면 그림, 좌우로 넘겨 보기">${g.shots.map((x, i) => `<img src="files/${encodeURIComponent(x)}" alt="${esc(g.title)} 한글 화면 ${i + 1}">`).join('')}</div><div class="filmnav"><button type="button" class="btn" data-d="-1">이전</button><span id="fn">1 / ${g.shots.length}</span><button type="button" class="btn" data-d="1">다음</button></div>`) : ''}
  ${g.guides.length ? s('공략', g.guides.map(x => `<div class="item"><span>${esc(x[0])}<br>${esc(x[2])}</span><a class="btn" data-file="${esc(x[1])}" href="${esc(fileUrl(x[1]))}" download>받기</a></div>`).join('')) : ''}
  ${g.readme ? s('먼저 읽어 주세요', `<p class="pre">${esc(g.readme)}</p>`) : ''}
  ${WEB ? s('웹패치', `<p>${webReady(g) ? '원본 파일을 넣으면 바로 한글판으로 바꿔 드립니다.' : '아직 이 게임의 웹패치는 준비 중입니다. 원본이 맞는지는 지금도 확인하실 수 있습니다.'} 파일은 전송되지 않고 이 브라우저 안에서만 처리합니다.</p>${patchBox()}
  <dl style="margin-top:18px"><dt>원본 CRC32</dt><dd>${esc(g.crc32 || SOON)}</dd><dt>원본 SHA-1</dt><dd>${esc(g.sha1 || SOON)}</dd></dl>`) : ''}
  ${g.howto?.length ? s('적용 방법', '<p style="margin-bottom:14px">아래 중 한 가지를 고르세요.</p><ol class="steps">' + g.howto.map((h, i) => `<li><b>${'가나다라마바사'[i] || i + 1}</b><div><h3>${esc(h[0])}</h3><p>${esc(h[1])}</p></div></li>`).join('') + '</ol>') : ''}
  ${s('파일 확인', `<p class="pre">${esc(g.notice || '아래 값과 같은 원본에만 적용됩니다. 값이 다르면 판본이나 헤더가 다른 파일입니다.')}</p>
  <h3 class="sub">원본</h3>${rows([['판본', g.rom], ['크기', g.romsize], ['CRC32', g.crc32 || SOON], ['MD5', g.md5], ['SHA-1', g.sha1], ['SHA-256', g.sha256]])}
  ${g.result ? `<h3 class="sub">패치 후</h3>${rows([['크기', g.resultsize], ['CRC32', g.result], ['MD5', g.resultmd5], ['SHA-1', g.resultsha1], ['SHA-256', g.resultsha256], ...(g.more || []).map(m => ['CRC32', m.result + ' (' + m.label + ')'])])}` : ''}`)}
  ${scope.length ? s('한글화 범위', list(scope)) : ''}
  ${g.env?.length ? s('실행 환경', list(g.env)) : ''}
  ${issues.length ? s('알려진 문제', list(issues)) : ''}
  ${g.tips?.length ? s('게임 팁', list(g.tips)) : ''}
  ${g.history.length ? s('변경 이력', `<dl>${g.history.map(h => `<dt>${esc(h[0])}</dt><dd>${esc(h[1])}<br>${esc(h[2])}</dd>`).join('')}</dl>`) : ''}
  ${g.credits ? s('저작권과 글꼴', `<p class="pre">${esc(g.credits)}</p>`) : ''}
  </div><aside>
  ${s('게임 정보', `<dl><dt>기종</dt><dd>${PLAT[g.platform]}</dd><dt>장르</dt><dd>${esc(g.genre)}</dd><dt>발매</dt><dd>${esc(g.year)}년</dd><dt>제작</dt><dd>${esc(g.maker)}</dd><dt>유통</dt><dd>${esc(g.publisher)}</dd></dl>`)}
  ${(info => info.length ? s('패치 정보', rows(info)) : '')([['번역 범위', scope.length ? '' : g.scope || SOON], ['동작 확인', g.env?.length ? '' : g.tested || SOON], ['알려진 문제', issues.length || g.file ? '' : SOON]].filter(x => x[1]))}
  ${g.docs?.length ? s('함께 받는 문서', g.docs.map(x => `<div class="item"><a href="files/${encodeURIComponent(x[1])}" download>${esc(x[0])}</a></div>`).join('')) : ''}
  <a class="btn" href="#guide-${g.platform.toLowerCase()}">${PLAT[g.platform]} 적용 가이드</a>
  </aside></div>`;
  if (WEB) bindPatch(g);
  const film = $('#film');
  if (film) {
    const at = () => Math.round(film.scrollLeft / film.clientWidth);
    const move = d => film.scrollTo({ left: Math.max(0, Math.min(g.shots.length - 1, at() + d)) * film.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    film.onscroll = () => { $('#fn').textContent = `${at() + 1} / ${g.shots.length}`; };
    film.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); move(d); } };
    $('.filmnav').onclick = e => e.target.dataset.d && move(+e.target.dataset.d);
  }
}

/* ---------- 웹패치 ---------- */
/* 게임마다 원본 해시와 패치를 짝지은 목록. targets 칸을 쓰면 한 게임에 여러 파일(판본, DOS 파일)을 둘 수 있습니다. */
const okPatch = f => /\.(ips|bps|xdelta|vcdiff)$/i.test(f || '');
const TARGETS = GAMES.flatMap(g => [{ crc32: g.crc32, sha1: g.sha1, result: g.result, header: g.header, web: g.web || (okPatch(g.file) ? g.file : '') }, ...(g.targets || [])]
  .filter(t => t.crc32 || t.sha1).map(t => ({ ...t, g, crc32: (t.crc32 || '').trim().toUpperCase(), sha1: (t.sha1 || '').trim().toUpperCase(), result: (t.result || '').trim().toUpperCase() })));
const webReady = g => TARGETS.some(t => t.g === g && t.web);
const unhex = h => new Uint8Array((h.replace(/\s/g, '').match(/../g) || []).map(x => parseInt(x, 16)));
const tohex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
const SMALL = 67108864;
let job = 0;

const patchBox = () => `<label class="drop" id="drop"><input class="sr" type="file" id="rom"><strong>원본 파일을 끌어다 놓거나 눌러서 고르세요</strong><br>.nes, .bin, DOS 게임 파일</label><div id="res" aria-live="polite"></div>`;
function bindPatch(g) {
  const d = $('#drop'), run1 = f => f && webpatch(f, g);
  $('#rom').onchange = e => { run1(e.target.files[0]); e.target.value = ''; };
  d.ondragover = e => { e.preventDefault(); d.classList.add('on'); };
  d.ondragleave = () => d.classList.remove('on');
  d.ondrop = e => { e.preventDefault(); d.classList.remove('on'); run1(e.dataTransfer.files[0]); };
}

/* 파일을 읽어 어떤 게임의 원본인지 찾습니다. 헤더만 다른 파일은 헤더를 맞춰서 돌려줍니다. */
async function identify(file, tick) {
  const r = { blob: file, crc: await Patcher.crcBlob(file, tick), sha: '', nes: null, note: '' };
  const sha = async b => b.size <= SMALL && window.crypto?.subtle ? tohex(new Uint8Array(await crypto.subtle.digest('SHA-1', await b.arrayBuffer()))) : '';
  r.sha = await sha(file);
  const find = (c, s) => TARGETS.find(t => (!t.crc32 || t.crc32 === c) && (!t.sha1 || !s || t.sha1 === s) && (t.crc32 || (s && t.sha1 === s)));
  const best = (c, s) => { const t = find(c, s); return t && (TARGETS.find(x => x.web && x.g === t.g && x.crc32 === t.crc32 && x.sha1 === t.sha1) || t); };
  if (file.size <= SMALL) {
    const b = await Patcher.bytes(file);
    if (b[0] === 78 && b[1] === 69 && b[2] === 83 && b[3] === 26) r.nes = { head: tohex(b.subarray(0, 16)), crc: Patcher.crcHex(Patcher.crcAdd(b.subarray(16))) };
    if ((r.hit = best(r.crc, r.sha))) return r;
    const body = r.nes ? b.subarray(16) : b;
    for (const t of TARGETS) {
      const h = t.header && unhex(t.header);
      if (h && h.length === 16 && t.crc32 && Patcher.crcHex(Patcher.crcAdd(body, Patcher.crcAdd(h))) === t.crc32) {
        r.blob = new Blob([h, body]); r.hit = t; r.note = r.nes ? '헤더가 달라서 알맞게 고친 뒤 적용했습니다.' : '헤더가 없어서 붙인 뒤 적용했습니다.'; return r;
      }
    }
    if (b.length % 1024 === 512) {
      const cut = b.subarray(512), c = Patcher.crcHex(Patcher.crcAdd(cut));
      if ((r.hit = best(c, ''))) { r.blob = new Blob([cut]); r.note = '복사기 헤더 512바이트를 뺀 뒤 적용했습니다.'; return r; }
    }
  } else if ((r.hit = best(r.crc, r.sha))) return r;
  r.done = TARGETS.find(t => t.result && t.result === r.crc);
  return r;
}

const outName = (file, t) => {
  if (t.g.platform === 'PS1' || t.g.platform === 'DOS') return file.name;
  const ext = (file.name.match(/\.[a-z0-9]{1,4}$/i) || [''])[0];
  return `${t.g.title} (한글${t.g.version ? ' ' + t.g.version : ''})${ext}`.replace(/[\\/:*?"<>|]/g, ' ');
};
async function save(name, blob) {
  const dl = await Promise.race([window.claude?.use ? window.claude.use('downloads') : null, new Promise(r => setTimeout(r, 4000, null))]);
  if (dl) return dl.save({ filename: name, data: blob });
  const a = document.createElement('a'), u = URL.createObjectURL(blob);
  a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 120000);
}
const facts = (file, r) => `<dl><dt>파일</dt><dd>${esc(file.name)}</dd><dt>크기</dt><dd>${file.size.toLocaleString()}바이트</dd><dt>CRC32</dt><dd>${r.crc}</dd>${r.sha ? `<dt>SHA-1</dt><dd>${r.sha}</dd>` : ''}${r.nes ? `<dt>헤더</dt><dd>${r.nes.head}<br>헤더 제외 CRC32 ${r.nes.crc}</dd>` : ''}</dl>`;

async function webpatch(file, page) {
  const me = ++job, box = $('#res'), live = () => me === job && box.isConnected;
  const say = t => { if (live()) box.innerHTML = `<div class="win box res">${t}</div>`; };
  const stop = () => { if (!live()) throw 0; };
  const bar = label => { let last = 0; return async p => { stop(); const n = Date.now(); if (n - last < 80) return; last = n; say(`<p>${label} ${Math.round(p * 100)}%</p><div class="gauge"><i style="width:${p * 100}%"></i></div>`); await new Promise(r => setTimeout(r)); }; };
  const gameLine = g => `<div class="hit"><img src="${shot(g)}" alt="" width="96" height="60"><div><small>${PLAT[g.platform]}</small><h3><a href="#g-${esc(g.id)}">${esc(g.title)}</a></h3></div></div>`;
  const finish = (name, out, top, note) => {
    say(`${top}<p class="ok">한글 패치를 적용했습니다.</p>${note ? `<p>${note}</p>` : ''}<button type="button" class="btn go" id="save">한글판 저장</button><p class="fine">${esc(name)} · ${out.blob.size.toLocaleString()}바이트 · CRC32 ${out.crc}</p><p id="saved" class="fine"></p>`);
    if (!live()) return;
    $('#save').onclick = async () => { try { await save(name, out.blob); if (live()) $('#saved').textContent = '저장을 시작했습니다. 내려받기 폴더를 확인해 주세요.'; } catch (e) { if (live()) $('#saved').textContent = '저장하지 못했습니다. 다시 눌러 주세요.'; } };
  };
  const manual = (r, lead) => {
    say(`${lead}${facts(file, r)}<details class="own"><summary>패치 파일을 직접 골라 적용하기</summary><p>가지고 계신 IPS, BPS, xdelta 파일을 이 원본에 적용합니다.</p><label class="btn" for="own">패치 파일 고르기</label><input class="sr" type="file" id="own" accept=".ips,.bps,.xdelta,.vcdiff"><p id="ownmsg" class="bad"></p></details>`);
    if (!live()) return;
    $('#own').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const p = await Patcher.bytes(f), out = await Patcher.apply(file, p);
        finish(file.name.replace(/(\.[a-z0-9]{1,4})?$/i, ' (한글)$1'), out, `<p>${esc(f.name)}</p>`, p[0] === 80 ? 'IPS는 원본이 맞는지 검사하지 못합니다. 실행해서 확인해 주세요.' : '');
      } catch (x) { if (live()) $('#ownmsg').textContent = x.known ? x.message : '패치를 적용하지 못했습니다.'; }
    };
  };
  try {
    say('<p>파일을 확인하고 있습니다.</p>');
    const r = await identify(file, bar('파일 확인 중')); stop();
    if (r.done) return say(`${gameLine(r.done.g)}<p class="ok">이미 한글 패치가 적용된 파일입니다.</p>`);
    if (!r.hit) return manual(r, `<p class="bad">등록된 게임 중에 이 파일과 일치하는 원본이 없습니다.</p><p>판본이나 헤더가 다르거나, 아직 준비되지 않은 게임입니다.</p>`);
    const t = r.hit, top = gameLine(t.g) + (page && page !== t.g ? '<p>이 페이지의 게임이 아니라 위 게임의 원본입니다.</p>' : '');
    if (!t.web) return manual(r, `${top}<p>이 게임의 올바른 원본입니다. ${t.g.file ? '웹패치는 지원하지 않으니 패치를 내려받아 적용해 주세요.' : '패치는 아직 공개 전입니다.'}</p>`);
    say(`${top}<p>패치를 불러오고 있습니다.</p>`);
    let p;
    try {
      const q = await fetch('files/' + encodeURIComponent(t.web)); if (!q.ok) throw 0;
      p = new Uint8Array(await q.arrayBuffer());
    } catch (e) { stop(); return say(`${top}<p class="bad">패치 파일을 불러오지 못했습니다.</p><p>${location.protocol === 'file:' ? '웹패치는 인터넷에 올린 사이트에서만 동작합니다.' : '잠시 뒤 다시 해 주세요.'}</p>`); }
    const out = await Patcher.apply(r.blob, p, bar('패치 적용 중')); stop();
    if (t.result && t.result !== out.crc) return say(`${top}<p class="bad">패치 결과가 예상과 다릅니다. 파일을 저장하지 않았습니다.</p>`);
    finish(outName(file, t), out, top, [r.note, t.g.platform === 'PS1' ? '파일 이름을 그대로 두었습니다. 원본과 다른 폴더에 저장하고, 그 폴더에 CUE 파일을 복사해 CUE로 실행하세요.' : t.g.platform === 'DOS' ? '게임 폴더의 복사본에서 같은 이름의 파일을 이것으로 바꾸세요.' : ''].filter(Boolean).join(' '));
  } catch (e) { if (live()) say(`<p class="bad">${e?.known ? esc(e.message) : '파일을 처리하지 못했습니다. 다시 골라 주세요.'}</p>`); }
}

/* ---------- 웹패치, 가이드, 소개 ---------- */
function pageTools() {
  const l = GAMES.filter(webReady);
  main.innerHTML = `<h1 class="title">웹패치</h1><p class="lead">가지고 계신 원본 파일을 넣으면 어떤 게임인지 찾아서 한글 패치를 바로 적용합니다. 파일은 전송되지 않고 이 브라우저 안에서만 처리합니다.</p><div class="cols"><div>
  <section>${patchBox()}</section>
  <section><h2>웹패치를 지원하는 게임</h2>${l.length ? l.map(g => `<div class="item"><a href="#g-${esc(g.id)}">${esc(g.title)}</a><span>${PLAT[g.platform]} · ${esc(g.version)}</span></div>`).join('') : '<p>아직 없습니다. 패치가 공개되면 이곳에 나옵니다.</p>'}</section></div>
  <aside><section><h2>직접 적용하기</h2><p>프로그램으로 적용하실 때 보는 기종별 안내입니다.</p>${Object.entries(PLAT).map(([k, n]) => `<div class="item"><span>${n}</span><a class="btn" href="#guide-${k.toLowerCase()}">보기</a></div>`).join('')}</section></aside></div>`;
  bindPatch(null);
}
function pageGuide() {
  const g = GUIDE[st.guide];
  main.innerHTML = `<div class="path"><a href="#home">홈</a> / ${WEB ? '<a href="#webpatch">웹패치</a> / ' : ''}적용 가이드</div><h1 class="title">패치 적용 가이드</h1><p>기종을 고르고 순서대로 따라 하세요. 원본은 항상 복사본을 만들어 두셔야 합니다.</p>
  <div class="tabs">${Object.entries(PLAT).map(([k, n]) => `<button type="button" class="btn" data-g="${k}" aria-pressed="${k === st.guide}">${n}</button>`).join('')}</div>
  <div class="cols"><div><section><h2>${PLAT[st.guide]} 패치 적용 순서</h2><ol class="steps">${g.steps.map((s, i) => `<li><b>${i + 1}</b><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('')}</ol></section></div>
  <aside><section><h2>패치 형식</h2><p>${g.format}</p></section><section><h2>준비할 원본</h2><p>${g.source}</p></section><section class="win box"><h2>가장 흔한 실패 원인</h2><p>${g.fail}</p></section></aside></div>`;
  $('.tabs').onclick = e => { const b = e.target.closest('[data-g]'); if (b) { st.guide = b.dataset.g; pageGuide(); $(`[data-g="${st.guide}"]`).focus(); } };
}
function pageAbout() {
  main.innerHTML = `<h1 class="title">소개</h1><p class="lead">${esc(SITE.name)}는 레트로 게임 한글 패치를 직접 만들어 모아 두는 개인 사이트입니다.</p><div class="cols"><div>
  <section><h2>배포 원칙</h2><p>패치 파일만 배포합니다. 롬, 디스크 이미지, 게임 실행 파일은 제공하지 않으며 구하는 방법도 안내하지 않습니다.</p><p style="margin-top:12px">직접 소유한 원본에만 적용해 주세요. 패치의 판매와, 패치를 적용한 게임 파일의 재배포를 금합니다.</p></section>
  <section><h2>권리자께</h2><p>이곳의 패치는 비공식이며 게임의 권리는 각 권리자에게 있습니다. 내려 달라고 요청하시면 확인 후 바로 내리겠습니다.</p></section></div>
  <aside><section class="win box"><h2>문의</h2><p>${esc(SITE.email || SOON)}</p></section></aside></div>`;
}

/* ---------- 주소에 맞는 화면 ---------- */
function route(first) {
  const h = location.hash.slice(1), g = h.startsWith('g-') && GAMES.find(x => 'g-' + x.id === h);
  const guide = h === 'guide' || h.startsWith('guide-');
  const pg = { patches: [pagePatches, '한글 패치'], ...(WEB && { webpatch: [pageTools, '웹패치'], tools: [pageTools, '웹패치'] }), about: [pageAbout, '소개'] }[h];
  $('#hero').hidden = !!(g || guide || pg);
  if (g) pageGame(g);
  else if (guide) { const k = h.slice(6).toUpperCase(); if (GUIDE[k]) st.guide = k; pageGuide(); }
  else if (pg) pg[0]();
  else pageHome();
  document.title = (g ? g.title + ' 한글 패치 - ' : guide ? '적용 가이드 - ' : pg ? pg[1] + ' - ' : '') + SITE.name;
  const cur = g ? 'patches' : guide ? (WEB ? 'webpatch' : 'guide') : h === 'tools' && WEB ? 'webpatch' : pg ? h : 'home';
  document.querySelectorAll('.top nav a').forEach(a => a.getAttribute('href') === '#' + cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (first !== true) { scrollTo({ top: 0, behavior: 'instant' }); main.focus({ preventScroll: true }); }
}
const toList = () => { if (location.hash === '#patches') route(); else location.hash = 'patches'; };
$('#mail').textContent = SITE.email || SOON;
$('#plats').innerHTML = Object.entries(PLAT).map(([k, n]) => `<button type="button" data-p="${k}">${n}<small>${GAMES.filter(g => g.platform === k).length}</small></button>`).join('');
$('#plats').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { st.p = b.dataset.p; st.q = ''; toList(); } };
$('#find').onsubmit = e => { e.preventDefault(); st.p = ''; st.q = $('#fq').value; $('#fq').value = ''; toList(); };
$('#navtool').href = WEB ? '#webpatch' : '#guide';
$('#navtool').textContent = WEB ? '웹패치' : '적용 가이드';
drawStats();
addEventListener('hashchange', route);
route(true);
loadCounts();
}
