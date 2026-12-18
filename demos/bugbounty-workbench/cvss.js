/* CVSS 3.1 base score, vector and severity. Pure functions, no dependencies. */
(function (global) {
  'use strict';

  var AV = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 };
  var AC = { L: 0.77, H: 0.44 };
  var UI = { N: 0.85, R: 0.62 };
  var CIA = { H: 0.56, L: 0.22, N: 0 };

  var OPTIONS = {
    AV: [['N', 'Network'], ['A', 'Adjacent'], ['L', 'Local'], ['P', 'Physical']],
    AC: [['L', 'Low'], ['H', 'High']],
    PR: [['N', 'None'], ['L', 'Low'], ['H', 'High']],
    UI: [['N', 'None'], ['R', 'Required']],
    S:  [['U', 'Unchanged'], ['C', 'Changed']],
    C:  [['H', 'High'], ['L', 'Low'], ['N', 'None']],
    I:  [['H', 'High'], ['L', 'Low'], ['N', 'None']],
    A:  [['H', 'High'], ['L', 'Low'], ['N', 'None']]
  };

  function prWeight(pr, changed) {
    if (pr === 'N') return 0.85;
    if (pr === 'L') return changed ? 0.68 : 0.62;
    return changed ? 0.5 : 0.27;
  }

  /* CVSS 3.1 Appendix A roundup: round up to one decimal, no float drift. */
  function roundUp(x) {
    var i = Math.round(x * 100000);
    if (i % 10000 === 0) return i / 100000;
    return (Math.floor(i / 10000) + 1) / 10;
  }

  function score(v) {
    if (!v) return 0;
    var changed = v.S === 'C';
    var iss = 1 - ((1 - CIA[v.C]) * (1 - CIA[v.I]) * (1 - CIA[v.A]));
    var impact = changed
      ? 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15)
      : 6.42 * iss;
    var expl = 8.22 * AV[v.AV] * AC[v.AC] * prWeight(v.PR, changed) * UI[v.UI];
    if (impact <= 0) return 0;
    if (changed) return roundUp(Math.min(1.08 * (impact + expl), 10));
    return roundUp(Math.min(impact + expl, 10));
  }

  function band(s) {
    if (s === 0) return 'none';
    if (s < 4) return 'low';
    if (s < 7) return 'medium';
    if (s < 9) return 'high';
    return 'critical';
  }

  function severity(v) { return band(score(v)); }

  function vector(v) {
    return 'CVSS:3.1/AV:' + v.AV + '/AC:' + v.AC + '/PR:' + v.PR + '/UI:' + v.UI +
      '/S:' + v.S + '/C:' + v.C + '/I:' + v.I + '/A:' + v.A;
  }

  var DEFAULT = { AV: 'N', AC: 'L', PR: 'L', UI: 'N', S: 'U', C: 'H', I: 'N', A: 'N' };

  function parse(str) {
    if (!str) return null;
    var out = {};
    String(str).trim().replace(/^CVSS:3\.[01]\//i, '').split('/').forEach(function (part) {
      var kv = part.split(':');
      if (kv.length === 2) {
        var k = kv[0].toUpperCase();
        var val = kv[1].toUpperCase();
        if (OPTIONS[k] && OPTIONS[k].some(function (o) { return o[0] === val; })) out[k] = val;
      }
    });
    if (Object.keys(out).length !== 8) return null;
    return out;
  }

  function fromVector(str) {
    var v = parse(str);
    if (!v) return null;
    v.score = score(v);
    v.severity = severity(v);
    v.vector = vector(v);
    return v;
  }

  global.CVSS = {
    OPTIONS: OPTIONS,
    DEFAULT: DEFAULT,
    score: score,
    severity: severity,
    band: band,
    vector: vector,
    parse: parse,
    fromVector: fromVector
  };
})(window);
