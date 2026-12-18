/* Workbench — bug bounty program workbench. Vanilla JS, no dependencies, state in localStorage. */
(function () {
  'use strict';

  var D = window.WBData, C = window.CVSS;
  var KEY = 'bbw.v1', AKEY = 'bbw.gemini';
  var state = load();
  var ui = { tab: 'program', open: {}, out: {}, outOpen: {}, recon: {}, notesOpen: {}, sheet: null, repId: null, filter: 'all', q: '', aiBusy: false, aiOut: '', aiTarget: null, undo: null };

  /* ---------- helpers ---------- */
  function uid(p) { return p + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function el(id) { return document.getElementById(id); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  /* ---------- state ---------- */
  function blank() { return { version: 1, activeId: null, programs: [], findings: [] }; }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var s = JSON.parse(raw);
      if (!s || !Array.isArray(s.programs)) return blank();
      s.findings = s.findings || [];
      return s;
    } catch (e) { return blank(); }
  }
  var saveT = null;
  function save() {
    var t = el('save-state');
    if (t) { t.textContent = 'Saving'; t.classList.add('busy'); }
    clearTimeout(saveT);
    saveT = setTimeout(function () {
      try {
        localStorage.setItem(KEY, JSON.stringify(state));
        if (t) { t.textContent = 'Saved'; t.classList.remove('busy'); }
      } catch (e) {
        if (t) { t.textContent = 'Not saved'; t.classList.remove('busy'); }
        toast('This browser refused to save. Export a backup before closing.');
      }
    }, 220);
  }
  function prog() {
    for (var i = 0; i < state.programs.length; i++) if (state.programs[i].id === state.activeId) return state.programs[i];
    return null;
  }
  function findingsOf(pid) { return state.findings.filter(function (f) { return f.programId === pid; }); }
  function findById(id) { for (var i = 0; i < state.findings.length; i++) if (state.findings[i].id === id) return state.findings[i]; return null; }
  function assetById(p, id) { if (!p) return null; for (var i = 0; i < p.assets.length; i++) if (p.assets[i].id === id) return p.assets[i]; return null; }

  function checksFor(type) { return (D.CHECKS[type] || D.CHECKS.other).slice(); }
  function assetStats(a) {
    var list = checksFor(a.type), done = 0, findings = 0;
    list.forEach(function (c) {
      var st = a.checks[c.id] && a.checks[c.id].s;
      if (st && st !== 'todo' && st !== 'testing') done++;
      if (st === 'finding') findings++;
    });
    return { total: list.length, done: done, findings: findings, pct: list.length ? Math.round(done / list.length * 100) : 0 };
  }
  function progStats(p) {
    if (!p) return { assets: 0, done: 0, total: 0, pct: 0, findings: 0, submitted: 0, rules: 0 };
    var done = 0, total = 0;
    p.assets.forEach(function (a) { var s = assetStats(a); done += s.done; total += s.total; });
    var fs = findingsOf(p.id);
    return {
      assets: p.assets.length, done: done, total: total,
      pct: total ? Math.round(done / total * 100) : 0,
      findings: fs.length,
      submitted: fs.filter(function (f) { return f.status === 'submitted' || f.status === 'triaged' || f.status === 'resolved'; }).length,
      rules: D.POLICY_RULES.filter(function (r) { return p.rules && p.rules[r.id]; }).length
    };
  }

  /* ---------- scope parsing ---------- */
  var OUT_RE = /(out[\s-]?of[\s-]?scope|not in scope|excluded|out[\s-]?of[\s-]?bounds|do not test|don'?t test)/i;
  var IN_RE = /^\W*(in[\s-]?scope|scope|assets|targets|program assets)\b/i;

  function classify(raw) {
    var s = String(raw || '').trim();
    if (/^\*\./.test(s)) return 'wildcard';
    if (/(github\.com|gitlab\.com|bitbucket\.org|source code|repository|open source)/i.test(s)) return 'source';
    if (/^https?:\/\//i.test(s)) {
      var u;
      try { u = new URL(s.replace(/\*/g, 'x')); } catch (e) { return 'web'; }
      var host = u.hostname.toLowerCase(), path = u.pathname.toLowerCase();
      if (/^api[.\-]/.test(host) || /(^|\/)api(\/|$)/.test(path) || /graphql/.test(path)) return 'api';
      return 'web';
    }
    if (/\b(ios|android|app store|play store|apk\b|ipa\b|testflight)\b/i.test(s)) return 'mobile';
    if (/(github\.com|gitlab\.com|bitbucket\.org|source code|repository|open source)/i.test(s)) return 'source';
    if (/^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/.test(s)) return 'host';
    if (/(\bdns\b|\bzone\b|nameserver|\bcname\b|\btxt record\b)/i.test(s)) return 'domain';
    if (/^(windows|macos|linux)\b|desktop app|\.exe\b|\.dmg\b|\.msi\b/i.test(s)) return 'desktop';
    if (/^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/i.test(s)) return 'web';
    if (/(\bip\b|host|server|cidr|range)/i.test(s)) return 'host';
    return 'other';
  }

  function extractToken(line) {
    var m = line.match(/https?:\/\/[^\s,;)]+/i);
    if (m) return { raw: m[0].replace(/[.,;]+$/, ''), note: line.replace(m[0], '').replace(/^[\s\-–:|]+|[\s\-–:|]+$/g, '') };
    m = line.match(/(\*\.)?[a-z0-9][a-z0-9._-]*\.[a-z]{2,}(\/\S*)?/i);
    if (m) return { raw: m[0].replace(/[.,;]+$/, ''), note: line.replace(m[0], '').replace(/^[\s\-–:|]+|[\s\-–:|]+$/g, '') };
    m = line.match(/(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?/);
    if (m) return { raw: m[0], note: line.replace(m[0], '').replace(/^[\s\-–:|]+|[\s\-–:|]+$/g, '') };
    return { raw: line, note: '' };
  }

  function parseScope(text) {
    var inList = [], outList = [], mode = 'in';
    String(text || '').split(/\r?\n/).forEach(function (line) {
      var l = line.trim();
      if (!l) return;
      if (OUT_RE.test(l) && l.length < 90) { mode = 'out'; return; }
      if (IN_RE.test(l) && l.length < 60 && mode === 'out') { mode = 'in'; return; }
      l = l.replace(/^[\s>•‣▪+–—]+/, '').replace(/^\*\s+/, '').replace(/^\*\*(.+)\*\*$/, '$1').replace(/^\d+[.)]\s+/, '').replace(/^\[[ xX]\]\s*/, '').trim();
      if (!l || l.length > 400) return;
      if (/^[#=~-]{3,}$/.test(l)) return;
      var tok = extractToken(l);
      if (!tok.raw || tok.raw.length < 3) return;
      var item = { raw: tok.raw, note: tok.note, type: classify(tok.raw) };
      (mode === 'out' ? outList : inList).push(item);
    });
    var seen = {};
    inList = inList.filter(function (a) { if (seen[a.raw.toLowerCase()]) return false; seen[a.raw.toLowerCase()] = 1; return true; });
    var seen2 = {};
    outList = outList.filter(function (a) { if (seen2[a.raw.toLowerCase()]) return false; seen2[a.raw.toLowerCase()] = 1; return true; });
    return { assets: inList, out: outList };
  }

  function detectPlatform(url) {
    var u = String(url || '').toLowerCase();
    if (u.indexOf('hackerone.com') > -1) return 'HackerOne';
    if (u.indexOf('bugcrowd.com') > -1) return 'Bugcrowd';
    if (u.indexOf('intigriti.com') > -1) return 'Intigriti';
    if (u.indexOf('yeswehack.com') > -1) return 'YesWeHack';
    if (u.indexOf('huntr') > -1) return 'huntr';
    if (u.indexOf('immunefi.com') > -1) return 'Immunefi';
    if (u.indexOf('openbugbounty') > -1) return 'Open Bug Bounty';
    if (u.indexOf('synack') > -1) return 'Synack';
    if (u.indexOf('federacy') > -1) return 'Federacy';
    if (!u) return '';
    return 'Direct';
  }

  /* ---------- programs ---------- */
  function createProgram(name, url, scopeText) {
    var p = {
      id: uid('p_'), name: name || 'Untitled program', url: url || '', platform: detectPlatform(url),
      scopeText: scopeText || '', outText: '', notes: '', assets: [], rules: {},
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };
    state.programs.unshift(p);
    state.activeId = p.id;
    save();
    return p;
  }

  function buildAssets(p) {
    var parsed = parseScope(p.scopeText);
    var existing = {};
    p.assets.forEach(function (a) { existing[a.raw.toLowerCase()] = a; });
    var added = 0, kept = 0;
    parsed.assets.forEach(function (item) {
      var key = item.raw.toLowerCase();
      if (existing[key]) { kept++; return; }
      p.assets.push({ id: uid('a_'), raw: item.raw, type: item.type, note: item.note || '', checks: {}, createdAt: new Date().toISOString() });
      added++;
    });
    p.outList = parsed.out;
    p.updatedAt = new Date().toISOString();
    return { added: added, kept: kept, out: parsed.out.length };
  }

  function setStatus(a, checkId, s) {
    a.checks[checkId] = a.checks[checkId] || {};
    a.checks[checkId].s = s;
    save();
  }
  function setNote(a, checkId, text) {
    a.checks[checkId] = a.checks[checkId] || {};
    a.checks[checkId].note = text;
    save();
  }

  /* ---------- shared chrome ---------- */
  function toast(msg) {
    var t = el('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.hidden = true; }, 2600);
  }

  function localize() {
    if (!window.WBI18N) return;
    if (location.search.indexOf('noloc=1') > -1) return;
    WBI18N.localize(document.body);
    var lb = document.querySelectorAll('.langs button');
    Array.prototype.forEach.call(lb, function (b) {
      b.classList.toggle('on', b.getAttribute('data-lang') === WBI18N.current());
    });
  }

  function renderChrome() {
    var sel = el('program-select');
    if (!state.programs.length) {
      sel.innerHTML = '<option value="">No program yet</option>';
      sel.disabled = true;
    } else {
      sel.disabled = false;
      sel.innerHTML = state.programs.map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (p.id === state.activeId ? ' selected' : '') + '>' + esc(p.name) + '</option>';
      }).join('');
    }
    var p = prog(), st = progStats(p);
    var counts = { program: '', scope: st.assets ? String(st.assets) : '', findings: st.findings ? String(st.findings) : '', report: '' };
    Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (b) {
      var t = b.getAttribute('data-tab');
      b.classList.toggle('on', t === ui.tab);
      var badge = b.querySelector('.count');
      if (counts[t]) {
        if (!badge) { badge = document.createElement('span'); badge.className = 'count'; b.appendChild(badge); }
        badge.textContent = counts[t];
      } else if (badge) badge.remove();
    });
  }

  function sevPill(band) { return '<span class="sev" data-b="' + band + '">' + band + '</span>'; }

  function render() {
    renderChrome();
    var p = prog();
    var v = el('view');
    if (!p) { v.innerHTML = viewEmpty(); return; }
    if (ui.tab === 'program') v.innerHTML = viewProgram(p);
    else if (ui.tab === 'scope') v.innerHTML = viewScope(p);
    else if (ui.tab === 'findings') v.innerHTML = viewFindings(p);
    else v.innerHTML = viewReport(p);
    renderSheet();
    localize();
  }

  /* ---------- empty state ---------- */
  function viewEmpty() {
    return '' +
      '<section class="hero">' +
      '<h2>Turn a scope list into a plan you can work.</h2>' +
      '<p>Paste a bug bounty program link and its scope. Workbench breaks the scope into assets, gives each asset type the tests that matter, tracks what you tried, and writes the report when you find something.</p>' +
      '<div class="hero-actions">' +
      '<button type="button" class="btn primary" data-act="new-program">Add a program</button>' +
      '<button type="button" class="btn" data-act="demo">Load a demo program</button>' +
      '</div>' +
      '<div class="steps">' +
      '<div class="step"><i>1</i><b>Paste the scope</b><span>One asset per line, straight from the program page. Workbench sorts them into web, API, mobile, DNS and the rest.</span></div>' +
      '<div class="step"><i>2</i><b>Work the checklist</b><span>Each asset gets the tests that fit its type, with a short note on how to approach each one.</span></div>' +
      '<div class="step"><i>3</i><b>Write the report</b><span>Log the finding, score it with CVSS, and generate a writeup you can paste into the submission form.</span></div>' +
      '</div>' +
      '<p class="hint" style="margin-top:22px">Everything stays in this browser. Nothing is uploaded, and Workbench never touches an asset.</p>' +
      '</section>';
  }

  /* ---------- program tab ---------- */
  function viewProgram(p) {
    var st = progStats(p);
    var parsed = parseScope(p.scopeText);
    var byType = {};
    parsed.assets.forEach(function (a) { byType[a.type] = (byType[a.type] || 0) + 1; });
    var chips = Object.keys(byType).map(function (t) {
      var ty = D.ASSET_TYPES[t] || D.ASSET_TYPES.other;
      return '<span class="pill" style="color:' + ty.color + ';border-color:' + ty.color + '33;background:' + ty.color + '14">' + esc(ty.label) + ' · ' + byType[t] + '</span>';
    }).join('');

    return '' +
      '<div class="stats">' +
        '<div class="stat"><b>' + st.assets + '</b><span>Assets</span></div>' +
        '<div class="stat"><b>' + st.pct + '%</b><span>Checklist done</span></div>' +
        '<div class="stat"><b>' + st.findings + '</b><span>Findings</span></div>' +
        '<div class="stat"><b>' + st.rules + '/' + D.POLICY_RULES.length + '</b><span>Rules read</span></div>' +
      '</div>' +

      '<section class="card">' +
        '<div class="card-h"><div><h2>Program</h2><p>Where the scope lives. The link is for you, Workbench does not open it.</p></div>' +
          '<button type="button" class="btn sm" data-act="new-program">New program</button></div>' +
        '<div class="form-grid">' +
          '<label class="f"><span>Program name</span><input class="inp" data-f="name" value="' + esc(p.name) + '" placeholder="Anthropic" autocomplete="off"></label>' +
          '<label class="f"><span>Program link</span><input class="inp" data-f="url" value="' + esc(p.url) + '" placeholder="https://hackerone.com/program-name" autocomplete="off" inputmode="url"></label>' +
        '</div>' +
        '<div class="plat">' +
          (p.platform ? '<span class="dot"></span><span>Detected platform: <b style="color:var(--text)">' + esc(p.platform) + '</b></span>' : '<span class="dim">Paste the program URL and the platform is detected for you.</span>') +
        '</div>' +
      '</section>' +

      '<section class="card">' +
        '<div class="card-h"><div><h2>Scope</h2><p>Copy the in-scope list from the policy page. One asset per line; an “out of scope” heading is picked up too.</p></div></div>' +
        '<label class="f"><span>Scope list</span><textarea class="ta" data-f="scopeText" rows="7" placeholder="*.example.com\nhttps://app.example.com\napi.example.com\nExample iOS app (App Store)\n\nOut of scope:\nstatus.example.com\n*.blog.example.com">' + esc(p.scopeText) + '</textarea></label>' +
        '<div class="row" style="margin-top:10px">' +
          '<button type="button" class="btn primary" data-act="build">Build the plan</button>' +
          '<span class="hint" style="margin:0">' + (parsed.assets.length ? parsed.assets.length + ' in scope · ' + parsed.out.length + ' out of scope detected' : 'Nothing parsed yet') + '</span>' +
        '</div>' +
        (chips ? '<div class="row" style="margin-top:12px">' + chips + '</div>' : '') +
        (parsed.out.length ? '<div style="margin-top:14px"><div class="cat-h">Out of scope — never touch</div><div class="row">' +
          parsed.out.map(function (o) { return '<span class="pill" style="color:#ff8fa1;border-color:#4a2029;background:#1c0f13">' + esc(o.raw) + '</span>'; }).join('') + '</div></div>' : '') +
        '<label class="f" style="margin-top:16px"><span>Policy notes for yourself</span><textarea class="ta" data-f="notes" rows="3" placeholder="Banned tools, rate limits, the excluded bug classes, how to submit, the triage contact.">' + esc(p.notes || '') + '</textarea></label>' +
      '</section>' +

      '<section class="card">' +
        '<div class="card-h"><div><h2>Rules before you test</h2><p>Tick these once per program. They are the difference between a paid report and a banned account.</p></div>' +
        '<span class="pill" style="color:var(--accent);border-color:#1d4a34;background:#0b1a13">' + st.rules + '/' + D.POLICY_RULES.length + '</span></div>' +
        '<div>' + D.POLICY_RULES.map(function (r) {
          var on = !!(p.rules && p.rules[r.id]);
          return '<label class="rule"><input type="checkbox" data-rule="' + r.id + '"' + (on ? ' checked' : '') + '><div><b>' + esc(r.t) + '</b><span>' + esc(r.d) + '</span></div></label>';
        }).join('') + '</div>' +
      '</section>';
  }

  /* ---------- scope tab ---------- */
  function viewScope(p) {
    var st = progStats(p);
    var untested = 0;
    p.assets.forEach(function (a) { var s = assetStats(a); untested += (s.total - s.done); });

    if (!p.assets.length) {
      return '<div class="stats">' +
          '<div class="stat"><b>0</b><span>Assets</span></div><div class="stat"><b>0%</b><span>Checklist done</span></div>' +
          '<div class="stat"><b>0</b><span>Findings</span></div><div class="stat"><b>0</b><span>Left to test</span></div></div>' +
        '<div class="empty"><b>No assets yet</b>Paste the scope on the Program tab and press “Build the plan”.</div>';
    }

    var q = ui.q.toLowerCase();
    var list = p.assets.filter(function (a) {
      if (q && a.raw.toLowerCase().indexOf(q) === -1 && (a.note || '').toLowerCase().indexOf(q) === -1) return false;
      if (ui.filter === 'all') return true;
      var s = assetStats(a);
      if (ui.filter === 'todo') return s.done < s.total;
      if (ui.filter === 'finding') return s.findings > 0;
      if (ui.filter === 'done') return s.done === s.total;
      return true;
    });

    return '' +
      '<div class="stats">' +
        '<div class="stat"><b>' + st.assets + '</b><span>Assets</span></div>' +
        '<div class="stat"><b>' + st.pct + '%</b><span>Checklist done</span></div>' +
        '<div class="stat"><b>' + st.findings + '</b><span>Findings</span></div>' +
        '<div class="stat"><b>' + untested + '</b><span>Left to test</span></div>' +
      '</div>' +
      '<div class="row" style="margin-bottom:12px">' +
        '<input class="inp" id="scope-q" style="max-width:260px" placeholder="Filter assets" value="' + esc(ui.q) + '" autocomplete="off">' +
        '<select class="select" id="scope-filter" style="max-width:180px">' +
          ['all|All assets', 'todo|Not finished', 'finding|Has findings', 'done|Finished'].map(function (o) {
            var kv = o.split('|');
            return '<option value="' + kv[0] + '"' + (ui.filter === kv[0] ? ' selected' : '') + '>' + kv[1] + '</option>';
          }).join('') +
        '</select>' +
        '<div class="spacer"></div>' +
        '<button type="button" class="btn sm" data-act="expand-all">Expand all</button>' +
        '<button type="button" class="btn sm" data-act="collapse-all">Collapse</button>' +
      '</div>' +
      (list.length ? list.map(assetCard).join('') : '<div class="empty"><b>Nothing matches</b>Clear the filter to see every asset.</div>');
  }

  function reconSection(a) {
    var st = ui.recon[a.id] || { lines: [], state: 'idle' };
    return '<div class="sect"><div class="sect-b" id="recon-body-' + a.id + '">' +
      '<div class="row" style="justify-content:space-between;align-items:flex-start">' +
        '<div style="min-width:0"><div class="cmd-t">Checks that run in this tab</div>' +
        '<div class="cmd-look">Certificate transparency (crt.sh, hostsearch as fallback), DNS and CNAME resolution (dns.google) and takeover fingerprinting. Public APIs, no install, nothing leaves this tab.</div></div>' +
        '<button type="button" class="btn primary sm" data-recon="' + a.id + '"' + (st.state === 'running' ? ' disabled' : '') + '>' + (st.state === 'running' ? 'Running…' : 'Run checks') + '</button>' +
      '</div>' +
      '<div class="recon-log" id="recon-' + a.id + '"' + (st.lines.length ? '' : ' hidden') + '>' + st.lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('') + '</div>' +
      '<div class="cmd-look" style="margin-top:8px">Everything in the command sheet below runs on your machine, not here: subfinder, httpx, ffuf, nuclei, nmap.</div>' +
      '</div></div>';
  }

  var PHASES = [
    ['passive', 'Passive', 'Reads public data. Safe to run.'],
    ['active', 'Active', 'Sends probes to the target. Only if the policy allows it.'],
    ['intrusive', 'Intrusive', 'Can change data or draw attention. Confirm the policy first.']
  ];

  function commandSection(a) {
    var cmds = (D.COMMANDS[a.type] || D.COMMANDS.other);
    var body = PHASES.map(function (ph) {
      var items = cmds.filter(function (c) { return c.ph === ph[0]; });
      if (!items.length) return '';
      return '<div class="cat"><div class="cat-h">' + ph[1] + '<span style="font-weight:500;letter-spacing:0;text-transform:none;color:var(--dim)">· ' + esc(ph[2]) + '</span></div>' +
        items.map(function (c, i) {
          var id = a.id + ':' + ph[0] + ':' + i;
          return '<div class="cmd"><div class="cmd-t">' + esc(c.t) + '</div>' +
            '<div class="cmd-row"><code class="cmd-code" id="cmd-' + id + '">' + esc(c.cmd) + '</code>' +
            '<button type="button" class="btn sm" data-copy-cmd="' + esc(c.cmd) + '">Copy</button></div>' +
            '<div class="cmd-look">Look for: ' + esc(c.look) + '</div></div>';
        }).join('') + '</div>';
    }).join('');
    return '<details class="sect"><summary>Commands to run<em>' + cmds.length + '</em></summary><div class="sect-b">' +
      '<p class="hint" style="margin-bottom:10px">Run these on your own machine. TARGET is this asset: <code class="k">' + esc(a.raw) + '</code>. Passive first, always.</p>' +
      body + '</div></details>';
  }

  function parserSection(a) {
    var cands = a.cands || [];
    var open = cands.filter(function (c) { return c.status === 'new'; });
    return '<details class="sect"' + (ui.outOpen[a.id] ? ' open' : '') + '><summary>Paste tool output<em>' + (open.length ? open.length : '') + '</em></summary><div class="sect-b">' +
      '<p class="hint" style="margin-bottom:10px">Paste the raw output of any command above. It reads subdomains, live hosts, takeover pages, exposed paths, open ports and nuclei hits into candidate leads. Nothing leaves this browser.</p>' +
      '<textarea class="ta mono" data-out="' + a.id + '" rows="5" placeholder="https://dev.example.com [200] [Dev portal]&#10;/admin [Status: 200, Size: 1204]&#10;[CVE-2021-44228] [http] [critical] https://app.example.com/api">' + esc(ui.out[a.id] || '') + '</textarea>' +
      '<div class="row" style="margin-top:8px"><button type="button" class="btn primary sm" data-parse="' + a.id + '">Read the output</button>' +
      (cands.length ? '<button type="button" class="btn sm ghost" data-clear-cands="' + a.id + '">Clear leads</button>' : '') +
      '<span class="hint" style="margin:0">' + (cands.length ? cands.length + ' leads · ' + open.length + ' waiting' : '') + '</span></div>' +
      (cands.length ? '<div class="cands">' + cands.map(function (c) {
        return '<div class="cand' + (c.status !== 'new' ? ' done' : '') + '">' +
          '<span class="pill" data-kind="' + c.kind + '">' + c.kind + '</span>' +
          '<div class="cand-main"><div class="cand-v">' + esc(c.value) + '</div>' + (c.detail ? '<div class="cand-d">' + esc(c.detail) + '</div>' : '') + '</div>' +
          (c.status === 'new'
            ? '<button type="button" class="btn sm" data-accept-cand="' + a.id + '|' + c.id + '">Accept</button><button type="button" class="btn sm ghost" data-dismiss-cand="' + a.id + '|' + c.id + '">Dismiss</button>'
            : '<span class="dim" style="font-size:11.5px">' + (c.status === 'accepted' ? 'in findings' : 'dismissed') + '</span>') +
        '</div>';
      }).join('') + '</div>' : '') +
      '</div></details>';
  }

  function assetCard(a) {
    var ty = D.ASSET_TYPES[a.type] || D.ASSET_TYPES.other;
    var s = assetStats(a);
    var open = !!ui.open[a.id];
    var body = '';

    if (open) {
      var list = checksFor(a.type), cats = [], groups = {};
      list.forEach(function (c) { if (!groups[c.cat]) { groups[c.cat] = []; cats.push(c.cat); } groups[c.cat].push(c); });
      body = '<div class="asset-body">' +
        '<div class="row" style="padding:12px 0 4px">' +
          '<label class="f" style="flex:1;min-width:180px;margin:0"><span>Asset type</span>' +
            '<select class="select" data-atype="' + a.id + '">' +
              Object.keys(D.ASSET_TYPES).map(function (k) {
                return '<option value="' + k + '"' + (a.type === k ? ' selected' : '') + '>' + esc(D.ASSET_TYPES[k].label) + '</option>';
              }).join('') +
            '</select></label>' +
          '<label class="f" style="flex:2;min-width:200px;margin:0"><span>Note about this asset</span>' +
            '<input class="inp" data-anote="' + a.id + '" value="' + esc(a.note || '') + '" placeholder="Where it sits, what it is for, login you have" autocomplete="off"></label>' +
          '<button type="button" class="btn sm danger" data-del-asset="' + a.id + '" style="align-self:flex-end">Remove</button>' +
        '</div>' +
        reconSection(a) + commandSection(a) + parserSection(a) +
        cats.map(function (cat) {
          var items = groups[cat];
          var done = items.filter(function (c) { var st = a.checks[c.id] && a.checks[c.id].s; return st && st !== 'todo' && st !== 'testing'; }).length;
          return '<div class="cat"><div class="cat-h">' + esc(cat) +
            '<div class="bar"><i style="width:' + Math.round(done / items.length * 100) + '%"></i></div>' +
            '<span style="color:var(--dim);font-weight:600">' + done + '/' + items.length + '</span></div>' +
            items.map(function (c) { return checkRow(a, c); }).join('') + '</div>';
        }).join('') +
        '</div>';
    }

    return '<article class="asset' + (open ? ' open' : '') + '" data-asset-card="' + a.id + '">' +
      '<div class="asset-h" data-toggle="' + a.id + '">' +
        '<span class="pill" style="color:' + ty.color + ';border-color:' + ty.color + '33;background:' + ty.color + '14;font-family:var(--mono);letter-spacing:.04em">' + esc(ty.short) + '</span>' +
        '<div class="asset-id">' +
          '<div class="asset-raw">' + esc(a.raw) + '</div>' +
          '<div class="asset-meta">' + esc(ty.label) + (a.note ? ' · ' + esc(a.note) : '') +
            (s.findings ? ' · <span style="color:#ff8fa1">' + s.findings + ' finding' + (s.findings > 1 ? 's' : '') + '</span>' : '') + '</div>' +
        '</div>' +
        '<div class="asset-prog"><div class="bar"><i style="width:' + s.pct + '%"></i></div><span>' + s.done + '/' + s.total + '</span></div>' +
        '<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</div>' + body + '</article>';
  }

  function checkRow(a, c) {
    var st = (a.checks[c.id] && a.checks[c.id].s) || 'todo';
    var note = (a.checks[c.id] && a.checks[c.id].note) || '';
    var nk = a.id + ':' + c.id;
    var noteOpen = !!ui.notesOpen[nk] || !!note;
    return '<div class="chk">' +
      '<div><div class="chk-t">' + esc(c.t) + '</div><div class="chk-h">' + esc(c.h) + '</div></div>' +
      '<div class="chk-ctl">' +
        '<select class="st" data-s="' + st + '" data-check="' + a.id + '|' + c.id + '" aria-label="Status for ' + esc(c.t) + '">' +
          D.STATUSES.map(function (o) { return '<option value="' + o.id + '"' + (st === o.id ? ' selected' : '') + '>' + o.label + '</option>'; }).join('') +
        '</select>' +
        '<button type="button" class="notebtn" data-note="' + nk + '">' + (note ? 'Note ✓' : '+ note') + '</button>' +
      '</div>' +
      (noteOpen ? '<div class="chk-note"><textarea class="ta" data-noteval="' + a.id + '|' + c.id + '" placeholder="What you tried, what came back, the request that mattered.">' + esc(note) + '</textarea></div>' : '') +
      '</div>';
  }

  /* ---------- findings ---------- */
  var FSTATUS = [
    { id: 'draft', label: 'Draft' },
    { id: 'ready', label: 'Ready to submit' },
    { id: 'submitted', label: 'Submitted' },
    { id: 'triaged', label: 'Triaged' },
    { id: 'resolved', label: 'Resolved / paid' },
    { id: 'duplicate', label: 'Duplicate' },
    { id: 'informative', label: 'Informative / N/A' }
  ];
  function fstatus(id) { for (var i = 0; i < FSTATUS.length; i++) if (FSTATUS[i].id === id) return FSTATUS[i]; return FSTATUS[0]; }

  function newFinding(p) {
    var f = {
      id: uid('f_'), programId: p.id, assetId: p.assets.length ? p.assets[0].id : '',
      title: '', type: 'idor', category: 'Access control', status: 'draft',
      cvss: Object.assign({}, C.DEFAULT), description: '', steps: '', impact: '', remediation: '',
      evidence: '', pc: {}, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };
    state.findings.unshift(f);
    save();
    return f;
  }

  function fScore(f) { return C.score(f.cvss); }
  function fBand(f) { return C.band(fScore(f)); }

  function viewFindings(p) {
    var fs = findingsOf(p.id);
    var counts = { critical: 0, high: 0, medium: 0, low: 0, none: 0 };
    fs.forEach(function (f) { counts[fBand(f)]++; });
    return '' +
      '<div class="stats">' +
        '<div class="stat"><b>' + fs.length + '</b><span>Findings</span></div>' +
        '<div class="stat"><b style="color:#ff8098">' + (counts.critical + counts.high) + '</b><span>Critical + high</span></div>' +
        '<div class="stat"><b>' + fs.filter(function (f) { return f.status === 'submitted' || f.status === 'triaged'; }).length + '</b><span>In triage</span></div>' +
        '<div class="stat"><b>' + fs.filter(function (f) { return f.status === 'resolved'; }).length + '</b><span>Resolved</span></div>' +
      '</div>' +
      '<div class="row" style="margin-bottom:14px">' +
        '<h2 style="font-size:15px;font-weight:650">Findings</h2><div class="spacer"></div>' +
        '<button type="button" class="btn primary" data-act="new-finding">New finding</button>' +
      '</div>' +
      (fs.length ? fs.map(function (f) {
        var a = assetById(p, f.assetId);
        var s = fScore(f);
        return '<article class="fnd" data-open-finding="' + f.id + '">' +
          sevPill(fBand(f)) +
          '<div class="fnd-main">' +
            '<div class="fnd-title">' + (f.title ? esc(f.title) : '<span class="dim">Untitled finding</span>') + '</div>' +
            '<div class="fnd-meta">' +
              '<span>' + esc(a ? a.raw : 'no asset') + '</span><span class="dim">·</span>' +
              '<span>' + esc(f.category || 'Uncategorised') + '</span><span class="dim">·</span>' +
              '<span>' + esc(fstatus(f.status).label) + '</span>' +
            '</div>' +
          '</div>' +
          '<span class="cvss-num">' + s.toFixed(1) + '</span>' +
        '</article>';
      }).join('') : '<div class="empty"><b>No findings yet</b>A finding starts as a draft, gets a CVSS score, and turns into a report when you are ready to submit.</div>');
  }

  /* ---------- finding editor sheet ---------- */
  function renderSheet() {
    var root = el('sheet');
    if (!ui.sheet) { root.hidden = true; root.innerHTML = ''; return; }
    root.hidden = false;
    if (ui.sheet.type === 'finding') {
      var f = findById(ui.sheet.id);
      if (!f) { ui.sheet = null; root.hidden = true; return; }
      root.innerHTML = findingSheet(f);
    } else if (ui.sheet.type === 'confirm') {
      root.innerHTML = '<div class="sheet" style="max-width:420px">' +
        '<div class="sheet-h"><h2>' + esc(ui.sheet.title) + '</h2><button type="button" class="x" data-close-sheet aria-label="Close"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div>' +
        '<div class="sheet-b"><p class="muted" style="font-size:13.5px">' + esc(ui.sheet.body) + '</p></div>' +
        '<div class="sheet-f"><button type="button" class="btn" data-close-sheet>Cancel</button>' +
        '<button type="button" class="btn danger" data-confirm="' + esc(ui.sheet.act) + '">' + esc(ui.sheet.ok) + '</button></div></div>';
    } else if (ui.sheet.type === 'ai') {
      root.innerHTML = aiSheet();
    }
    localize();
  }

  function cvssSelect(f, k) {
    return '<label><span>' + k + '</span><select class="select" data-cvss="' + k + '" data-fid="' + f.id + '">' +
      C.OPTIONS[k].map(function (o) {
        return '<option value="' + o[0] + '"' + (f.cvss[k] === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></label>';
  }

  function findingSheet(f) {
    var p = prog();
    var s = fScore(f), band = fBand(f);
    return '<div class="sheet" role="dialog" aria-modal="true" aria-label="Finding">' +
      '<div class="sheet-h"><h2>' + (f.title ? esc(f.title) : 'New finding') + '</h2>' +
        '<div class="row" style="gap:6px">' + sevPill(band) +
        '<button type="button" class="x" data-close-sheet aria-label="Close"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div></div>' +
      '<div class="sheet-b">' +

        '<label class="f" style="margin-bottom:12px"><span>Title</span>' +
          '<input class="inp" data-ff="title" data-fid="' + f.id + '" value="' + esc(f.title) + '" placeholder="IDOR in invoice PDF endpoint exposes other tenants\' invoices" autocomplete="off"></label>' +

        '<div class="split" style="margin-bottom:12px">' +
          '<label class="f"><span>Affected asset</span><select class="select" data-ff="assetId" data-fid="' + f.id + '">' +
            (p && p.assets.length ? p.assets.map(function (a) {
              return '<option value="' + a.id + '"' + (f.assetId === a.id ? ' selected' : '') + '>' + esc(a.raw) + '</option>';
            }).join('') : '<option value="">No assets yet</option>') + '</select></label>' +
          '<label class="f"><span>Status</span><select class="select" data-ff="status" data-fid="' + f.id + '">' +
            FSTATUS.map(function (o) { return '<option value="' + o.id + '"' + (f.status === o.id ? ' selected' : '') + '>' + o.label + '</option>'; }).join('') +
          '</select></label>' +
        '</div>' +

        '<label class="f" style="margin-bottom:12px"><span>Vulnerability type — sets the score and the fix</span>' +
          '<select class="select" data-fset="type" data-fid="' + f.id + '">' +
            D.VULN_TYPES.map(function (t) { return '<option value="' + t.id + '"' + (f.type === t.id ? ' selected' : '') + '>' + esc(t.label) + '</option>'; }).join('') +
          '</select></label>' +

        '<div class="cat-h" style="margin-top:16px">CVSS 3.1 base score</div>' +
        '<div class="cvss-grid">' + ['AV', 'AC', 'PR', 'UI', 'S', 'C', 'I', 'A'].map(function (k) { return cvssSelect(f, k); }).join('') + '</div>' +
        '<div class="cvss-out"><div class="cvss-score" style="color:' + sevColor(band) + '">' + s.toFixed(1) + '</div>' +
          '<div style="min-width:0"><div style="font-size:12px;font-weight:650;text-transform:uppercase;letter-spacing:.05em;color:' + sevColor(band) + '">' + band + '</div>' +
          '<div class="cvss-vec">' + esc(C.vector(f.cvss)) + '</div></div></div>' +
        '<div class="row" style="margin-top:10px"><input class="inp mono" style="flex:1;min-width:180px" data-fvec="' + f.id + '" placeholder="Or paste a vector: CVSS:3.1/AV:N/AC:L/..." autocomplete="off"></div>' +

        '<label class="f" style="margin-top:16px"><span>Summary</span><textarea class="ta" data-ff="description" data-fid="' + f.id + '" rows="4" placeholder="What the flaw is, where it lives, and why it matters. Three sentences a triager can read without context.">' + esc(f.description) + '</textarea></label>' +
        '<label class="f" style="margin-top:12px"><span>Steps to reproduce</span><textarea class="ta" data-ff="steps" data-fid="' + f.id + '" rows="6" placeholder="1. Sign in as attacker@example.com&#10;2. Open ...&#10;3. Change the id to ...&#10;4. Observe ...">' + esc(f.steps) + '</textarea></label>' +
        '<label class="f" style="margin-top:12px"><span>Impact</span><textarea class="ta" data-ff="impact" data-fid="' + f.id + '" rows="3" placeholder="What an attacker gets: whose data, how much of it, and what it costs the business.">' + esc(f.impact) + '</textarea></label>' +
        '<label class="f" style="margin-top:12px"><span>Remediation</span><textarea class="ta" data-ff="remediation" data-fid="' + f.id + '" rows="3" placeholder="The fix, specifically enough for an engineer to act on.">' + esc(f.remediation) + '</textarea></label>' +
        '<label class="f" style="margin-top:12px"><span>Evidence and proof of concept</span><textarea class="ta" data-ff="evidence" data-fid="' + f.id + '" rows="4" placeholder="The raw request and response, the account you used, screenshot names. No real user data.">' + esc(f.evidence) + '</textarea></label>' +

        '<div class="cat-h" style="margin-top:18px">Ask the assistant</div>' +
        '<div class="row">' +
          '<button type="button" class="btn sm" data-ai="severity" data-fid="' + f.id + '">Suggest severity</button>' +
          '<button type="button" class="btn sm" data-ai="summary" data-fid="' + f.id + '">Tighten the summary</button>' +
          '<button type="button" class="btn sm" data-ai="steps" data-fid="' + f.id + '">Clean up the steps</button>' +
          '<button type="button" class="btn sm" data-ai="impact" data-fid="' + f.id + '">Write the impact</button>' +
        '</div>' +
        '<p class="hint">Needs a free Gemini key, set on the Report tab. Everything else works without it.</p>' +
      '</div>' +
      '<div class="sheet-f">' +
        '<button type="button" class="btn danger" data-del-finding="' + f.id + '">Delete</button>' +
        '<div class="spacer"></div>' +
        '<button type="button" class="btn" data-open-report="' + f.id + '">Open report</button>' +
        '<button type="button" class="btn primary" data-close-sheet>Done</button>' +
      '</div></div>';
  }

  function sevColor(b) {
    return { critical: '#ff8098', high: '#ffab7d', medium: '#ffd98a', low: '#7fd8f5', none: '#a9b6c7' }[b] || '#a9b6c7';
  }

  /* ---------- report ---------- */
  var PRECHECK = [
    'Reproduced twice from a clean session',
    'Used two accounts I created, never another person\'s',
    'Evidence contains only my own data',
    'No out-of-scope asset and no third-party service touched',
    'Raw request and response pasted, secrets masked',
    'Impact written in business terms, not just the payload',
    'Remediation specific enough for an engineer to act on',
    'Checked the program\'s excluded bug classes before submitting'
  ];

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function buildReport(f, p) {
    var a = p ? assetById(p, f.assetId) : null;
    var s = C.score(f.cvss), band = C.band(s);
    var L = [];
    L.push('# ' + (f.title || 'Untitled finding'));
    L.push('');
    L.push('- **Program:** ' + (p ? p.name : '—') + (p && p.url ? ' — ' + p.url : ''));
    L.push('- **Asset:** ' + (a ? a.raw : '—'));
    L.push('- **Severity:** ' + cap(band) + ' — CVSS 3.1 ' + s.toFixed(1) + ' (`' + C.vector(f.cvss) + '`)');
    L.push('- **Category:** ' + (f.category || '—'));
    L.push('- **Reported:** ' + today());
    L.push('');
    L.push('## Summary');
    L.push(f.description || '[summary missing]');
    L.push('');
    L.push('## Steps to reproduce');
    L.push(f.steps || '[steps missing]');
    L.push('');
    L.push('## Impact');
    L.push(f.impact || '[impact missing]');
    L.push('');
    L.push('## Remediation');
    L.push(f.remediation || '[remediation missing]');
    if (f.evidence) {
      L.push('');
      L.push('## Supporting material');
      L.push('```');
      L.push(f.evidence);
      L.push('```');
    }
    L.push('');
    L.push('---');
    L.push('Scored with CVSS 3.1 base metrics. The vector above is the exact one used; adjust it in Workbench if the program scores differently.');
    return L.join('\n');
  }

  function viewReport(p) {
    var fs = findingsOf(p.id);
    if (!fs.length) {
      return '<div class="empty"><b>Nothing to report yet</b>Add a finding on the Findings tab and the writeup appears here, ready to paste into the program\'s submission form.</div>' + aiCard(p);
    }
    if (!ui.repId || !findById(ui.repId) || findById(ui.repId).programId !== p.id) ui.repId = fs[0].id;
    var f = findById(ui.repId);
    var md = buildReport(f, p);
    var a = assetById(p, f.assetId);
    var pcDone = PRECHECK.filter(function (_, i) { return f.pc && f.pc[i]; }).length;

    return '<div class="rep">' +
      '<div class="rep-list">' +
        '<div class="cat-h" style="margin:0 0 8px">Findings</div>' +
        fs.map(function (x) {
          var as = assetById(p, x.assetId);
          return '<article class="fnd" data-pick-report="' + x.id + '"' + (x.id === f.id ? ' style="border-color:var(--line-2);background:var(--panel-2)"' : '') + '>' +
            sevPill(fBand(x)) +
            '<div class="fnd-main"><div class="fnd-title" style="font-size:13px">' + (x.title ? esc(x.title) : 'Untitled finding') + '</div>' +
            '<div class="fnd-meta"><span>' + esc(as ? as.raw : 'no asset') + '</span></div></div></article>';
        }).join('') +
      '</div>' +
      '<div>' +
        '<div class="rep-out">' +
          '<div class="rep-bar"><h3>Submission writeup</h3><div class="spacer"></div>' +
            '<button type="button" class="btn sm" data-copy-md="' + f.id + '">Copy</button>' +
            '<button type="button" class="btn sm" data-dl-md="' + f.id + '">Download .md</button>' +
          '</div>' +
          '<pre class="md" id="md-out">' + esc(md) + '</pre>' +
        '</div>' +
        '<section class="card" style="margin-top:14px">' +
          '<div class="card-h"><div><h2>Before you submit</h2><p>' + pcDone + ' of ' + PRECHECK.length + ' checked</p></div></div>' +
          '<div>' + PRECHECK.map(function (t, i) {
            var on = !!(f.pc && f.pc[i]);
            return '<label class="rule"><input type="checkbox" data-pc="' + i + '" data-fid="' + f.id + '"' + (on ? ' checked' : '') + '><div><b>' + esc(t) + '</b></div></label>';
          }).join('') + '</div>' +
        '</section>' +
        aiCard(p) +
      '</div></div>';
  }

  /* ---------- assistant ---------- */
  function getKey() { try { return localStorage.getItem(AKEY) || ''; } catch (e) { return ''; } }
  function setKey(k) { try { k ? localStorage.setItem(AKEY, k) : localStorage.removeItem(AKEY); } catch (e) { } }
  function getModel() { try { return localStorage.getItem('bbw.model') || 'gemini-2.0-flash'; } catch (e) { return 'gemini-2.0-flash'; } }

  function aiCard(p) {
    var has = !!getKey();
    return '<section class="card" style="margin-top:14px">' +
      '<div class="card-h"><div><h2>Assistant</h2><p>Optional. Helps write the report, tighten a summary and sanity-check a severity.</p></div>' +
        '<span class="pill" style="color:' + (has ? 'var(--accent)' : 'var(--dim)') + ';border-color:' + (has ? '#1d4a34' : 'var(--line-2)') + ';background:' + (has ? '#0b1a13' : 'transparent') + '">' + (has ? 'Key saved' : 'No key') + '</span></div>' +
      (has ? '' :
        '<div class="card" style="background:var(--panel-2);border-color:var(--line-2);padding:13px;margin-bottom:14px">' +
          '<p style="font-size:13px"><b>Get a free key.</b> Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>, sign in with a Google account, press <b>Create API key</b>, and copy it. The Gemini API has a free tier; you do not need to add a card. Paste it below.</p>' +
          '<p class="hint" style="margin-top:8px">The key is stored in this browser only and is never included in a backup export. Nothing else in Workbench needs it.</p>' +
        '</div>') +
      '<div class="split">' +
        '<label class="f"><span>' + (has ? 'Replace key' : 'Gemini API key') + '</span>' +
          '<input class="inp" type="password" id="ai-key" placeholder="' + (has ? 'Saved — paste a new key to replace' : 'AIza...') + '" autocomplete="off" spellcheck="false"></label>' +
        '<label class="f"><span>Model</span><input class="inp mono" id="ai-model" value="' + esc(getModel()) + '" autocomplete="off" spellcheck="false"></label>' +
      '</div>' +
      '<div class="row" style="margin-top:10px">' +
        '<button type="button" class="btn" data-act="save-key">Save key</button>' +
        (has ? '<button type="button" class="btn sm ghost" data-act="clear-key">Remove key</button>' : '') +
        '<span class="hint" style="margin:0">Free tier is enough for report writing.</span>' +
      '</div>' +
      '<div class="cat-h" style="margin-top:18px">On the selected finding</div>' +
      '<div class="row">' +
        '<button type="button" class="btn sm" data-ai="draft">Draft the writeup</button>' +
        '<button type="button" class="btn sm" data-ai="severity">Check the severity</button>' +
        '<button type="button" class="btn sm" data-ai="summary">Tighten the summary</button>' +
        '<button type="button" class="btn sm" data-ai="impact">Write the impact</button>' +
      '</div>' +
      '<div id="ai-out-wrap"' + (ui.aiOut ? '' : ' hidden') + ' style="margin-top:12px">' +
        '<div class="rep-out"><div class="rep-bar"><h3>Assistant output</h3><div class="spacer"></div>' +
          '<button type="button" class="btn sm" data-act="copy-ai">Copy</button>' +
          (ui.undo ? '<button type="button" class="btn sm" data-act="undo">Undo</button>' : '') +
          '<button type="button" class="btn sm" data-act="clear-ai">Clear</button></div>' +
          '<pre class="md" id="ai-out">' + esc(ui.aiOut || '') + '</pre></div>' +
      '</div>' +
      '<p class="hint" style="margin-top:10px">The assistant only rewrites what you give it. It is told not to invent evidence, but read every line before you submit: a report you did not check is worse than no report.</p>' +
    '</section>';
  }

  var AI_INSTR = {
    severity: 'Score this finding with CVSS 3.1 base metrics. Reply with the first line "VECTOR: <the full CVSS:3.1 vector>", the second line "SCORE: <number>", then at most three sentences justifying the metrics someone could argue about. Use only the facts given.',
    summary: 'Rewrite the summary as two or three tight sentences: what the flaw is, where it lives, what an attacker gets. Plain English, no marketing. Reply with the sentences only.',
    steps: 'Rewrite the reproduction steps as a numbered list a triager can follow with no context. Give the exact request or URL pattern in each step, and mark anything you had to assume as [assumed]. Reply with the list only.',
    impact: 'Write the impact paragraph: what an attacker gains, whose data, at what scale, and the business consequence. Only what the evidence supports; mark unknowns as [needs confirmation]. Reply with the paragraph only.',
    draft: 'Write this up as a bug bounty submission in Markdown with the headings Summary, Steps to reproduce, Impact, Remediation. Use only the facts provided. Where a fact is missing write [missing: what is needed]. Never invent payloads, requests, screenshots, users or data.'
  };

  function findingContext(f, p) {
    var a = p ? assetById(p, f.assetId) : null;
    var s = C.score(f.cvss);
    return [
      'PROGRAM: ' + (p ? p.name : '-') + (p && p.url ? ' (' + p.url + ')' : ''),
      'ASSET: ' + (a ? a.raw : '-') + (a ? ' [' + a.type + ']' : ''),
      'TITLE: ' + (f.title || '-'),
      'CATEGORY: ' + (f.category || '-'),
      'CURRENT CVSS: ' + C.vector(f.cvss) + ' = ' + s.toFixed(1) + ' ' + C.band(s),
      'SUMMARY: ' + (f.description || '-'),
      'STEPS: ' + (f.steps || '-'),
      'IMPACT: ' + (f.impact || '-'),
      'REMEDIATION: ' + (f.remediation || '-'),
      'EVIDENCE: ' + (f.evidence || '-')
    ].join('\n');
  }

  function gemini(prompt) {
    var key = getKey();
    if (!key) return Promise.reject(new Error('No key saved. Add a free Gemini API key first.'));
    var model = getModel();
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 2048 }
      })
    }).then(function (res) {
      return res.text().then(function (body) {
        if (!res.ok) {
          var msg = body;
          try { msg = JSON.parse(body).error.message || body; } catch (e) { }
          throw new Error('Gemini ' + res.status + ': ' + String(msg).slice(0, 240));
        }
        var data = JSON.parse(body);
        var cand = data.candidates && data.candidates[0];
        var text = cand && cand.content && cand.content.parts ? cand.content.parts.map(function (x) { return x.text || ''; }).join('') : '';
        if (!text) throw new Error('Gemini returned nothing. Check the model name.');
        return text.trim();
      });
    });
  }

  function aiRun(kind, fid) {
    if (ui.aiBusy) return;
    var f = fid ? findById(fid) : (ui.repId ? findById(ui.repId) : null);
    if (!f) { toast('Add a finding first.'); return; }
    if (!getKey()) { toast('Add a free Gemini key below first.'); return; }
    var p = prog();
    ui.aiBusy = true;
    ui.aiOut = 'Asking Gemini…';
    ui.undo = null;
    if (ui.sheet) { ui.sheet = null; ui.tab = 'report'; ui.repId = f.id; }
    render();
    gemini(AI_INSTR[kind] + '\n\n--- FINDING ---\n' + findingContext(f, p)).then(function (text) {
      ui.aiBusy = false;
      if (kind === 'severity') {
        var m = text.match(/CVSS:3\.[01]\/[A-Za-z0-9:\/]+/);
        var parsed = m ? C.fromVector(m[0]) : null;
        if (parsed) {
          ui.undo = { fid: f.id, field: 'cvss', old: Object.assign({}, f.cvss), label: 'severity' };
          f.cvss = { AV: parsed.AV, AC: parsed.AC, PR: parsed.PR, UI: parsed.UI, S: parsed.S, C: parsed.C, I: parsed.I, A: parsed.A };
          f.updatedAt = new Date().toISOString();
          save();
          ui.aiOut = 'Applied: ' + C.vector(f.cvss) + ' = ' + C.score(f.cvss).toFixed(1) + ' ' + C.band(C.score(f.cvss)) + '\n\n' + text;
        } else {
          ui.aiOut = text + '\n\n(No vector found in the reply, so nothing was applied.)';
        }
      } else if (kind === 'draft') {
        ui.aiOut = text;
      } else {
        var field = kind === 'summary' ? 'description' : kind;
        ui.undo = { fid: f.id, field: field, old: f[field] || '', label: field };
        f[field] = text;
        f.updatedAt = new Date().toISOString();
        save();
        ui.aiOut = 'Applied to ' + field + '. Undo is in the output bar.\n\n' + text;
      }
      render();
    }).catch(function (err) {
      ui.aiBusy = false;
      ui.aiOut = 'Error: ' + err.message;
      render();
    });
  }

  function copyText(text, okMsg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast(okMsg); } catch (e) { toast('Copy failed. Select the text and copy it.'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, fallback);
    } else fallback();
  }

  function download(name, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function slug(s) { return String(s || 'report').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'report'; }

  /* ---------- demo ---------- */
  function loadDemo() {
    var p = createProgram('Demo — example scope', '', '');
    p.platform = '';
    p.scopeText = '*.example.com\nhttps://app.example.com\nhttps://api.example.com/v2\nExample Android app (Play Store)\nhttps://github.com/example-org/example-web\n\nOut of scope:\nstatus.example.com\n*.blog.example.com';
    p.notes = 'Sample data so you can see how the plan works. Replace it with a real program before you start hunting.';
    buildAssets(p);
    var web = p.assets.filter(function (x) { return x.type === 'web' && x.raw.indexOf('*') !== 0; })[0] || p.assets[0];
    var api = p.assets.filter(function (x) { return x.type === 'api'; })[0] || p.assets[1];
    if (web) {
      web.checks = {
        w1: { s: 'clean', note: 'Crawled signed in, 41 requests captured, no admin routes in the bundle.' },
        w2: { s: 'clean' }, w3: { s: 'clean' }, w7: { s: 'testing' }, w10: { s: 'clean' }, w19: { s: 'blocked', note: 'Rate limiting kicks in at 5 attempts per minute, stopped there.' }
      };
    }
    if (api) { api.checks = { a1: { s: 'clean' }, a4: { s: 'finding', note: 'GET /v2/invoices/{id} returns any tenant invoice with the caller token.' }, a5: { s: 'todo' } }; }
    var f = newFinding(p);
    f.assetId = api ? api.id : '';
    f.title = 'IDOR on GET /v2/invoices/{id} returns any tenant\'s invoice';
    f.type = 'idor'; f.category = 'Access control'; f.status = 'draft';
    f.cvss = C.parse('AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N');
    f.description = 'The invoice endpoint authorises the caller but never checks that the invoice belongs to their tenant. Any authenticated user can read another tenant\'s invoice, including the billing name, address, line items and the last four digits of the card on file, by changing the numeric id in the path.';
    f.steps = '1. Create two accounts in two separate tenants (attacker@ and victim@), each with one invoice.\n2. Sign in as attacker@ and open GET /v2/invoices/{id} with your own invoice id: 200 OK.\n3. Read the victim invoice id from the victim account and request GET /v2/invoices/{victimId} with the attacker token.\n4. Observe 200 OK and the victim tenant\'s invoice body in the response.';
    f.impact = 'Any authenticated customer can enumerate invoice ids and read the billing details of every other customer: company name, billing address, line items, amounts and card brand with the last four digits. At roughly 40,000 invoices issued a month this is a full billing-data leak across tenants, and it is silent: the request looks identical to a normal one.';
    f.remediation = 'Authorise every invoice read against the authenticated tenant on the server: load the invoice by id and tenant id together, and return 404 when the pair does not match. Do not rely on the id being unguessable. Add a test that covers a cross-tenant read.';
    f.evidence = 'Request:\nGET /v2/invoices/884219 HTTP/1.1\nHost: api.example.com\nAuthorization: Bearer <attacker token>\n\nResponse: 200 OK\n{"id":884219,"tenant":"victim-co","billing_name":"...","card_last4":"4242", ...}\n\nSame request with the attacker\'s own id 884102 returns 200 OK and their own invoice.';
    state.findings.unshift(f);
    state.findings = state.findings.filter(function (x, i, arr) { return arr.findIndex(function (y) { return y.id === x.id; }) === i; });
    save();
    return p;
  }

  /* ---------- events ---------- */
  function closeSheet() { ui.sheet = null; renderSheet(); }
  function doAct(act, node) {
    var p = prog();
    if (act === 'new-program') {
      var np = createProgram('New program', '', '');
      ui.tab = 'program';
      render();
      var inp = document.querySelector('[data-f="name"]');
      if (inp) { inp.focus(); inp.select(); }
      return;
    }
    if (act === 'demo') { loadDemo(); ui.tab = 'program'; render(); toast('Demo program loaded. Replace it with a real one.'); return; }
    if (act === 'build') {
      if (!p) return;
      if (!p.scopeText.trim()) { toast('Paste the scope list first.'); return; }
      var r = buildAssets(p);
      save();
      ui.tab = 'scope';
      render();
      toast(r.added + ' assets added' + (r.kept ? ', ' + r.kept + ' already there' : '') + (r.out ? ', ' + r.out + ' out of scope noted' : ''));
      return;
    }
    if (act === 'expand-all') { p.assets.forEach(function (a) { ui.open[a.id] = true; }); render(); return; }
    if (act === 'collapse-all') { ui.open = {}; render(); return; }
    if (act === 'new-finding') {
      if (!p) return;
      var f = newFinding(p);
      save();
      ui.sheet = { type: 'finding', id: f.id };
      ui.tab = 'findings';
      render();
      return;
    }
    if (act === 'save-key') {
      var k = (el('ai-key') || {}).value || '';
      var m = (el('ai-model') || {}).value || 'gemini-2.0-flash';
      if (!k.trim()) { toast('Paste the key first.'); return; }
      setKey(k.trim());
      try { localStorage.setItem('bbw.model', m.trim() || 'gemini-2.0-flash'); } catch (e) { }
      ui.aiOut = '';
      render();
      toast('Key saved in this browser.');
      return;
    }
    if (act === 'clear-key') { setKey(''); render(); toast('Key removed.'); return; }
    if (act === 'copy-ai') { copyText(ui.aiOut || '', 'Copied.'); return; }
    if (act === 'clear-ai') { ui.aiOut = ''; ui.undo = null; render(); return; }
    if (act === 'undo') {
      if (!ui.undo) return;
      var ff = findById(ui.undo.fid);
      if (ff) { ff[ui.undo.field] = ui.undo.old; save(); }
      ui.aiOut = 'Reverted ' + ui.undo.label + '.';
      ui.undo = null;
      render();
      return;
    }
    if (act === 'export') {
      var copy = JSON.parse(JSON.stringify(state));
      download('workbench-backup-' + today() + '.json', JSON.stringify(copy, null, 2), 'application/json');
      el('menu').hidden = true;
      toast('Backup downloaded. The assistant key is not in it.');
      return;
    }
    if (act === 'import') { el('import-file').click(); el('menu').hidden = true; return; }
    if (act === 'reset') {
      el('menu').hidden = true;
      ui.sheet = { type: 'confirm', title: 'Erase everything?', body: 'Every program, checklist and finding in this browser is deleted. Export a backup first if you want to keep it.', ok: 'Erase', act: 'reset-yes' };
      renderSheet();
      return;
    }
    if (act === 'reset-yes') {
      try { localStorage.removeItem(KEY); localStorage.removeItem(AKEY); } catch (e) { }
      state = blank();
      ui = { tab: 'program', open: {}, notesOpen: {}, sheet: null, repId: null, filter: 'all', q: '', aiBusy: false, aiOut: '', undo: null };
      closeSheet(); render(); toast('Erased.');
      return;
    }
  }

  function acceptCandidate(assetId, candId) {
    var p = prog(), a = assetById(p, assetId);
    if (!p || !a) return;
    var c = (a.cands || []).filter(function (x) { return x.id === candId; })[0];
    if (!c) return;
    var f = newFinding(p);
    f.assetId = a.id;
    var titles = {
      takeover: 'Possible subdomain takeover: ',
      nuclei: 'Templated hit on ',
      path: 'Exposed path: ',
      port: 'Open port ',
      host: 'Live host: ',
      subdomain: 'Subdomain in scope: ',
      url: 'Endpoint: '
    };
    f.title = (titles[c.kind] || 'Lead: ') + c.value;
    var map = { takeover: 'takeover', path: 'info-disc', nuclei: 'other', port: 'info-disc', host: 'other', subdomain: 'other', url: 'other' };
    var vt = D.VULN_TYPES.filter(function (x) { return x.id === map[c.kind]; })[0];
    if (vt) {
      f.type = vt.id; f.category = vt.cat;
      var v = C.parse(vt.cvss); if (v) f.cvss = v;
      f.remediation = vt.rem;
    }
    if (c.kind === 'nuclei' && c.extra) {
      var sev = String(c.extra).toLowerCase();
      if (sev === 'critical' || sev === 'high') f.category = 'Injection';
    }
    f.description = 'Candidate lead from tool output' + (c.detail ? ' (' + c.detail + ')' : '') + '. Confirm it by hand before writing it up: reproduce it, capture the request and response, and check it is in scope.';
    f.evidence = c.detail || '';
    c.status = 'accepted';
    save();
    ui.tab = 'findings';
    render();
    toast('Added to findings as a draft.');
  }

  function onField(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var p = prog();

    if (t.hasAttribute('data-f') && p) {
      p[t.getAttribute('data-f')] = t.value;
      p.updatedAt = new Date().toISOString();
      if (t.getAttribute('data-f') === 'url') { p.platform = detectPlatform(t.value); renderChrome(); }
      if (t.getAttribute('data-f') === 'name') renderChrome();
      save();
      if (t.getAttribute('data-f') === 'url' || t.getAttribute('data-f') === 'name') {
        var plat = document.querySelector('.plat');
        if (plat && t.getAttribute('data-f') === 'url') {
          plat.innerHTML = p.platform ? '<span class="dot"></span><span>Detected platform: <b style="color:var(--text)">' + esc(p.platform) + '</b></span>' : '<span class="dim">Paste the program URL and the platform is detected for you.</span>';
        }
      }
      return;
    }
    if (t.hasAttribute('data-rule') && p) {
      p.rules[t.getAttribute('data-rule')] = t.checked;
      save();
      var s = progStats(p);
      var badge = document.querySelector('.card .pill');
      render();
      return;
    }
    if (t.hasAttribute('data-atype') && p) {
      var a1 = assetById(p, t.getAttribute('data-atype'));
      if (a1) { a1.type = t.value; save(); render(); }
      return;
    }
    if (t.hasAttribute('data-anote') && p) {
      var a2 = assetById(p, t.getAttribute('data-anote'));
      if (a2) { a2.note = t.value; save(); }
      return;
    }
    if (t.hasAttribute('data-check') && p) {
      var parts = t.getAttribute('data-check').split('|');
      var a3 = assetById(p, parts[0]);
      if (a3) { setStatus(a3, parts[1], t.value); render(); }
      return;
    }
    if (t.hasAttribute('data-noteval') && p) {
      var pr = t.getAttribute('data-noteval').split('|');
      var a4 = assetById(p, pr[0]);
      if (a4) { setNote(a4, pr[1], t.value); }
      return;
    }
    if (t.hasAttribute('data-ff')) {
      var f1 = findById(t.getAttribute('data-fid'));
      if (f1) { f1[t.getAttribute('data-ff')] = t.value; f1.updatedAt = new Date().toISOString(); save(); }
      return;
    }
    if (t.hasAttribute('data-fset')) {
      var f2 = findById(t.getAttribute('data-fid'));
      var vt = D.VULN_TYPES.filter(function (x) { return x.id === t.value; })[0];
      if (f2 && vt) {
        f2.type = vt.id;
        f2.category = vt.cat;
        var v = C.parse(vt.cvss);
        if (v) f2.cvss = v;
        if (!f2.remediation || f2.remediation === (D.VULN_TYPES.filter(function (x) { return x.id === f2._lastType; })[0] || {}).rem) f2.remediation = vt.rem;
        f2._lastType = vt.id;
        save(); render();
      }
      return;
    }
    if (t.hasAttribute('data-cvss')) {
      var f3 = findById(t.getAttribute('data-fid'));
      if (f3) {
        f3.cvss[t.getAttribute('data-cvss')] = t.value;
        f3.updatedAt = new Date().toISOString();
        save();
        updateCvssUi(f3);
      }
      return;
    }
    if (t.hasAttribute('data-fvec')) {
      var f4 = findById(t.getAttribute('data-fvec'));
      var parsed = C.parse(t.value);
      if (f4 && parsed) { f4.cvss = parsed; save(); render(); toast('Vector applied.'); }
      return;
    }
    if (t.hasAttribute('data-pc')) {
      var f5 = findById(t.getAttribute('data-fid'));
      if (f5) { f5.pc = f5.pc || {}; f5.pc[t.getAttribute('data-pc')] = t.checked; save(); render(); }
      return;
    }
    if (t.hasAttribute('data-out')) { ui.out[t.getAttribute('data-out')] = t.value; return; }
    if (t.id === 'scope-q') { ui.q = t.value; render(); var q2 = el('scope-q'); if (q2) { q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length); } return; }
    if (t.id === 'scope-filter') { ui.filter = t.value; render(); return; }
    if (t.id === 'program-select') { state.activeId = t.value; ui.repId = null; save(); render(); return; }
  }

  function updateCvssUi(f) {
    var sheet = document.querySelector('.sheet');
    if (!sheet) { render(); return; }
    var s = C.score(f.cvss), band = C.band(s);
    var sc = sheet.querySelector('.cvss-score');
    var vec = sheet.querySelector('.cvss-vec');
    var pill = sheet.querySelector('.sheet-h .sev');
    if (sc) { sc.textContent = s.toFixed(1); sc.style.color = sevColor(band); }
    if (vec) vec.textContent = C.vector(f.cvss);
    if (pill) { pill.setAttribute('data-b', band); pill.textContent = band; }
    var lab = sheet.querySelector('.cvss-out div div');
    if (lab) { lab.textContent = band; lab.style.color = sevColor(band); }
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var n;

      var lg = t.closest('[data-lang]');
      if (lg) {
        WBI18N.apply(lg.getAttribute('data-lang'));
        render();
        return;
      }
      if (t.closest('#menu-btn')) { var m = el('menu'); m.hidden = !m.hidden; el('menu-btn').setAttribute('aria-expanded', String(!m.hidden)); return; }
      if (t.closest('#menu')) {
        n = t.closest('[data-act]');
        if (n) doAct(n.getAttribute('data-act'), n);
        return;
      }
      if (!t.closest('#menu')) el('menu').hidden = true;

      if ((n = t.closest('[data-recon]'))) {
        var ra = assetById(prog(), n.getAttribute('data-recon'));
        if (!ra) return;
        var rid = ra.id;
        ui.recon[rid] = { lines: ['Starting on ' + ra.raw + ' …'], state: 'running' };
        render();
        var push = function (msg) {
          var box = document.getElementById('recon-' + rid);
          if (!box) return;
          ui.recon[rid].lines.push(msg);
          box.hidden = false;
          box.innerHTML = ui.recon[rid].lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('');
          box.scrollTop = box.scrollHeight;
        };
        window.WBRecon.check(ra, push).then(function (list) {
          ra.cands = ra.cands || [];
          var have = {};
          ra.cands.forEach(function (c) { have[c.kind + '|' + c.value] = 1; });
          var fresh = list.filter(function (c) { return !have[c.kind + '|' + c.value]; });
          fresh.forEach(function (c) { c.id = 'c_' + Math.random().toString(36).slice(2, 8); c.status = 'new'; });
          ra.cands = ra.cands.concat(fresh);
          ui.recon[rid].state = 'idle';
          ui.outOpen[rid] = true;
          push(fresh.length + ' new leads added below. Accept the ones worth chasing.');
          save(); render();
          toast(fresh.length ? fresh.length + ' leads from the browser checks' : 'No new leads from those checks.');
        }).catch(function (e) {
          ui.recon[rid].state = 'idle';
          push('Failed: ' + e.message);
          render();
        });
        return;
      }
      if ((n = t.closest('[data-copy-cmd]'))) { copyText(n.getAttribute('data-copy-cmd'), 'Command copied.'); return; }
      if ((n = t.closest('[data-parse]'))) {
        var ap = prog(), aa = assetById(ap, n.getAttribute('data-parse'));
        if (!aa) return;
        var found = D.parseToolOutput(ui.out[aa.id] || '');
        aa.cands = aa.cands || [];
        var have = {};
        aa.cands.forEach(function (c) { have[c.kind + '|' + c.value] = 1; });
        var fresh = found.filter(function (c) { return !have[c.kind + '|' + c.value]; });
        aa.cands = aa.cands.concat(fresh);
        ui.outOpen[aa.id] = true;
        save(); render();
        toast(fresh.length ? fresh.length + ' new lead' + (fresh.length > 1 ? 's' : '') + ' from the output' : (found.length ? 'Those leads are already listed.' : 'Nothing recognisable in that output.'));
        return;
      }
      if ((n = t.closest('[data-accept-cand]'))) {
        var parts2 = n.getAttribute('data-accept-cand').split('|');
        acceptCandidate(parts2[0], parts2[1]);
        return;
      }
      if ((n = t.closest('[data-dismiss-cand]'))) {
        var parts3 = n.getAttribute('data-dismiss-cand').split('|');
        var ad = assetById(prog(), parts3[0]);
        if (ad) {
          ad.cands = (ad.cands || []).map(function (c) { if (c.id === parts3[1]) c.status = 'dismissed'; return c; });
          save(); render();
        }
        return;
      }
      if ((n = t.closest('[data-clear-cands]'))) {
        var ac = assetById(prog(), n.getAttribute('data-clear-cands'));
        if (ac) { ac.cands = []; save(); render(); }
        return;
      }
      if ((n = t.closest('[data-act]'))) { doAct(n.getAttribute('data-act'), n); return; }
      if ((n = t.closest('[data-tab]'))) { ui.tab = n.getAttribute('data-tab'); ui.sheet = null; render(); return; }
      if ((n = t.closest('[data-close-sheet]'))) { closeSheet(); return; }
      if (t.id === 'sheet') { closeSheet(); return; }
      if ((n = t.closest('[data-toggle]'))) {
        var id = n.getAttribute('data-toggle');
        ui.open[id] = !ui.open[id];
        render();
        return;
      }
      if ((n = t.closest('[data-note]'))) {
        var nk = n.getAttribute('data-note');
        ui.notesOpen[nk] = !ui.notesOpen[nk];
        render();
        var ta = document.querySelector('[data-noteval="' + nk.replace(':', '|') + '"]');
        if (ta) ta.focus();
        return;
      }
      if ((n = t.closest('[data-open-finding]'))) { ui.sheet = { type: 'finding', id: n.getAttribute('data-open-finding') }; renderSheet(); return; }
      if ((n = t.closest('[data-pick-report]'))) { ui.repId = n.getAttribute('data-pick-report'); render(); return; }
      if ((n = t.closest('[data-open-report]'))) { ui.repId = n.getAttribute('data-open-report'); ui.sheet = null; ui.tab = 'report'; render(); return; }
      if ((n = t.closest('[data-copy-md]'))) {
        var f = findById(n.getAttribute('data-copy-md'));
        if (f) copyText(buildReport(f, prog()), 'Report copied.');
        return;
      }
      if ((n = t.closest('[data-dl-md]'))) {
        var f2 = findById(n.getAttribute('data-dl-md'));
        if (f2) download(slug(f2.title) + '.md', buildReport(f2, prog()), 'text/markdown;charset=utf-8');
        return;
      }
      if ((n = t.closest('[data-ai]'))) {
        var fid = n.getAttribute('data-fid') || null;
        aiRun(n.getAttribute('data-ai'), fid);
        return;
      }
      if ((n = t.closest('[data-del-asset]'))) {
        var aid = n.getAttribute('data-del-asset');
        var pp = prog();
        pp.assets = pp.assets.filter(function (a) { return a.id !== aid; });
        save(); render(); toast('Asset removed.');
        return;
      }
      if ((n = t.closest('[data-del-finding]'))) {
        ui.sheet = { type: 'confirm', title: 'Delete this finding?', body: 'The writeup and its checklist go with it.', ok: 'Delete', act: 'del-finding-yes:' + n.getAttribute('data-del-finding') };
        renderSheet();
        return;
      }
      if ((n = t.closest('[data-confirm]'))) {
        var act = n.getAttribute('data-confirm');
        if (act.indexOf('del-finding-yes:') === 0) {
          var fid2 = act.split(':')[1];
          state.findings = state.findings.filter(function (x) { return x.id !== fid2; });
          if (ui.repId === fid2) ui.repId = null;
          ui.sheet = null; save(); render(); toast('Finding deleted.');
          return;
        }
        doAct(act, n);
        return;
      }
    });

    document.addEventListener('input', onField);
    document.addEventListener('change', onField);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (ui.sheet) { closeSheet(); return; }
        var m = el('menu');
        if (m && !m.hidden) m.hidden = true;
      }
    });

    el('import-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result));
          if (!data || !Array.isArray(data.programs)) throw new Error('Not a Workbench backup.');
          state = data;
          state.findings = state.findings || [];
          if (!state.activeId && state.programs[0]) state.activeId = state.programs[0].id;
          save(); render();
          toast('Backup restored.');
        } catch (err) { toast('That file is not a Workbench backup.'); }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
  }

  /* ---------- boot ---------- */
  function init() {
    if (window.WBI18N) WBI18N.apply(new URLSearchParams(location.search).get('lang') || WBI18N.stored());
    ui.notesOpen = ui.notesOpen || {};
    ui.out = ui.out || {};
    ui.outOpen = ui.outOpen || {};
    ui.recon = ui.recon || {};
    bind();
    var qs = new URLSearchParams(location.search);
    if (qs.get('demo') === '1' && !state.programs.length) loadDemo();
    if (qs.get('tab')) ui.tab = qs.get('tab');
    if (qs.get('sheet') === '1' && state.findings[0]) ui.sheet = { type: 'finding', id: state.findings[0].id };
    if (qs.get('openall') === '1' && state.programs[0]) state.programs[0].assets.forEach(function (a) { ui.open[a.id] = true; });
    if (qs.get('expand') === '1') setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll('details.sect'), function (d) { d.open = true; }); }, 60);
    if (qs.get('new') === '1' && !state.programs.length) { /* leave empty state for screenshots */ }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
