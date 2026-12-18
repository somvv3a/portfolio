/* Workbench data: asset types, per-type test checklists, policy rules, vulnerability presets. */
(function (global) {
  'use strict';

  var ASSET_TYPES = {
    web:      { label: 'Web app',         short: 'WEB',  color: '#4aa8ff', hint: 'A site or web application on a host or path.' },
    api:      { label: 'API',             short: 'API',  color: '#a78bfa', hint: 'REST, GraphQL, gRPC or WebSocket surface.' },
    wildcard: { label: 'Wildcard domain', short: 'WILD', color: '#38e08b', hint: 'Every subdomain under the wildcard the program owns.' },
    domain:   { label: 'Domain',          short: 'DNS',  color: '#2dd4bf', hint: 'One apex domain and its DNS records.' },
    mobile:   { label: 'Mobile app',      short: 'MOB',  color: '#f472b6', hint: 'iOS or Android build listed by the program.' },
    desktop:  { label: 'Desktop app',     short: 'DSK',  color: '#fb923c', hint: 'Windows, macOS or Linux client.' },
    source:   { label: 'Source code',     short: 'SRC',  color: '#eab308', hint: 'A repository or source bundle in scope.' },
    host:     { label: 'Host / IP',       short: 'HOST', color: '#94a3b8', hint: 'A single host, IP address or CIDR range.' },
    other:    { label: 'Other',           short: 'ETC',  color: '#8b98a9', hint: 'Hardware, cloud account, anything else listed.' }
  };

  var CHECKS = {
    web: [
      { id:'w1',  cat:'Recon',          t:'Map the attack surface',            h:'Crawl signed in, list every request, read JS bundles for endpoints and flags, check robots.txt, sitemap.xml and source maps.' },
      { id:'w2',  cat:'Recon',          t:'Hunt old and hidden paths',         h:'/admin, /api/v1 vs /v2, /debug, /staging, .git/, .env, *.zip, *.bak. Compare what the UI calls with what exists.' },
      { id:'w3',  cat:'Authentication', t:'Registration and login abuse',      h:'Duplicate accounts on one email, case and unicode tricks, unverified-email access, login response differences.' },
      { id:'w4',  cat:'Authentication', t:'Password reset flow',               h:'Token length and reuse, reset link host header, token in referer, enumeration by response or timing.' },
      { id:'w5',  cat:'Authentication', t:'MFA bypass',                        h:'Skip the step by direct navigation, tamper with the response, reuse an old code, brute force without a limit.' },
      { id:'w6',  cat:'Session',        t:'Session and cookie handling',       h:'HttpOnly, Secure and SameSite flags; session fixation; does logout kill the token server-side.' },
      { id:'w7',  cat:'Access control', t:'IDOR on object references',         h:'Swap IDs in paths, query strings and JSON bodies for objects of a second account you own.' },
      { id:'w8',  cat:'Access control', t:'Forced browsing and hidden methods',h:'Reach admin routes, PUT/DELETE and internal API paths the UI never sends.' },
      { id:'w9',  cat:'Access control', t:'Privilege escalation by mass assignment', h:'Add role, isAdmin, verified, ownerId to profile and signup payloads; see what sticks.' },
      { id:'w10', cat:'Injection',      t:'Cross-site scripting',              h:'Reflected in search and error pages, stored in profile and comments, DOM sinks: innerHTML, location.hash, eval.' },
      { id:'w11', cat:'Injection',      t:'SQL and NoSQL injection',           h:'Filter, sort and search parameters, login forms, JSON bodies. Error-based first, then time-based; stop at proof.' },
      { id:'w12', cat:'Injection',      t:'Template injection',                h:'Fields rendered into emails, PDFs and invoices. Try {{7*7}} and ${7*7} and look for 49 in the output.' },
      { id:'w13', cat:'Injection',      t:'SSRF in server-side fetches',       h:'URL import, webhook setup, image-from-URL, PDF renderers. Point at a host you control; never at internal ranges.' },
      { id:'w14', cat:'Injection',      t:'File upload handling',              h:'Extension and content-type bypass, SVG with script, double extensions, filename traversal, where files are served from.' },
      { id:'w15', cat:'Client-side',    t:'CSRF on state-changing requests',   h:'Drop the token, reuse another session token, JSON content-type exceptions, SameSite gaps on top-level GET.' },
      { id:'w16', cat:'Client-side',    t:'Open redirect and host header',     h:'redirect, next, return_to, OAuth redirect_uri, password-reset host. Does an outside host get accepted.' },
      { id:'w17', cat:'Client-side',    t:'CORS misconfiguration',             h:'Send your own Origin on authenticated endpoints; look for reflection with credentials, null origin, prefix and suffix matches.' },
      { id:'w18', cat:'Business logic', t:'Price, quantity and coupon logic',  h:'Negative values, decimals, currency switch, coupon reuse, race on redeem or withdraw. Prove it with your own account.' },
      { id:'w19', cat:'Business logic', t:'Rate limits and enumeration',       h:'OTP, login, reset, invite codes. Count attempts before a block and note whether the block is per account or per IP.' },
      { id:'w20', cat:'Configuration',  t:'Information disclosure',            h:'Stack traces, .git, .env, Actuator and Django debug pages, directory listing, exposed cloud storage.' },
      { id:'w21', cat:'Configuration',  t:'Security headers and clickjacking', h:'frame-ancestors and X-Frame-Options on sensitive pages, CSP quality. Report only where it enables a real action.' }
    ],
    api: [
      { id:'a1',  cat:'Recon',          t:'Get the API contract',                h:'OpenAPI/Swagger, GraphQL introspection if the policy allows it, then diff the documented surface against what the client calls.' },
      { id:'a2',  cat:'Authentication', t:'Token handling',                      h:'JWT alg none and key confusion, kid injection, no expiry, token in URL or logs, refresh token reuse.' },
      { id:'a3',  cat:'Authentication', t:'Scope and expiry enforcement',        h:'A read-only token performing writes, an expired token accepted, a token from another environment accepted.' },
      { id:'a4',  cat:'Access control', t:'Object-level authorization (BOLA)',   h:'Every route with an ID: read, update and delete another object you own on a second account.' },
      { id:'a5',  cat:'Access control', t:'Function-level authorization (BFLA)', h:'Call admin and internal methods with a low-privilege token; try HTTP method swaps on the same route.' },
      { id:'a6',  cat:'Access control', t:'Mass assignment on create and update',h:'Send fields the schema does not document: role, plan, balance, verified, tenantId.' },
      { id:'a7',  cat:'Injection',      t:'Injection in body, path and headers',  h:'SQL, NoSQL operators ($ne, $gt), template syntax, CRLF in headers, path traversal in file parameters.' },
      { id:'a8',  cat:'Business logic', t:'Pagination, export and bulk limits',  h:'Unbounded limit, offset abuse, bulk export of other tenants, expensive queries that are not rate limited.' },
      { id:'a9',  cat:'Business logic', t:'GraphQL specific abuse',              h:'Field-level authorization, batching to bypass rate limits, alias overloading, internal types in the schema.' },
      { id:'a10', cat:'Configuration',  t:'Error and debug leakage',             h:'Verbose stack traces, debug endpoints, old API versions still live, staging hosts reachable.' },
      { id:'a11', cat:'Client-side',    t:'CORS on the API host',                h:'Origin reflection with credentials, wildcard with credentials, trusting any subdomain you can influence.' },
      { id:'a12', cat:'Realtime',       t:'WebSocket and streaming authz',       h:'Auth on connect, channel subscription across tenants, message replay, server trusting a client-supplied user id.' }
    ]
    ,
    wildcard: [
      { id:'d1',  cat:'Recon',         t:'Enumerate subdomains passively',       h:'crt.sh, passive DNS, certificate transparency, GitHub and JS references. Stay inside the wildcard; the apex may be out of scope.' },
      { id:'d2',  cat:'Recon',         t:'Ports and services on in-scope hosts',  h:'Only if the policy allows automated scanning. Otherwise probe the HTTP and HTTPS services by hand.' },
      { id:'d3',  cat:'Takeover',      t:'Subdomain takeover',                    h:'CNAMEs to unclaimed S3, Heroku, GitHub Pages, Azure, Shopify, Surge. A 404 or "no such app" page is the signal; claim nothing without permission.' },
      { id:'d4',  cat:'Takeover',      t:'Dangling DNS records',                  h:'Hosts that resolve to a deleted service, NXDOMAIN inside the zone, records pointing at IPs you can influence.' },
      { id:'d5',  cat:'Configuration', t:'TLS and certificate problems',          h:'Expired certs, hostname mismatch, weak protocols, mixed content on login pages.' },
      { id:'d6',  cat:'Exposure',      t:'Dev, staging and admin hosts',          h:'Look for env prefixes: dev-, test-, staging-, admin-, jenkins-, gitlab-. Check auth before anything else.' },
      { id:'d7',  cat:'Exposure',      t:'Public storage and backups',            h:'S3/GCS/Azure blob listing, backup archives, .git, .env, database dumps served over HTTP.' },
      { id:'d8',  cat:'Exposure',      t:'Directory listing and index files',     h:'Roots with autoindex on, leftover install scripts, phpinfo, server-status.' },
      { id:'d9',  cat:'Client-side',   t:'Secrets in JS across the estate',       h:'Grep bundles and source maps for API keys, internal hostnames and cloud credentials.' },
      { id:'d10', cat:'Client-side',   t:'Cross-subdomain trust',                 h:'CORS trusting any *.domain, session cookies scoped to the parent domain, postMessage without origin checks.' },
      { id:'d11', cat:'Configuration', t:'Email and DNS hygiene',                 h:'SPF, DKIM, DMARC, dangling MX. Only report if the program pays for it and it has a real impact.' },
      { id:'d12', cat:'Recon',         t:'Screenshot and fingerprint',            h:'What is each host running? Note versions, frameworks and login pages as leads for the deeper tests.' }
    ],
    domain: [
      { id:'n1', cat:'Recon',         t:'DNS records in full',              h:'A, AAAA, CNAME, MX, TXT, NS, CAA. Look for records pointing at services that no longer exist.' },
      { id:'n2', cat:'Takeover',      t:'Dangling records and takeover',    h:'Expired service targets, unclaimed buckets, zone delegation to a provider you can register at.' },
      { id:'n3', cat:'Configuration', t:'Zone transfer',                    h:'AXFR against each nameserver; most refuse, note it if one does not.' },
      { id:'n4', cat:'Configuration', t:'TLS configuration',                h:'Protocol versions, ciphers, HSTS, certificate chain and validity.' },
      { id:'n5', cat:'Configuration', t:'Email security posture',           h:'SPF softfail and DMARC none, with a spoofing proof only if the program accepts it.' },
      { id:'n6', cat:'Exposure',      t:'The site on the apex',             h:'Treat the web service on the domain as a web asset and run the web checklist on it.' }
    ],
    mobile: [
      { id:'m1',  cat:'Recon',          t:'Unpack the app',                h:'apktool and jadx for Android, class-dump or a decrypted IPA for iOS. List endpoints, SDKs, keys and feature flags.' },
      { id:'m2',  cat:'Data storage',   t:'Secrets on disk',               h:'SharedPreferences, UserDefaults, plists, SQLite, logcat and console logs, cached screenshots.' },
      { id:'m3',  cat:'Data storage',   t:'Keychain and Keystore use',     h:'Plaintext tokens, backups allowed with sensitive data, files readable on shared storage.' },
      { id:'m4',  cat:'Components',     t:'Exported Android components',   h:'Activities, services, receivers and providers with exported=true that other apps can invoke.' },
      { id:'m5',  cat:'Components',     t:'Deep links and URL schemes',    h:'Unvalidated parameters, a token in a link, links that open authenticated screens or change state.' },
      { id:'m6',  cat:'Network',        t:'Transport security',            h:'Certificate pinning present, cleartext allowed, does a proxy with a custom CA see the traffic.' },
      { id:'m7',  cat:'Network',        t:'WebView configuration',         h:'JS bridge exposure, file:// access, loading URLs from intent extras, addJavascriptInterface.' },
      { id:'m8',  cat:'Authentication', t:'Biometric and local auth',      h:'Can the local lock be bypassed, is the token readable while locked, is auth checked client-side only.' },
      { id:'m9',  cat:'Authentication', t:'Logout and token lifetime',     h:'Does logout invalidate the token server-side, are refresh tokens reused across devices.' },
      { id:'m10', cat:'Hardening',      t:'Debuggable and tamper flags',   h:'android:debuggable, backup flag, root and jailbreak detection, anti-tamper. Report only what the policy accepts.' },
      { id:'m11', cat:'Data storage',   t:'Screenshots and clipboard',     h:'Sensitive screens without FLAG_SECURE, passwords left on the clipboard, keyboard cache.' },
      { id:'m12', cat:'Business logic', t:'Client-trusted values',         h:'Prices, limits, roles and entitlements decided on the device and accepted by the API unchanged.' }
    ],
    desktop: [
      { id:'k1', cat:'Recon',          t:'Inspect the installed client',    h:'Unpack Electron asar, decompile .NET or Java, run strings. Collect endpoints, update URLs and embedded keys.' },
      { id:'k2', cat:'Updates',        t:'Update mechanism',                h:'Unsigned or HTTP updates, a signature check that can be skipped, an update manifest you can influence.' },
      { id:'k3', cat:'Local',          t:'Files, config and permissions',   h:'Tokens in plaintext config, world-readable install directory, writable binaries.' },
      { id:'k4', cat:'Local',          t:'IPC and embedded browser',        h:'Electron nodeIntegration, exposed ipcRenderer, preload bridging, contextIsolation off.' },
      { id:'k5', cat:'Local',          t:'Local services and debug ports',  h:'A local HTTP server or CDP/devtools port listening on localhost without auth.' },
      { id:'k6', cat:'Local',          t:'Protocol handlers and file types',h:'A custom URL scheme or file association that runs code or opens authenticated views.' },
      { id:'k7', cat:'Authentication', t:'Login and token storage',         h:'OAuth callback handling, refresh tokens on disk, session surviving logout.' },
      { id:'k8', cat:'Business logic', t:'Client-side enforcement',         h:'Licence, plan or feature limits enforced only in the UI.' }
    ],
    source: [
      { id:'s1', cat:'Recon',          t:'Map the codebase',              h:'Entry points, auth middleware, data layer, every place user input reaches a sink.' },
      { id:'s2', cat:'Secrets',        t:'Secrets in history and config', h:'git log -p, CI files, .env examples, hardcoded keys and tokens that still work.' },
      { id:'s3', cat:'Dependencies',   t:'Vulnerable dependencies',       h:'Known CVEs in the lockfile; report only if the vulnerable path is reachable and the policy covers it.' },
      { id:'s4', cat:'Access control', t:'Missing authorization checks',  h:'Handlers that read an object by ID without an ownership check; compare with the tests that exist.' },
      { id:'s5', cat:'Injection',      t:'Dangerous sinks',               h:'Query building, template rendering, shell calls, deserialization, path joins, archive extraction.' },
      { id:'s6', cat:'CI/CD',          t:'Workflow injection',            h:'pull_request_target with a checkout of untrusted code, secrets echoed in logs, self-hosted runners.' },
      { id:'s7', cat:'Crypto',         t:'Cryptography',                  h:'Hardcoded keys, weak RNG, ECB mode, custom crypto, predictable reset tokens.' },
      { id:'s8', cat:'Logic',          t:'Race conditions',               h:'TOCTOU on file operations, double spend, concurrent updates to the same row.' }
    ],
    host: [
      { id:'h1', cat:'Recon',          t:'Identify exposed services',      h:'Banner, TLS cert and HTTP headers on each open port. Only scan ports if the policy allows it.' },
      { id:'h2', cat:'Exposure',       t:'Management interfaces',          h:'Admin panels, databases, caches, CI runners, dashboards reachable without a network boundary.' },
      { id:'h3', cat:'Authentication', t:'Default and empty credentials',  h:'Known defaults on management software; try only the ones the policy allows.' },
      { id:'h4', cat:'Configuration',  t:'Outdated software',              h:'Versions with public CVEs that are reachable and exploitable without harm.' },
      { id:'h5', cat:'Configuration',  t:'TLS and certificates',           h:'Expired, self-signed, weak protocols, SNI mismatch.' },
      { id:'h6', cat:'Exposure',       t:'Unauthenticated endpoints',      h:'/metrics, /health, /debug/pprof, /actuator, /server-status and the data they return.' },
      { id:'h7', cat:'Injection',      t:'Input handling of the service',  h:'If the service itself is in scope, test its own parameters with the same discipline as a web app.' },
      { id:'h8', cat:'Configuration',  t:'Open proxies and relays',        h:'Open SMTP relay, open proxy, exposed Docker API, unauthenticated Redis or Elasticsearch.' }
    ],
    other: [
      { id:'o1', cat:'Recon',   t:'Describe the asset precisely',      h:'What is it, where does it run, who can reach it, what does the program say is allowed on it.' },
      { id:'o2', cat:'Scope',   t:'Confirm the rules for this asset',  h:'Ask the program before testing anything ambiguous. A wrong assumption here is the expensive kind.' },
      { id:'o3', cat:'Testing', t:'Apply the closest checklist',       h:'Pick the type that matches best (web, API, mobile, host) and work that list.' }
    ]
  };

  var STATUSES = [
    { id:'todo',    label:'Not tested' },
    { id:'testing', label:'Testing' },
    { id:'clean',   label:'Tested, clean' },
    { id:'finding', label:'Finding' },
    { id:'blocked', label:'Blocked' },
    { id:'na',      label:'Not applicable' }
  ];

  var POLICY_RULES = [
    { id:'p1',  t:'I read the whole policy and the scope list', d:'Not the summary card. The full policy page, including the banned techniques.' },
    { id:'p2',  t:'Every asset I test is explicitly in scope', d:'If it is not on the list, it is out. Named in chat is not in scope.' },
    { id:'p3',  t:'Automated scanning is allowed, or I am not using it', d:'Many programs ban scanners outright. Manual testing is the default.' },
    { id:'p4',  t:'I stay inside the rate limits the policy sets', d:'No load, no fuzzing at scale, no DoS, even as a test.' },
    { id:'p5',  t:'I only touch accounts and data I created', d:'Two accounts of your own cover most authorization bugs.' },
    { id:'p6',  t:'No social engineering, phishing or physical access', d:'Unless the program runs a separate, opt-in track for it.' },
    { id:'p7',  t:'I stop at the minimum proof', d:'One record, one screenshot. No exfiltration, no changes beyond the PoC, no persistence.' },
    { id:'p8',  t:'If I reach real user data, I stop and report it', d:'Immediately, with what happened, before anything else.' },
    { id:'p9',  t:'I keep it private until disclosure is allowed', d:'No public writeups, no tweets, no sharing with friends.' },
    { id:'p10', t:'I know how to report and what is excluded', d:'Out-of-scope bug classes, known issues, duplicate rules and the safe-harbour terms.' }
  ];

  /* Vulnerability presets: default CVSS 3.1 base vectors and remediation text. */
  var VULN_TYPES = [
    { id:'xss-stored', label:'Stored XSS', cat:'Injection', cvss:'AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N',
      rem:'Encode output for its context (HTML, attribute, URL, JS), sanitise rich text against an allow-list on the server, and add a Content-Security-Policy that blocks inline script.' },
    { id:'xss-reflected', label:'Reflected XSS', cat:'Injection', cvss:'AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N',
      rem:'Context-aware output encoding on every reflected value, plus a strict CSP. Do not rely on input filtering alone.' },
    { id:'sqli', label:'SQL injection', cat:'Injection', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
      rem:'Use parameterised queries for every value, remove string concatenation from query building, and give the application a least-privilege database account.' },
    { id:'idor', label:'IDOR / broken object authorization', cat:'Access control', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N',
      rem:'Authorise every object access on the server against the authenticated principal. Unguessable IDs are a second layer, never the first.' },
    { id:'priv-esc', label:'Privilege escalation', cat:'Access control', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H',
      rem:'Check authorization server-side for each privileged action, and allow-list the fields a client may set so role and ownership cannot be assigned by the request.' },
    { id:'auth-bypass', label:'Authentication bypass', cat:'Authentication', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
      rem:'Enforce authentication in one server-side middleware, fail closed, and never trust client-side state to decide who the user is.' },
    { id:'ssrf', label:'Server-side request forgery', cat:'Injection', cvss:'AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:L/A:N',
      rem:'Allow-list outbound destinations, resolve and reject private and link-local ranges after DNS, block redirects into them, and run fetchers in a network segment with no internal reach.' },
    { id:'csrf', label:'CSRF', cat:'Client-side', cvss:'AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:N',
      rem:'Require a per-session anti-CSRF token on state-changing requests, and set session cookies SameSite=Lax or Strict.' },
    { id:'open-redirect', label:'Open redirect', cat:'Client-side', cvss:'AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:N/A:N',
      rem:'Accept only relative paths or an allow-list of destinations, and reject anything with a scheme or a leading double slash.' },
    { id:'takeover', label:'Subdomain takeover', cat:'Configuration', cvss:'AV:N/AC:L/PR:N/UI:N/S:C/C:L/I:L/A:N',
      rem:'Remove the dangling DNS record or re-claim the service, and add a periodic check for records pointing at unclaimed third-party targets.' },
    { id:'info-disc', label:'Information disclosure', cat:'Configuration', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N',
      rem:'Turn off debug and verbose errors in production, remove leftover files and version control data from the web root, and restrict storage listings.' },
    { id:'rate-limit', label:'Missing rate limit / brute force', cat:'Business logic', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N',
      rem:'Rate limit per account and per IP on OTP, login and reset endpoints, add exponential backoff and lockout, and cap attempts per code.' },
    { id:'logic', label:'Business logic flaw', cat:'Business logic', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:N',
      rem:'Validate amounts, quantities and state transitions on the server, and make redeem and checkout steps idempotent and transactional.' },
    { id:'upload-rce', label:'File upload to code execution', cat:'Injection', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H',
      rem:'Validate type by content rather than extension, store uploads outside the web root or in object storage, serve them with a fixed content type, and never execute them.' },
    { id:'graphql-authz', label:'GraphQL authorization gap', cat:'Access control', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N',
      rem:'Authorise each field and mutation on the server, disable introspection in production if the policy allows, and cap query depth and batching.' },
    { id:'host-header', label:'Host header injection', cat:'Client-side', cvss:'AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:N',
      rem:'Build absolute URLs from a configured canonical host, never from the request Host header, and validate it against an allow-list.' },
    { id:'secrets', label:'Exposed secret / API key', cat:'Configuration', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N',
      rem:'Remove the secret from client bundles and history, rotate it, and keep server-side credentials out of anything a browser can download.' },
    { id:'mobile-storage', label:'Insecure mobile data storage', cat:'Data storage', cvss:'AV:P/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N',
      rem:'Store tokens in the Keychain or Keystore, disable backups of sensitive files, and clear caches and clipboard on logout.' },
    { id:'mobile-export', label:'Exported mobile component', cat:'Components', cvss:'AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N',
      rem:'Set exported=false unless another app must call it, and require a permission or signature check on every exported entry point.' },
    { id:'default-creds', label:'Default credentials', cat:'Authentication', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
      rem:'Remove default accounts, force a credential change on first login, and restrict the management interface to a trusted network.' },
    { id:'other', label:'Other / describe it yourself', cat:'Other', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:N',
      rem:'Describe the fix in your own words: what the code should check, and where.' }
  ];

  /* Command sheet per asset type: phase (passive/active/intrusive), the exact command, what to look for. */
  var COMMANDS = {
    web: [
      { ph:'passive', t:'Fingerprint the stack', cmd:'whatweb -a 3 https://TARGET', look:'Old frameworks, server versions, admin paths in the plugins list.' },
      { ph:'passive', t:'Read the headers and cookies', cmd:'curl -sI https://TARGET', look:'Missing HSTS, SameSite=None, a session cookie without HttpOnly, a stack that names itself.' },
      { ph:'passive', t:'Collect old URLs', cmd:'gau TARGET --subs | anew urls.txt', look:'Endpoints that no longer exist in the UI but still answer.' },
      { ph:'passive', t:'Crawl with JS parsing', cmd:'katana -u https://TARGET -jc -d 3 -o crawl.txt', look:'API calls the UI makes that are not linked anywhere.' },
      { ph:'active', t:'Probe the hidden paths', cmd:'ffuf -u https://TARGET/FUZZ -w ~/wordlists/common.txt -mc 200,204,301,302,401,403 -rate 20', look:'200 and 403 both matter: 403 means it exists and you are not allowed.' },
      { ph:'active', t:'Templated checks', cmd:'nuclei -l crawl.txt -severity low,medium,high,critical -rl 20 -o nuclei.txt', look:'Every hit is a lead, not a finding. Open the template and reproduce it by hand.' },
      { ph:'intrusive', t:'Parameter discovery', cmd:'arjun -u https://TARGET/api/endpoint -m GET', look:'Hidden parameters that change the response. Needs a policy that allows fuzzing.' },
      { ph:'intrusive', t:'Confirm a suspected injection', cmd:'sqlmap -u "https://TARGET/item?id=1" --batch --level=2 --risk=1 --technique=BE', look:'Only after a manual test suggests it. Keep risk at 1 and stop at the first confirmed read.' }
    ],
    api: [
      { ph:'passive', t:'Fetch the contract', cmd:'curl -s https://api.TARGET/openapi.json | jq ".paths | keys"', look:'Routes the client never calls: admin, internal, v2 endpoints.' },
      { ph:'passive', t:'List the auth surface', cmd:'curl -s -X POST https://api.TARGET/graphql -H "Content-Type: application/json" -d \'{"query":"{__schema{types{name}}}"}\'', look:'Internal types in the schema, mutations without obvious authorization.' },
      { ph:'passive', t:'Watch a real session', cmd:'mitmproxy --mode regular -p 8080', look:'How the token is sent, what the client trusts, which ids are sequential.' },
      { ph:'active', t:'Enumerate routes', cmd:'ffuf -u https://api.TARGET/v1/FUZZ -w ~/wordlists/api-endpoints.txt -mc all -fc 404 -rate 20', look:'Any route that answers without a token is worth a look.' },
      { ph:'active', t:'Compare two accounts', cmd:'curl -s https://api.TARGET/v1/invoices/ID -H "Authorization: Bearer $ATTACKER_TOKEN"', look:'200 with another tenant data is the whole bug. Do it with two accounts you own.' },
      { ph:'intrusive', t:'Method and content-type swaps', cmd:'curl -s -X PUT https://api.TARGET/v1/users/me -H "Content-Type: text/plain" -d \'{"role":"admin"}\'', look:'A 200 where the UI only allows GET, or a field that sticks.' }
    ],
    wildcard: [
      { ph:'passive', t:'Enumerate subdomains', cmd:'subfinder -d TARGET -all -silent | anew subs.txt', look:'Anything that looks like dev, staging, admin, jenkins, internal.' },
      { ph:'passive', t:'Resolve them', cmd:'dnsx -l subs.txt -a -resp -silent -o resolved.txt', look:'Hosts pointing at cloud providers: S3, Heroku, Azure, GitHub Pages.' },
      { ph:'passive', t:'Fingerprint the live ones', cmd:'httpx -l subs.txt -title -tech-detect -status-code -silent -o live.txt', look:'Default install pages, directory listings, login panels, 404 pages from a host that should exist.' },
      { ph:'passive', t:'Screenshot the estate', cmd:'gowitness file -f live.txt -P shots/', look:'Which host is a forgotten copy of the main app.' },
      { ph:'active', t:'Takeover candidates', cmd:'nuclei -l subs.txt -t http/takeovers/ -rl 10', look:'A dangling CNAME answering with the provider error page. Do not claim the resource.' },
      { ph:'active', t:'TLS and certs', cmd:'tlsx -l subs.txt -silent -san -cn -expired', look:'Expired or mismatched certs on a host the program owns.' },
      { ph:'intrusive', t:'Ports on the in-scope hosts', cmd:'nmap -sV -Pn -T3 -p 80,443,8080,8443,22,3306,6379 -iL resolved.txt', look:'Only if the policy allows scanning. Databases and caches reachable from the internet are the prize.' }
    ],
    domain: [
      { ph:'passive', t:'All the records', cmd:'dig +short A AAAA MX TXT NS CAA TARGET', look:'Records pointing at a service that no longer exists.' },
      { ph:'passive', t:'Zone transfer', cmd:'dig AXFR @$(dig +short NS TARGET | head -1) TARGET', look:'A full zone means every host at once. Most refuse.' },
      { ph:'active', t:'TLS posture', cmd:'testssl.sh --quiet TARGET', look:'Weak protocols, expired chain, no HSTS.' },
      { ph:'active', t:'Email posture', cmd:'dig +short TXT TARGET | grep -i spf', look:'Softfail with no DMARC. Only report it if the program pays for it.' }
    ],
    mobile: [
      { ph:'passive', t:'Unpack the APK', cmd:'apktool d app.apk -o apk/ && jadx -d src/ app.apk', look:'Endpoints, SDKs, feature flags, hardcoded hosts.' },
      { ph:'passive', t:'Grep for secrets', cmd:'grep -rEi "api[_-]?key|secret|token|password" src/ | head -50', look:'A live key in the client is a finding; a public SDK key is not.' },
      { ph:'passive', t:'Read the manifest', cmd:'grep -E "exported|debuggable|allowBackup|usesCleartextTraffic" apk/AndroidManifest.xml', look:'exported=true on an activity that takes data from an intent.' },
      { ph:'active', t:'Watch the traffic', cmd:'mitmproxy -p 8080  # then set the device proxy and install the CA', look:'What the app sends, and whether pinning blocks you.' },
      { ph:'intrusive', t:'Runtime inspection', cmd:'objection -g com.example.app explore', look:'What is in memory and on disk while signed in. Needs a rooted or patched device.' }
    ],
    desktop: [
      { ph:'passive', t:'Unpack an Electron build', cmd:'npx asar extract app.asar out/ && ls out/', look:'The main process code, IPC handlers, update URLs.' },
      { ph:'passive', t:'Strings for endpoints and keys', cmd:'strings binary | grep -Ei "https?://|api_key|secret" | sort -u', look:'Internal hosts and embedded credentials.' },
      { ph:'active', t:'Watch local traffic and ports', cmd:'sudo lsof -iTCP -sTCP:LISTEN -P -n | grep -i appname', look:'A local port with no auth that the web UI trusts.' }
    ],
    source: [
      { ph:'passive', t:'Clone and map', cmd:'git clone REPO && cd repo && git log --oneline | head -20', look:'The auth middleware and every handler that reads an object by id.' },
      { ph:'passive', t:'Secrets in history', cmd:'trufflehog git file://. --only-verified', look:'A key that still works is a real finding; a dead one is a cleanup note.' },
      { ph:'passive', t:'Static analysis', cmd:'semgrep --config auto .', look:'Input reaching a sink: query building, exec, template render, path join.' },
      { ph:'active', t:'Dangerous calls', cmd:'grep -rnE "exec\\(|eval\\(|innerHTML|pickle.loads|yaml.load" . | head -40', look:'Whether the input is user controlled and reachable.' }
    ],
    host: [
      { ph:'passive', t:'What is answering', cmd:'curl -sI http://HOST && curl -skI https://HOST', look:'Server header, redirect target, default page.' },
      { ph:'passive', t:'TLS', cmd:'testssl.sh --quiet HOST:443', look:'Expired, self-signed, weak ciphers.' },
      { ph:'active', t:'Service versions', cmd:'nmap -sV -Pn -T3 HOST', look:'Only if the policy allows it. Old versions with a public CVE are the lead.' },
      { ph:'active', t:'Exposed endpoints', cmd:'for p in /metrics /health /actuator /server-status /.git/config; do echo "== $p"; curl -s -o /dev/null -w "%{http_code}\\n" https://HOST$p; done', look:'A 200 on /metrics or /.git/config is usually a report on its own.' }
    ],
    other: [
      { ph:'passive', t:'Confirm what it is', cmd:'curl -sI https://TARGET', look:'What the service claims to be, and which of the other checklists fits it.' }
    ]
  };

  /* Turn raw tool output into candidate leads. Pure text parsing, no network. */
  function parseToolOutput(text) {
    var out = [], seen = {};
    function add(kind, value, detail, extra) {
      var k = kind + '|' + value;
      if (!value || seen[k]) return;
      seen[k] = 1;
      out.push({ id: 'c_' + Math.random().toString(36).slice(2, 8), kind: kind, value: value, detail: detail || '', extra: extra || '', status: 'new' });
    }
    var TAKEOVER = /(no such app|there isn.t a github pages site here|nosuchbucket|no such bucket|project not found|repository not found|heroku \| no such app|unrecognized domain|does not exist in our system|fastly error: unknown domain|this domain is not configured)/i;
    var HOST = /^(?:\*\.)?([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
    var URLRE = /https?:\/\/[^\s'"<>\]\)]+/i;

    String(text || '').split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim();
      if (!line || line.length > 400) return;
      var m, host, status, title;

      // httpx: https://host [200] [Title] [tech]
      m = line.match(/^(https?:\/\/[^\s\[]+)\s*\[(\d{3})\]\s*(?:\[([^\]]*)\])?/);
      if (m) {
        if (TAKEOVER.test(line)) {
          add('takeover', m[1].replace(/^https?:\/\//, '').replace(/\/.*$/, ''), 'HTTP ' + m[2] + (m[3] ? ' · ' + m[3] : ''));
        } else {
          add('host', m[1], 'HTTP ' + m[2] + (m[3] ? ' · ' + m[3] : ''), m[2]);
        }
        return;
      }
      // takeover phrasing anywhere in the line
      if (TAKEOVER.test(line)) {
        m = line.match(URLRE);
        host = m ? m[0] : line.split(/\s+/)[0];
        add('takeover', host.replace(/^https?:\/\//, '').replace(/\/.*$/, ''), line.slice(0, 140));
        return;
      }
      // nuclei: [template-id] [proto] [severity] url
      m = line.match(/^\[([a-z0-9\-_:.]+)\]\s*\[[a-z]+\]\s*\[([a-z]+)\]\s*(\S+)/i);
      if (m) {
        add('nuclei', m[3], m[1] + ' · ' + m[2].toUpperCase(), m[2]);
        return;
      }
      // ffuf: path [Status: 200, Size: 1234, Words: 12, Lines: 3]
      m = line.match(/^(\S+)\s*\[Status:\s*(\d{3})/i);
      if (m) {
        add('path', m[1], 'HTTP ' + m[2], m[2]);
        return;
      }
      // gobuster / dirb: /admin (Status: 200) [Size: 1234]
      m = line.match(/^(\/\S*)\s+\(Status:\s*(\d{3})\)/i);
      if (m) {
        add('path', m[1], 'HTTP ' + m[2], m[2]);
        return;
      }
      // nmap-ish: 80/tcp open http
      m = line.match(/^(\d{1,5})\/tcp\s+open\s+(\S+)/);
      if (m) {
        add('port', m[1] + '/tcp', m[2]);
        return;
      }
      // host:port
      m = line.match(/^([a-z0-9.-]+\.[a-z]{2,}):(\d{2,5})$/i);
      if (m) {
        add('host', m[1], 'port ' + m[2]);
        return;
      }
      // bare hostname
      if (HOST.test(line)) { add('subdomain', line.toLowerCase(), ''); return; }
      // a url with a path but no metadata
      m = line.match(/^(https?:\/\/\S+)$/i);
      if (m) { add('url', m[1], ''); return; }
    });
    return out;
  }

  global.WBData = {
    ASSET_TYPES: ASSET_TYPES,
    CHECKS: CHECKS,
    STATUSES: STATUSES,
    POLICY_RULES: POLICY_RULES,
    VULN_TYPES: VULN_TYPES,
    COMMANDS: COMMANDS,
    parseToolOutput: parseToolOutput
  };
})(window);
