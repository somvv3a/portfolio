/* In-browser recon: certificate transparency (crt.sh) + DNS/CNAME (dns.google) + takeover fingerprinting.
   Every request is a public JSON API that sends CORS headers. No backend, no key, nothing leaves the tab. */
(function (global) {
  'use strict';

  var SERVICES = [
    { suf: 'amazonaws.com',        name: 'AWS / S3' },
    { suf: 's3.amazonaws.com',     name: 'AWS / S3' },
    { suf: 'cloudfront.net',       name: 'CloudFront' },
    { suf: 'elasticbeanstalk.com', name: 'AWS Elastic Beanstalk' },
    { suf: 'herokuapp.com',        name: 'Heroku' },
    { suf: 'herokudns.com',        name: 'Heroku' },
    { suf: 'github.io',            name: 'GitHub Pages' },
    { suf: 'githubusercontent.com',name: 'GitHub' },
    { suf: 'azurewebsites.net',    name: 'Azure App Service' },
    { suf: 'cloudapp.azure.com',   name: 'Azure VM' },
    { suf: 'cloudapp.net',         name: 'Azure Cloud Service' },
    { suf: 'trafficmanager.net',   name: 'Azure Traffic Manager' },
    { suf: 'azurefd.net',          name: 'Azure Front Door' },
    { suf: 'blob.core.windows.net',name: 'Azure Blob' },
    { suf: 'myshopify.com',        name: 'Shopify' },
    { suf: 'shopifypreview.com',   name: 'Shopify' },
    { suf: 'surge.sh',             name: 'Surge' },
    { suf: 'netlify.app',          name: 'Netlify' },
    { suf: 'netlify.com',          name: 'Netlify' },
    { suf: 'pages.dev',            name: 'Cloudflare Pages' },
    { suf: 'workers.dev',          name: 'Cloudflare Workers' },
    { suf: 'fastly.net',           name: 'Fastly' },
    { suf: 'fastlylb.net',         name: 'Fastly' },
    { suf: 'wordpress.com',        name: 'WordPress.com' },
    { suf: 'ghost.io',             name: 'Ghost' },
    { suf: 'webflow.io',           name: 'Webflow' },
    { suf: 'readme.io',            name: 'ReadMe' },
    { suf: 'statuspage.io',        name: 'Statuspage' },
    { suf: 'unbouncepages.com',    name: 'Unbounce' },
    { suf: 'zendesk.com',          name: 'Zendesk' },
    { suf: 'freshdesk.com',        name: 'Freshdesk' },
    { suf: 'teamtailor.com',       name: 'Teamtailor' },
    { suf: 'tumblr.com',           name: 'Tumblr' },
    { suf: 'bitbucket.io',         name: 'Bitbucket' },
    { suf: 'cargo.site',           name: 'Cargo' },
    { suf: 'pantheonsite.io',      name: 'Pantheon' },
    { suf: 'kinsta.cloud',         name: 'Kinsta' },
    { suf: 'wixsite.com',          name: 'Wix' },
    { suf: 'bigcartel.com',        name: 'Big Cartel' },
    { suf: 'ngrok.io',             name: 'ngrok' },
    { suf: 'ngrok-free.app',       name: 'ngrok' },
    { suf: 'vercel.app',           name: 'Vercel' },
    { suf: 'fly.dev',              name: 'Fly.io' },
    { suf: 'onrender.com',         name: 'Render' },
    { suf: 'firebaseapp.com',      name: 'Firebase Hosting' },
    { suf: 'web.app',              name: 'Firebase Hosting' },
    { suf: 'sendgrid.net',         name: 'SendGrid' },
    { suf: 'helpscoutdocs.com',    name: 'Help Scout' },
    { suf: 'smartjobboard.com',    name: 'SmartJobBoard' },
    { suf: 'uservoice.com',        name: 'UserVoice' },
    { suf: 'pingdom.com',          name: 'Pingdom' },
    { suf: 'tilda.ws',             name: 'Tilda' },
    { suf: 'feedpress.me',         name: 'FeedPress' },
    { suf: 'surveygizmo.com',      name: 'SurveyGizmo' },
    { suf: 'simplebooklet.com',    name: 'Simplebooklet' }
  ];

  function serviceFor(target) {
    var t = String(target || '').toLowerCase().replace(/\.$/, '');
    for (var i = 0; i < SERVICES.length; i++) {
      if (t === SERVICES[i].suf || t.slice(-(SERVICES[i].suf.length + 1)) === '.' + SERVICES[i].suf) return SERVICES[i];
    }
    return null;
  }

  function timeout(ms) {
    var c = new AbortController();
    var t = setTimeout(function () { c.abort(); }, ms);
    return { signal: c.signal, clear: function () { clearTimeout(t); } };
  }

  function baseDomain(raw) {
    var s = String(raw || '').trim().toLowerCase()
      .replace(/^https?:\/\//, '').replace(/^[^/]*@/, '')
      .replace(/^[*]\./, '').replace(/\/.*$/, '').replace(/:\d+$/, '');
    var parts = s.split('.');
    if (parts.length > 2) {
      var two = parts.slice(-2).join('.');
      var known = /^(co|com|net|org|gov|edu|ac|or|ne|go)\.[a-z]{2}$/;
      if (known.test(two) && parts.length > 2) return parts.slice(-3).join('.');
      return two;
    }
    return s;
  }

  function hostOf(raw) {
    return String(raw || '').trim().toLowerCase()
      .replace(/^https?:\/\//, '').replace(/^[^/]*@/, '')
      .replace(/^[*]\./, '').replace(/\/.*$/, '').replace(/:\d+$/, '');
  }

  function hackertarget(domain, log) {
    var t = timeout(15000);
    if (log) log('Certificate transparency is down. Asking the hostsearch API instead …');
    return fetch('https://api.hackertarget.com/hostsearch/?q=' + encodeURIComponent(domain), { signal: t.signal })
      .then(function (r) { return r.text(); })
      .then(function (txt) {
        var hosts = String(txt || '').split(/\r?\n/).map(function (l) { return l.split(',')[0].trim().toLowerCase(); })
          .filter(function (h) { return h && h.indexOf('.') > -1 && h.indexOf(' ') === -1; });
        if (log) log('Hostsearch: ' + hosts.length + ' hostnames for ' + domain + '.');
        return hosts;
      })
      .catch(function (e) { if (log) log('Hostsearch failed too: ' + e.message + '. Use the command sheet for enumeration.'); return []; })
      .then(function (h) { t.clear(); return h; });
  }

  function crtsh(domain, log) {
    var url = 'https://crt.sh/?q=' + encodeURIComponent('%.' + domain) + '&output=json&exclude=expired';
    var t = timeout(25000);
    if (log) log('Certificate transparency: asking crt.sh for *.' + domain + ' …');
    return fetch(url, { signal: t.signal })
      .then(function (r) { if (!r.ok) throw new Error('crt.sh answered ' + r.status); return r.json(); })
      .then(function (rows) {
        var set = {};
        (rows || []).forEach(function (row) {
          String(row.name_value || '').split('\n').forEach(function (n) {
            n = n.trim().toLowerCase().replace(/^\*\./, '');
            if (n && n.indexOf(domain) > -1 && /^[a-z0-9.*_-]+$/.test(n)) set[n] = 1;
          });
        });
        var hosts = Object.keys(set).sort();
        if (log) log('Certificate transparency: ' + hosts.length + ' hostnames for ' + domain + '.');
        return hosts;
      })
      .catch(function (e) {
        if (log) log('Certificate transparency failed: ' + (e.name === 'AbortError' ? 'crt.sh timed out' : e.message) + '.');
        return hackertarget(domain, log);
      })
      .then(function (h) { t.clear(); return h; });
  }

  function resolve(name, type, log) {
    var url = 'https://dns.google/resolve?name=' + encodeURIComponent(name) + '&type=' + (type || 'A');
    var t = timeout(8000);
    return fetch(url, { signal: t.signal })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        t.clear();
        return { status: j.Status, answer: j.Answer || [] };
      })
      .catch(function () { t.clear(); return { status: -1, answer: [] }; });
  }

  /* One asset → candidate leads. onProgress(state, message, counts) */
  function check(asset, onProgress) {
    var log = function (m, extra) { if (onProgress) onProgress(m, extra); };
    var type = asset.type;
    var host = hostOf(asset.raw);
    var base = baseDomain(asset.raw);
    var found = [];
    var seen = {};
    function add(kind, value, detail) {
      var k = kind + '|' + value;
      if (seen[k]) return;
      seen[k] = 1;
      found.push({ kind: kind, value: value, detail: detail || '' });
    }

    log('Resolving ' + host + ' …');
    return resolve(host, 'A').then(function (a) {
      var live = a.answer.filter(function (x) { return x.type === 1; }).length > 0;
      if (live) add('host', host, 'resolves (A record)');
      return resolve(host, 'CNAME');
    }).then(function (c) {
      var chain = c.answer.map(function (x) { return String(x.data || '').replace(/\.$/, ''); });
      if (chain.length) {
        var target = chain[chain.length - 1];
        var svc = serviceFor(target);
        add('cname', host, 'CNAME → ' + target + (svc ? ' (' + svc.name + ')' : ''));
        if (svc) {
          add('takeover', host, 'CNAME → ' + target + ' · ' + svc.name + '. If that resource is unclaimed the provider serves its own error page and the subdomain can be claimed. Open the host and check before you report.');
        }
      }
      if (type !== 'wildcard' && type !== 'domain') return found;

      return crtsh(base, log).then(function (hosts) {
        var limited = hosts.slice(0, 120);
        if (hosts.length > limited.length) log('Limiting to the first ' + limited.length + ' of ' + hosts.length + ' hostnames.');
        var i = 0, suspects = 0;
        function next() {
          if (i >= limited.length) return Promise.resolve(found);
          var h = limited[i++];
          if (h.indexOf('*') > -1) return next();
          return resolve(h, 'A').then(function (a) {
            var alive = a.answer.filter(function (x) { return x.type === 1; }).length > 0;
            add('subdomain', h, alive ? 'live' : 'no A record');
            if (!alive) return null;
            return resolve(h, 'CNAME').then(function (c2) {
              var ch = c2.answer.map(function (x) { return String(x.data || '').replace(/\.$/, ''); });
              if (!ch.length) return null;
              var tg = ch[ch.length - 1];
              var sv = serviceFor(tg);
              if (sv) {
                suspects++;
                add('takeover', h, 'CNAME → ' + tg + ' · ' + sv.name + '. Check the host: if the provider shows its unclaimed-resource page, it is a takeover candidate.');
              }
              return null;
            });
          }).then(function () {
            if (i % 8 === 0) log('Resolving hostnames … ' + i + '/' + limited.length + (suspects ? ' · ' + suspects + ' takeover candidates' : ''));
            return next();
          });
        }
        return next().then(function (f) {
          log('Done. ' + f.length + ' leads, ' + suspects + ' pointing at takeover-prone services.');
          return f;
        });
      });
    });
  }

  global.WBRecon = { check: check, baseDomain: baseDomain, hostOf: hostOf, serviceFor: serviceFor, SERVICES: SERVICES };
})(window);
