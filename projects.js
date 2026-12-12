/* كود عرض المشروعات ولوحة تعديلها. البيانات في projects-data.js */
/* ---------------------- الكود (مش محتاج تعدّل فيه) ---------------------- */
(function () {
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var intl = function (n) { var d = String(n || '').replace(/\D/g, ''); if (d.indexOf('00') === 0) d = d.slice(2); else if (d[0] === '0') d = '20' + d.slice(1); return d; };

  var css = '\
.pj-h{font-size:18px;color:var(--wine,#5B0F13);margin:30px 0 12px}\
.pj-card{display:flex;align-items:center;gap:12px;width:100%;text-align:start;background:#FBF8EE;border:1.5px solid var(--line,#E0D5B8);border-radius:14px;padding:12px 14px;margin-bottom:10px;cursor:pointer;color:var(--ink,#2A1A18)}\
.pj-card img{width:56px;height:56px;border-radius:10px;object-fit:cover;flex:none}\
.pj-card b{display:block;font-size:16px;color:var(--wine,#5B0F13)}\
.pj-card small{display:block;font-size:13px;color:#6b5a50}\
.pj-card .pj-go{margin-inline-start:auto;color:var(--red,#A21D23);font-size:20px;flex:none}\
.pj-ov{position:fixed;inset:0;background:rgba(42,26,24,.72);z-index:80;display:flex;align-items:flex-end;justify-content:center}\
.pj-sh{background:var(--cream,#F4EEDC);width:100%;max-width:520px;max-height:92vh;overflow:auto;border-radius:24px 24px 0 0;padding:22px 20px 28px;position:relative}\
.pj-x{position:absolute;top:12px;inset-inline-start:12px;width:38px;height:38px;border-radius:50%;border:0;background:var(--red,#A21D23);color:var(--cream,#F4EEDC);font-size:20px;cursor:pointer;line-height:1}\
.pj-sh h2{font-size:24px;margin:30px 0 2px;color:var(--wine,#5B0F13)}\
.pj-tag{display:inline-block;font-size:13px;color:var(--red,#A21D23);font-weight:600;margin-bottom:12px}\
.pj-img{width:100%;max-height:200px;object-fit:cover;border-radius:12px;margin-bottom:12px}\
.pj-d{margin:0 0 14px;font-size:15px}\
.pj-f{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:15px;margin:0 0 16px}\
.pj-f dt{color:#6b5a50}.pj-f dd{margin:0;font-weight:600}\
.pj-map{width:100%;height:220px;border:0;border-radius:12px;margin-bottom:12px;background:#E9E0C6}\
.pj-sh .b{margin-bottom:10px}\
.pj-sh .b.map{border-color:var(--red,#A21D23);color:var(--red,#A21D23)}';

  function mapQuery(p) { return (p.lat != null && p.lng != null) ? p.lat + ',' + p.lng : [p.name, p.address, p.city].filter(Boolean).join(' ، '); }

  function openProject(p, d) {
    var q = mapQuery(p);
    var link = p.mapUrl || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q));
    var wa = intl(d.w || d.p);
    var msg = 'مرحباً ' + d.n + '، حابب أعرف تفاصيل أكتر عن مشروع ' + p.name;
    var facts = (p.facts || []).map(function (f) { return '<dt>' + E(f[0]) + '</dt><dd>' + E(f[1]) + '</dd>'; });
    if (p.address) facts.unshift('<dt>الموقع</dt><dd>' + E([p.address, p.city].filter(Boolean).join(' - ')) + '</dd>');
    var o = document.createElement('div');
    o.className = 'pj-ov';
    o.innerHTML = '<div class="pj-sh" role="dialog" aria-modal="true" aria-label="' + E(p.name) + '">' +
      '<button class="pj-x" type="button" aria-label="إغلاق">×</button>' +
      '<h2>' + E(p.name) + '</h2>' + (p.tag ? '<span class="pj-tag">' + E(p.tag) + '</span>' : '') +
      (p.img ? '<img class="pj-img" src="' + E(p.img) + '" alt="' + E(p.name) + '">' : '') +
      (p.desc ? '<p class="pj-d">' + E(p.desc) + '</p>' : '') +
      (facts.length ? '<dl class="pj-f">' + facts.join('') + '</dl>' : '') +
      '<iframe class="pj-map" title="موقع ' + E(p.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=16&hl=ar&output=embed"></iframe>' +
      '<a class="b map" href="' + E(link) + '" target="_blank" rel="noopener">افتح في خرائط جوجل</a>' +
      '<a class="b wa" href="https://wa.me/' + wa + '?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">اسأل عن المشروع على واتساب</a></div>';
    var prevOverflow = document.body.style.overflow;
    var close = function () { o.remove(); document.body.style.overflow = prevOverflow; document.removeEventListener('keydown', esc); };
    var esc = function (e) { if (e.key === 'Escape') close(); };
    o.onclick = function (e) { if (e.target === o) close(); };
    o.querySelector('.pj-x').onclick = close;
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    document.body.appendChild(o);
    o.querySelector('.pj-x').focus();
  }

  window.AGProjects = {
    mount: function (host, d) {
      var list = window.AG_PROJECTS || [];
      if (!host || !list.length) return;
      if (!document.getElementById('pj-css')) { var s = document.createElement('style'); s.id = 'pj-css'; s.textContent = css; document.head.appendChild(s); }
      host.innerHTML = '<h2 class="pj-h">مشروعات ' + E(d.c) + '</h2>';
      list.forEach(function (p) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'pj-card';
        b.innerHTML = (p.img ? '<img src="' + E(p.img) + '" alt="">' : '') +
          '<span><b>' + E(p.name) + '</b><small>' + E([p.tag, p.city].filter(Boolean).join(' - ')) + '</small></span><span class="pj-go" aria-hidden="true">‹</span>';
        b.onclick = function () { openProject(p, d); };
        host.appendChild(b);
      });
    }
  };

  /* ---------------------- لوحة تعديل المشروعات (للأدمن) ---------------------- */
  var css2 = '\
.pa h2{font-size:17px;margin:0 0 14px}\
.pa-row{display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line,#E0D5B8)}\
.pa-row b{flex:1;color:var(--wine,#5B0F13)}\
.pa textarea,.pj-sh textarea{width:100%;min-height:70px;padding:11px 12px;border:1.5px solid var(--line,#E0D5B8);background:#FBF8EE;border-radius:10px;margin-bottom:12px;color:var(--ink,#2A1A18);font:inherit}\
.pa-ed label{display:block}.pa-ed input{width:100%;padding:11px 12px;border:1.5px solid var(--line,#E0D5B8);background:#FBF8EE;border-radius:10px;margin-bottom:12px;color:var(--ink,#2A1A18);font:inherit}\
.pa details{margin:16px 0}.pa summary{cursor:pointer;font-weight:600;margin-bottom:10px}\
.pa-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}';

  function adminUI(host) {
    if (!host) return;
    if (!document.getElementById('pa-css')) { var st = document.createElement('style'); st.id = 'pa-css'; st.textContent = css + css2; document.head.appendChild(st); }
    var g_ = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
    var s_ = function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } };
    var J = function (k) { try { return JSON.parse(g_(k)); } catch (e) { return null; } };
    var list = JSON.parse(JSON.stringify(window.AG_PROJECTS || []));
    var m = location.hostname.match(/^([^.]+)\.github\.io$/);
    var gh = J('ag_gh') || { repo: m ? m[1] + '/' + (location.pathname.split('/')[1] || '') : '', branch: 'main', token: '' };
    host.className = 'pa panel';
    host.innerHTML = '<h2>مشروعات الشركة</h2><div id="pa-l"></div>' +
      '<button class="btn sm" type="button" id="pa-add">+ مشروع جديد</button>' +
      '<details' + (gh.token ? '' : ' open') + '><summary>إعدادات النشر على GitHub</summary>' +
      '<div class="pa-ed"><label for="pa-repo">اسم المستودع (اسمك/اسم-المستودع)</label><input id="pa-repo" dir="ltr" value="' + E(gh.repo) + '">' +
      '<label for="pa-br">الفرع (branch)</label><input id="pa-br" dir="ltr" value="' + E(gh.branch) + '">' +
      '<label for="pa-tk">الـ Token</label><input id="pa-tk" type="password" dir="ltr" autocomplete="off" value="' + E(gh.token) + '">' +
      '<p class="hint">من GitHub: Settings ← Developer settings ← Fine-grained tokens. اختار المستودع ده بس، وصلاحية Contents: Read and write. بيتحفظ على جهازك هو بس.</p></div></details>' +
      '<div class="pa-act"><button class="btn" type="button" id="pa-pub">حفظ ونشر على الموقع</button><button class="btn ghost" type="button" id="pa-copy">نسخ الكود (بديل)</button></div>' +
      '<p class="hint" id="pa-msg" role="status"></p>';
    var $ = function (id) { return host.querySelector('#' + id); };
    var msg = function (t) { $('pa-msg').textContent = t; };
    var code = function () {
      var h = '/* مشروعات الشركة — بيتكتب تلقائياً من لوحة الأدمن. الحقول: name, tag, city, address, lat, lng, mapUrl, img, desc, facts */\n';
      return h + 'window.AG_PROJECTS = ' + JSON.stringify(list, null, 2) + ';\n';
    };

    function draw() {
      var L = $('pa-l'); L.innerHTML = '';
      if (!list.length) L.innerHTML = '<p class="hint">مفيش مشروعات. ضيف أول مشروع.</p>';
      list.forEach(function (p, i) {
        var r = document.createElement('div'); r.className = 'pa-row';
        r.innerHTML = '<b>' + E(p.name) + '</b>';
        var add = function (t, fn, ghost) { var b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm' + (ghost ? ' ghost' : ''); b.textContent = t; b.onclick = fn; r.appendChild(b); };
        add('↑', function () { if (i > 0) { list.splice(i - 1, 0, list.splice(i, 1)[0]); draw(); } }, 1);
        add('↓', function () { if (i < list.length - 1) { list.splice(i + 1, 0, list.splice(i, 1)[0]); draw(); } }, 1);
        add('تعديل', function () { edit(i); });
        add('حذف', function () { if (confirm('حذف ' + p.name + '؟')) { list.splice(i, 1); draw(); } }, 1);
        L.appendChild(r);
      });
    }

    function edit(i) {
      var p = i == null ? { name: '', tag: 'مول تجاري', city: '', address: '', lat: null, lng: null, mapUrl: '', img: '', desc: '', facts: [] } : list[i];
      var o = document.createElement('div'); o.className = 'pj-ov';
      var f = function (id, label, val, ltr) { return '<label for="pe-' + id + '">' + label + '</label><input id="pe-' + id + '"' + (ltr ? ' dir="ltr"' : '') + ' value="' + E(val) + '">'; };
      o.innerHTML = '<div class="pj-sh pa-ed" role="dialog" aria-modal="true" aria-label="بيانات المشروع"><button class="pj-x" type="button" aria-label="إغلاق">×</button><h2>' + (i == null ? 'مشروع جديد' : 'تعديل المشروع') + '</h2>' +
        f('name', 'اسم المشروع', p.name) + f('tag', 'نوع المشروع', p.tag) + f('city', 'المدينة', p.city) + f('address', 'وصف الموقع', p.address) +
        '<div class="row">' + '<div>' + f('lat', 'خط العرض (lat)', p.lat == null ? '' : p.lat, 1) + '</div><div>' + f('lng', 'خط الطول (lng)', p.lng == null ? '' : p.lng, 1) + '</div></div>' +
        f('map', 'رابط جوجل ماب', p.mapUrl, 1) + f('img', 'رابط صورة (اختياري)', p.img, 1) +
        '<label for="pe-desc">نبذة (اختياري)</label><textarea id="pe-desc">' + E(p.desc) + '</textarea>' +
        '<label for="pe-facts">معلومات إضافية، سطر لكل معلومة بالشكل: العنوان: القيمة</label><textarea id="pe-facts">' + E((p.facts || []).map(function (x) { return x[0] + ': ' + x[1]; }).join('\n')) + '</textarea>' +
        '<button class="btn" type="button" id="pe-ok">حفظ</button></div>';
      var q = function (id) { return o.querySelector('#pe-' + id); };
      var close = function () { o.remove(); };
      o.querySelector('.pj-x').onclick = close;
      o.onclick = function (e) { if (e.target === o) close(); };
      q('ok').onclick = function () {
        var name = q('name').value.trim();
        if (!name) { alert('اكتب اسم المشروع'); return; }
        var num = function (v) { v = v.trim().replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; }).replace(',', '.'); return v === '' || isNaN(+v) ? null : +v; };
        var facts = q('facts').value.split('\n').map(function (l) { var k = l.indexOf(':'); return k > 0 ? [l.slice(0, k).trim(), l.slice(k + 1).trim()] : null; }).filter(Boolean);
        var np = { name: name, tag: q('tag').value.trim(), city: q('city').value.trim(), address: q('address').value.trim(), lat: num(q('lat').value), lng: num(q('lng').value), mapUrl: q('map').value.trim(), img: q('img').value.trim(), desc: q('desc').value.trim(), facts: facts };
        if (i == null) list.push(np); else list[i] = np;
        close(); draw(); msg('تم التعديل هنا. دوس «حفظ ونشر» عشان يظهر للعملاء.');
      };
      document.body.appendChild(o);
      q('name').focus();
    }

    $('pa-add').onclick = function () { edit(null); };
    $('pa-copy').onclick = function () {
      var t = code();
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { msg('اتنسخ. الصقه جوه ملف projects-data.js على GitHub واعمل Commit.'); }, function () { msg('النسخ مش متاح في المتصفح ده.'); });
    };
    $('pa-pub').onclick = function () {
      var g = { repo: $('pa-repo').value.trim(), branch: $('pa-br').value.trim() || 'main', token: $('pa-tk').value.trim() };
      if (!/^[^\/\s]+\/[^\/\s]+$/.test(g.repo) || !g.token) { msg('كمّل اسم المستودع والـ Token في إعدادات النشر.'); return; }
      s_('ag_gh', JSON.stringify(g));
      var api = 'https://api.github.com/repos/' + g.repo + '/contents/projects-data.js';
      var H = { Authorization: 'Bearer ' + g.token, Accept: 'application/vnd.github+json' };
      var btn = $('pa-pub'); btn.disabled = true; msg('جاري النشر...');
      var fail = function (r) { throw new Error(r.status === 401 || r.status === 403 ? 'الـ Token غلط أو من غير صلاحية Contents: Read and write.' : r.status === 404 ? 'المستودع أو الفرع غير موجود. راجع الاسم.' : 'خطأ من GitHub (' + r.status + ').'); };
      fetch(api + '?ref=' + encodeURIComponent(g.branch), { headers: H }).then(function (r) {
        if (r.status === 404) return null; if (!r.ok) fail(r); return r.json();
      }).then(function (cur) {
        var body = { message: 'Update projects from admin', content: btoa(unescape(encodeURIComponent(code()))), branch: g.branch };
        if (cur && cur.sha) body.sha = cur.sha;
        return fetch(api, { method: 'PUT', headers: H, body: JSON.stringify(body) });
      }).then(function (r) {
        if (!r.ok) fail(r);
        s_('ag_pj_last', JSON.stringify({ t: Date.now(), list: list }));
        msg('اتنشر. التغيير بيظهر للعملاء خلال دقيقة أو اتنين.');
      }).catch(function (e) { msg(e.message && e.message.indexOf('GitHub') < 0 && e.name !== 'Error' ? 'مفيش اتصال بالإنترنت.' : e.message || 'فشل النشر.'); })
        .then(function () { btn.disabled = false; });
    };
    draw();
  }
  window.AGProjects.admin = adminUI;
})();
