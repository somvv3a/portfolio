/* Workbench UI localisation: English source strings → Arabic. The report itself stays English. */
(function (global) {
  'use strict';
  var AR = {
    /* chrome */
    'Scope in. Test plan, findings and report out.': 'الـ scope جوّه. خطة شغل، ثغرات، وتقرير برّه.',
    'No program yet': 'مفيش برنامج لسه',
    'Active program': 'البرنامج الحالي',
    'Data and backups': 'البيانات والنسخ',
    'Program': 'البرنامج', 'Scope': 'الـ Scope', 'Findings': 'الثغرات', 'Report': 'التقرير',
    'Saved': 'محفوظ', 'Saving': 'بيتحفظ', 'Not saved': 'مش بيتحفظ',
    'Export backup (.json)': 'نزّل نسخة (.json)',
    'Import backup': 'ارجع نسخة',
    'Load demo program': 'حمّل برنامج تجريبي',
    'Erase everything': 'امسح كل حاجة',
    'Everything is stored in this browser only.': 'كل حاجة متخزنة في المتصفح ده بس.',

    /* empty state */
    'Turn a scope list into a plan you can work.': 'حوّل ليستة الـ scope لخطة شغل تمشي عليها.',
    'Paste a bug bounty program link and its scope. Workbench breaks the scope into assets, gives each asset type the tests that matter, tracks what you tried, and writes the report when you find something.':
      'حط لينك البرنامج والـ scope بتاعه. Workbench يقسمهم أصول، ويدّي كل نوع الاختبارات اللي تفرق، ويسجّل اللي جرّبته، ويكتب التقرير لما تلاقي حاجة.',
    'Add a program': 'ضيف برنامج',
    'Load a demo program': 'حمّل برنامج تجريبي',
    'Paste the scope': 'حط الـ scope',
    'One asset per line, straight from the program page. Workbench sorts them into web, API, mobile, DNS and the rest.':
      'أصل في كل سطر، زي ما هو في صفحة البرنامج. Workbench يرتبهم ويب و API وموبايل و DNS والباقي.',
    'Work the checklist': 'اشتغل على التشيك ليست',
    'Each asset gets the tests that fit its type, with a short note on how to approach each one.':
      'كل أصل بياخد الاختبارات اللي تناسب نوعه، ومعاها سطر بيقولك تبدأ إزاي.',
    'Write the report': 'اكتب التقرير',
    'Log the finding, score it with CVSS, and generate a writeup you can paste into the submission form.':
      'سجّل الثغرة، احسبها بـ CVSS، وطلّع تقرير جاهز تلزقه في فورم التقديم.',
    'Everything stays in this browser. Nothing is uploaded, and Workbench never touches an asset.':
      'كل حاجة بتفضل في المتصفح ده. مفيش حاجة بتترفع، و Workbench مش بيلمس أي أصل.',

    /* program tab */
    'Assets': 'الأصول', 'Checklist done': 'خلص من التشيك ليست', 'Rules read': 'قواعد مقروءة',
    'Where the scope lives. The link is for you, Workbench does not open it.':
      'مكان الـ scope. اللينك ليك انت، Workbench مش بيفتحه.',
    'New program': 'برنامج جديد',
    'Program name': 'اسم البرنامج', 'Program link': 'لينك البرنامج',
    'Paste the program URL and the platform is detected for you.': 'حط لينك البرنامج والمنصة بتتعرف لوحدها.',
    'Detected platform: ': 'المنصة: ',
    'Copy the in-scope list from the policy page. One asset per line; an “out of scope” heading is picked up too.':
      'انقل ليستة الـ in scope من صفحة الـ policy. أصل في كل سطر، وعنوان "out of scope" بيتقرا لوحده.',
    'Scope list': 'ليستة الـ Scope',
    'Build the plan': 'اعمل الخطة',
    'Nothing parsed yet': 'لسه مفيش حاجة اتقرأت',
    'Out of scope — never touch': 'خارج الـ scope — متلمسهاش',
    'Policy notes for yourself': 'ملاحظاتك عن الـ policy',
    'Rules before you test': 'قواعد قبل ما تبدأ',
    'Tick these once per program. They are the difference between a paid report and a banned account.':
      'علّم عليهم مرة لكل برنامج. الفرق بين تقرير مدفوع وحساب مقفول.',

    /* scope tab */
    'Left to test': 'باقي تختبره',
    'Filter assets': 'فلتر الأصول', 'All assets': 'كل الأصول', 'Not finished': 'لسه مخلصش',
    'Has findings': 'فيه ثغرات', 'Finished': 'خلص',
    'Expand all': 'افتح الكل', 'Collapse': 'اقفل الكل',
    'No assets yet': 'لسه مفيش أصول',
    'Paste the scope on the Program tab and press “Build the plan”.': 'حط الـ scope في تاب البرنامج وادوس "اعمل الخطة".',
    'Nothing matches': 'مفيش حاجة مطابقة', 'Clear the filter to see every asset.': 'شيل الفلتر تشوف كل الأصول.',
    'Asset type': 'نوع الأصل', 'Note about this asset': 'ملاحظة عن الأصل', 'Remove': 'شيل',
    'Not tested': 'متجربش', 'Testing': 'بجربه', 'Tested, clean': 'جربته ونضيف',
    'Finding': 'ثغرة', 'Blocked': 'متوقف', 'Not applicable': 'مش منطبق',
    '+ note': '+ ملاحظة', 'Note ✓': 'ملاحظة ✓',
    'Checks that run in this tab': 'فحوصات بتشتغل هنا',
    'Run checks': 'شغّل الفحوصات', 'Running…': 'بيشتغل…',
    'Certificate transparency (crt.sh, hostsearch as fallback), DNS and CNAME resolution (dns.google) and takeover fingerprinting. Public APIs, no install, nothing leaves this tab.':
      'شهادات SSL (crt.sh، و hostsearch كبديل)، و DNS و CNAME (dns.google)، ومطابقة بصمات الـ takeover. APIs عامة، مفيش تنزيل، ومفيش حاجة بتطلع من التاب.',
    'Everything in the command sheet below runs on your machine, not here: subfinder, httpx, ffuf, nuclei, nmap.':
      'كل حاجة في ورقة الأوامر تحت بتشتغل على جهازك مش هنا: subfinder, httpx, ffuf, nuclei, nmap.',
    'Commands to run': 'أوامر تشغّلها', 'Paste tool output': 'الزق ناتج الأداة',
    'Read the output': 'اقرا الناتج', 'Clear leads': 'امسح الترشيحات',
    'Accept': 'اعتمد', 'Dismiss': 'ارفض', 'in findings': 'في الثغرات', 'dismissed': 'مرفوض',
    'Passive': 'سلبي', 'Active': 'نشط', 'Intrusive': 'عدواني',
    'Reads public data. Safe to run.': 'بيقرا بيانات عامة. آمن.',
    'Sends probes to the target. Only if the policy allows it.': 'بيبعت طلبات للهدف. بس لو الـ policy تسمح.',
    'Can change data or draw attention. Confirm the policy first.': 'ممكن يغيّر بيانات أو يلفت نظر. اتأكد من الـ policy الأول.',
    'Look for: ': 'دوّر على: ',
    'Copy': 'انسخ', 'Command copied.': 'الأمر اتنسخ.',
    'Run these on your own machine. TARGET is this asset: ': 'شغّلهم على جهازك. TARGET هو الأصل ده: ',
    'Passive first, always.': 'السلبي الأول دايمًا.',
    'Paste the raw output of any command above. It reads subdomains, live hosts, takeover pages, exposed paths, open ports and nuclei hits into candidate leads. Nothing leaves this browser.':
      'الزق ناتج أي أمر من اللي فوق. بيقرا السبردومينات، الهوستات الشغالة، صفحات الـ takeover، المسارات المكشوفة، البورتات، ونتايج nuclei ويحوّلها لترشيحات. مفيش حاجة بتطلع من المتصفح.',

    /* findings */
    'Critical + high': 'خطير + عالي', 'In triage': 'تحت المراجعة', 'Resolved': 'اتقفلت',
    'New finding': 'ثغرة جديدة', 'Untitled finding': 'ثغرة بدون عنوان', 'no asset': 'مفيش أصل',
    'Draft': 'مسودة', 'Ready to submit': 'جاهزة للتقديم', 'Submitted': 'اتقدمت',
    'Triaged': 'اتفرزت', 'Resolved / paid': 'اتقفلت / اتدفعت', 'Duplicate': 'مكررة',
    'Informative / N/A': 'معلوماتية / مش منطبقة',
    'No findings yet': 'لسه مفيش ثغرات',
    'A finding starts as a draft, gets a CVSS score, and turns into a report when you are ready to submit.':
      'الثغرة بتبدأ مسودة، بتاخد درجة CVSS، وتبقى تقرير لما تجهز تقدّمها.',

    /* sheet */
    'Title': 'العنوان', 'Affected asset': 'الأصل المصاب', 'Status': 'الحالة',
    'Vulnerability type — sets the score and the fix': 'نوع الثغرة — بيحدد الدرجة والإصلاح',
    'CVSS 3.1 base score': 'درجة CVSS 3.1',
    'Or paste a vector: CVSS:3.1/AV:N/AC:L/...': 'أو الزق الفيكتور: CVSS:3.1/AV:N/AC:L/...',
    'Summary': 'الملخص', 'Steps to reproduce': 'خطوات التكرار', 'Impact': 'الأثر',
    'Remediation': 'الإصلاح', 'Evidence and proof of concept': 'الدليل وإثبات المفهوم',
    'Ask the assistant': 'اسأل المساعد',
    'Suggest severity': 'اقترح الشدة', 'Tighten the summary': 'قصّر الملخص',
    'Clean up the steps': 'رتّب الخطوات', 'Write the impact': 'اكتب الأثر',
    'Needs a free Gemini key, set on the Report tab. Everything else works without it.':
      'محتاج مفتاح Gemini مجاني، بيتحط في تاب التقرير. كل حاجة تانية شغالة من غيره.',
    'Delete': 'امسح', 'Open report': 'افتح التقرير', 'Done': 'تمام',
    'What the flaw is, where it lives, and why it matters. Three sentences a triager can read without context.':
      'الثغرة إيه، فين، وليه مهمة. تلات جمل يقدر أي حد يفهمها من غير سياق.',
    'What an attacker gets: whose data, how much of it, and what it costs the business.':
      'المهاجم بياخد إيه: بيانات مين، قد إيه، وبتكلف الشركة إيه.',
    'The fix, specifically enough for an engineer to act on.': 'الإصلاح، بشكل واضح يكفي المهندس يتصرف.',
    'The raw request and response, the account you used, screenshot names. No real user data.':
      'الريكوست والريسبونس، الحساب اللي استخدمته، أسماء الصور. بدون بيانات مستخدمين حقيقية.',

    /* report */
    'Submission writeup': 'نص التقديم', 'Download .md': 'نزّل .md',
    'Before you submit': 'قبل ما تقدّم',
    'Nothing to report yet': 'لسه مفيش حاجة تتقدم',
    'Add a finding on the Findings tab and the writeup appears here, ready to paste into the program\'s submission form.':
      'ضيف ثغرة في تاب الثغرات، والتقرير هيظهر هنا جاهز تلزقه في فورم التقديم.',
    'Assistant': 'المساعد',
    'Optional. Helps write the report, tighten a summary and sanity-check a severity.':
      'اختياري. بيساعدك تكتب التقرير، تقصّر الملخص، وتتأكد من الشدة.',
    'Key saved': 'المفتاح محفوظ', 'No key': 'مفيش مفتاح',
    'Get a free key.': 'هات مفتاح مجاني.',
    'Replace key': 'غيّر المفتاح', 'Gemini API key': 'مفتاح Gemini', 'Model': 'الموديل',
    'Save key': 'احفظ المفتاح', 'Remove key': 'شيل المفتاح',
    'On the selected finding': 'على الثغرة المختارة',
    'Draft the writeup': 'اكتب مسودة التقرير', 'Check the severity': 'راجع الشدة',
    'Assistant output': 'ناتج المساعد', 'Clear': 'امسح', 'Undo': 'تراجع',
    'Reproduced twice from a clean session': 'كررتها مرتين من جلسة نضيفة',
    'Used two accounts I created, never another person\'s': 'استخدمت حسابين أنا عملتهم، مش حساب حد تاني',
    'Evidence contains only my own data': 'الدليل فيه بياناتي أنا بس',
    'No out-of-scope asset and no third-party service touched': 'مفيش أصل خارج الـ scope ولا خدمة طرف تالت اتلمست',
    'Raw request and response pasted, secrets masked': 'الريكوست والريسبونس ملزوقين، والأسرار متشالة',
    'Impact written in business terms, not just the payload': 'الأثر مكتوب بلغة البيزنس مش البايلود بس',
    'Remediation specific enough for an engineer to act on': 'الإصلاح واضح كفاية للمهندس',
    'Checked the program\'s excluded bug classes before submitting': 'راجعت أنواع الثغرات المستثناة قبل التقديم',
    'The assistant only rewrites what you give it. It is told not to invent evidence, but read every line before you submit: a report you did not check is worse than no report.':
      'المساعد بيعيد صياغة اللي انت كتبته بس. متقولّوش يخترع دليل، بس اقرا كل سطر قبل التقديم: تقرير مش متراجع أسوأ من مفيش تقرير.',

    /* checklist items — web */
    'Map the attack surface': 'ارسم سطح الهجوم',
    'Crawl signed in, list every request, read JS bundles for endpoints and flags, check robots.txt, sitemap.xml and source maps.':
      'امشي في الموقع وانت مسجل دخول، سجّل كل ريكوست، اقرا ملفات JS عشان تلاقي endpoints وفلاجز، وشوف robots.txt و sitemap.xml والـ source maps.',
    'Hunt old and hidden paths': 'دوّر على مسارات قديمة ومخفية',
    '/admin, /api/v1 vs /v2, /debug, /staging, .git/, .env, *.zip, *.bak. Compare what the UI calls with what exists.':
      '/admin و /api/v1 قصاد /v2 و /debug و /staging و .git/ و .env و *.zip و *.bak. قارن اللي الواجهة بتناديه باللي موجود فعلاً.',
    'Registration and login abuse': 'استغلال التسجيل والدخول',
    'Duplicate accounts on one email, case and unicode tricks, unverified-email access, login response differences.':
      'حسابين بنفس الإيميل، حروف كبيرة وصغيرة ويونيكود، دخول قبل تأكيد الإيميل، وفرق الرد في تسجيل الدخول.',
    'Password reset flow': 'مسار استعادة كلمة السر',
    'Token length and reuse, reset link host header, token in referer, enumeration by response or timing.':
      'طول التوكن وإعادة استخدامه، الهوست هيدر في لينك الاستعادة، التوكن في الـ referer، وحصر الحسابات من الرد أو التوقيت.',
    'MFA bypass': 'تخطي التحقق بخطوتين',
    'Skip the step by direct navigation, tamper with the response, reuse an old code, brute force without a limit.':
      'تخطي الخطوة بالدخول المباشر، تعديل الرد، إعادة استخدام كود قديم، وتجربة أكواد من غير حد.',
    'Session and cookie handling': 'الجلسة والكوكيز',
    'HttpOnly, Secure and SameSite flags; session fixation; does logout kill the token server-side.':
      'خصائص HttpOnly و Secure و SameSite، تثبيت الجلسة، وهل الخروج بيلغي التوكن من السيرفر.',
    'IDOR on object references': 'IDOR على الكائنات',
    'Swap IDs in paths, query strings and JSON bodies for objects of a second account you own.':
      'بدّل الـ ID في المسار والكويري والـ JSON بكائنات حساب تاني بتاعك.',
    'Forced browsing and hidden methods': 'تصفح قسري وميثودز مخفية',
    'Reach admin routes, PUT/DELETE and internal API paths the UI never sends.': 'اوصل لمسارات الأدمن و PUT/DELETE و APIs داخلية الواجهة مبتبعتهمش.',
    'Privilege escalation by mass assignment': 'رفع صلاحيات بـ mass assignment',
    'Add role, isAdmin, verified, ownerId to profile and signup payloads; see what sticks.':
      'ضيف role و isAdmin و verified و ownerId في البروفايل والتسجيل وشوف إيه اللي بيثبت.',
    'Cross-site scripting': 'XSS',
    'Reflected in search and error pages, stored in profile and comments, DOM sinks: innerHTML, location.hash, eval.':
      'منعكس في البحث وصفحات الأخطاء، مخزّن في البروفايل والتعليقات، و DOM sinks زي innerHTML و location.hash و eval.',
    'SQL and NoSQL injection': 'حقن SQL و NoSQL',
    'Filter, sort and search parameters, login forms, JSON bodies. Error-based first, then time-based; stop at proof.':
      'باراميترات الفلترة والترتيب والبحث، فورم الدخول، والـ JSON. ابدأ بالأخطاء وبعدها الوقت، وقف عند الإثبات.',
    'Template injection': 'حقن القوالب',
    'Fields rendered into emails, PDFs and invoices. Try {{7*7}} and ${7*7} and look for 49 in the output.':
      'الحقول اللي بتتحول لإيميلات و PDF وفواتير. جرّب {{7*7}} و ${7*7} وشوف 49 في الناتج.',
    'SSRF in server-side fetches': 'SSRF في الطلبات من السيرفر',
    'URL import, webhook setup, image-from-URL, PDF renderers. Point at a host you control; never at internal ranges.':
      'استيراد لينك، إعداد webhook، صورة من لينك، مولّدات PDF. وجّه لهوست انت مالكه، مش لنطاقات داخلية.',
    'File upload handling': 'التعامل مع رفع الملفات',
    'Extension and content-type bypass, SVG with script, double extensions, filename traversal, where files are served from.':
      'تخطي الامتداد ونوع المحتوى، SVG فيه سكريبت، امتدادات مزدوجة، تخطي المسار في الاسم، ومنين الملفات بتتقدم.',
    'CSRF on state-changing requests': 'CSRF على الطلبات اللي بتغيّر',
    'Drop the token, reuse another session token, JSON content-type exceptions, SameSite gaps on top-level GET.':
      'شيل التوكن، استخدم توكن جلسة تانية، استثناءات JSON، وثغرات SameSite في GET من الأعلى.',
    'Open redirect and host header': 'تحويل مفتوح و host header',
    'redirect, next, return_to, OAuth redirect_uri, password-reset host. Does an outside host get accepted.':
      'redirect و next و return_to و redirect_uri في OAuth وهوست الاستعادة. هل بيقبل هوست برّه.',
    'CORS misconfiguration': 'إعداد CORS غلط',
    'Send your own Origin on authenticated endpoints; look for reflection with credentials, null origin, prefix and suffix matches.':
      'ابعت Origin بتاعك على endpoints محمية؛ دوّر على انعكاس مع credentials و null origin وتطابق البداية والنهاية.',
    'Price, quantity and coupon logic': 'منطق السعر والكمية والكوبون',
    'Negative values, decimals, currency switch, coupon reuse, race on redeem or withdraw. Prove it with your own account.':
      'قيم سالبة، كسور، تغيير العملة، إعادة استخدام كوبون، وسباق في الاستبدال. أثبتها بحسابك.',
    'Rate limits and enumeration': 'حدود المحاولات والحصر',
    'OTP, login, reset, invite codes. Count attempts before a block and note whether the block is per account or per IP.':
      'OTP والدخول والاستعادة وأكواد الدعوة. عدّ المحاولات قبل الحظر، وشوف الحظر لكل حساب ولا لكل IP.',
    'Information disclosure': 'كشف معلومات',
    'Stack traces, .git, .env, Actuator and Django debug pages, directory listing, exposed cloud storage.':
      'Stack traces و .git و .env وصفحات Actuator و Django وقوايم المجلدات والتخزين السحابي المكشوف.',
    'Security headers and clickjacking': 'هيدرات الأمان والـ clickjacking',
    'frame-ancestors and X-Frame-Options on sensitive pages, CSP quality. Report only where it enables a real action.':
      'frame-ancestors و X-Frame-Options في الصفحات الحساسة وجودة الـ CSP. بلّغ بس لو بيمكّن فعل حقيقي.',

    /* api */
    'Get the API contract': 'هات عقد الـ API',
    'OpenAPI/Swagger, GraphQL introspection if the policy allows it, then diff the documented surface against what the client calls.':
      'OpenAPI أو Swagger، و introspection لـ GraphQL لو مسموح، وبعدها قارن الموثّق باللي الكلاينت بيناديه.',
    'Token handling': 'التعامل مع التوكن',
    'JWT alg none and key confusion, kid injection, no expiry, token in URL or logs, refresh token reuse.':
      'JWT بـ alg none وخلط المفاتيح، حقن kid، من غير انتهاء، توكن في اللينك أو اللوجز، وإعادة استخدام refresh.',
    'Scope and expiry enforcement': 'تطبيق الـ scope والانتهاء',
    'A read-only token performing writes, an expired token accepted, a token from another environment accepted.':
      'توكن قراءة بيعمل كتابة، توكن منتهي بيتقبل، توكن من بيئة تانية بيتقبل.',
    'Object-level authorization (BOLA)': 'صلاحيات الكائن (BOLA)',
    'Every route with an ID: read, update and delete another object you own on a second account.':
      'كل مسار فيه ID: اقرا وعدّل وامسح كائن لحساب تاني انت مالكه.',
    'Function-level authorization (BFLA)': 'صلاحيات الوظيفة (BFLA)',
    'Call admin and internal methods with a low-privilege token; try HTTP method swaps on the same route.':
      'نادي ميثودز الأدمن والداخلية بتوكن ضعيف؛ جرّب تبديل الميثود على نفس المسار.',
    'Mass assignment on create and update': 'mass assignment في الإنشاء والتعديل',
    'Send fields the schema does not document: role, plan, balance, verified, tenantId.':
      'ابعت حقول مش موثقة: role و plan و balance و verified و tenantId.',
    'Injection in body, path and headers': 'حقن في الـ body والمسار والهيدرات',
    'SQL, NoSQL operators ($ne, $gt), template syntax, CRLF in headers, path traversal in file parameters.':
      'SQL، عمليات NoSQL ($ne و $gt)، صيغة القوالب، CRLF في الهيدرات، وتخطي المسار في باراميترات الملفات.',
    'Pagination, export and bulk limits': 'حدود الصفحات والتصدير',
    'Unbounded limit, offset abuse, bulk export of other tenants, expensive queries that are not rate limited.':
      'limit بلا حد، استغلال offset، تصدير جملة لحسابات تانية، واستعلامات تقيلة من غير حد.',
    'GraphQL specific abuse': 'استغلال GraphQL',
    'Field-level authorization, batching to bypass rate limits, alias overloading, internal types in the schema.':
      'صلاحيات على مستوى الحقل، batching لتخطي الحدود، alias overloading، وأنواع داخلية في الـ schema.',
    'Error and debug leakage': 'تسريب أخطاء وتصحيح',
    'Verbose stack traces, debug endpoints, old API versions still live, staging hosts reachable.':
      'Stack traces مفصلة، endpoints تصحيح، نسخ API قديمة شغالة، وهوستات staging متاحة.',
    'CORS on the API host': 'CORS على هوست الـ API',
    'Origin reflection with credentials, wildcard with credentials, trusting any subdomain you can influence.':
      'انعكاس Origin مع credentials، wildcard مع credentials، والثقة في أي سبردومين تقدر تأثر فيه.',
    'WebSocket and streaming authz': 'صلاحيات WebSocket والبث',
    'Auth on connect, channel subscription across tenants, message replay, server trusting a client-supplied user id.':
      'المصادقة عند الاتصال، الاشتراك في قنوات حساب تاني، إعادة الرسائل، والسيرفر واثق في user id من الكلاينت.',

    /* wildcard, domain, mobile, desktop, source, host, other */
    'Enumerate subdomains passively': 'عدّ السبردومينات بشكل سلبي',
    'crt.sh, passive DNS, certificate transparency, GitHub and JS references. Stay inside the wildcard; the apex may be out of scope.':
      'crt.sh و passive DNS و شهادات SSL و GitHub وملفات JS. اتزم بالـ wildcard؛ ممكن الدومين الأساسي يكون برّه.',
    'Ports and services on in-scope hosts': 'البورتات والخدمات على هوستات في الـ scope',
    'Only if the policy allows automated scanning. Otherwise probe the HTTP and HTTPS services by hand.':
      'بس لو الـ policy بتسمح بالسكان الآلي. غير كده جرّب HTTP و HTTPS بإيدك.',
    'Subdomain takeover': 'استحواذ سبردومين',
    'CNAMEs to unclaimed S3, Heroku, GitHub Pages, Azure, Shopify, Surge. A 404 or "no such app" page is the signal; claim nothing without permission.':
      'CNAME لخدمات مش متحجزة زي S3 و Heroku و GitHub Pages و Azure و Shopify و Surge. صفحة 404 أو "no such app" هي الإشارة؛ متحجزش حاجة من غير إذن.',
    'Dangling DNS records': 'سجلات DNS معلّقة',
    'Hosts that resolve to a deleted service, NXDOMAIN inside the zone, records pointing at IPs you can influence.':
      'هوستات بتشاور على خدمة اتشالت، NXDOMAIN جوّه الزون، وسجلات بتشاور على IPs تقدر تأثر فيها.',
    'TLS and certificate problems': 'مشاكل TLS والشهادات',
    'Expired certs, hostname mismatch, weak protocols, mixed content on login pages.':
      'شهادات منتهية، عدم تطابق الاسم، بروتوكولات ضعيفة، ومحتوى مختلط في صفحات الدخول.',
    'Dev, staging and admin hosts': 'هوستات dev و staging و admin',
    'Look for env prefixes: dev-, test-, staging-, admin-, jenkins-, gitlab-. Check auth before anything else.':
      'دوّر على بادئات زي dev- و test- و staging- و admin- و jenkins- و gitlab-. شوف المصادقة قبل أي حاجة.',
    'Public storage and backups': 'تخزين ونسخ مكشوفة',
    'S3/GCS/Azure blob listing, backup archives, .git, .env, database dumps served over HTTP.':
      'قوايم S3 و GCS و Azure، أرشيفات نسخ، .git، .env، وقواعد بيانات متقدمة على HTTP.',
    'Directory listing and index files': 'قوايم المجلدات وملفات index',
    'Roots with autoindex on, leftover install scripts, phpinfo, server-status.':
      'مجلدات فيها autoindex، سكربتات تنصيب قديمة، phpinfo، و server-status.',
    'Secrets in JS across the estate': 'أسرار في JS على كل الهوستات',
    'Grep bundles and source maps for API keys, internal hostnames and cloud credentials.':
      'فتّش في ملفات JS والـ source maps عن مفاتيح API وأسماء هوستات داخلية وبيانات سحابية.',
    'Cross-subdomain trust': 'ثقة بين السبردومينات',
    'CORS trusting any *.domain, session cookies scoped to the parent domain, postMessage without origin checks.':
      'CORS واثق في أي *.domain، كوكيز جلسة على الدومين الأب، و postMessage من غير فحص origin.',
    'Email and DNS hygiene': 'نضافة الإيميل والـ DNS',
    'SPF, DKIM, DMARC, dangling MX. Only report if the program pays for it and it has a real impact.':
      'SPF و DKIM و DMARC و MX معلّق. بلّغ بس لو البرنامج بيدفع عليها وفيه أثر حقيقي.',
    'Screenshot and fingerprint': 'صوّر وبصمة',
    'What is each host running? Note versions, frameworks and login pages as leads for the deeper tests.':
      'كل هوست شغال بإيه؟ سجّل النسخ والفريموركات وصفحات الدخول كبدايات للاختبارات الأعمق.',
    'DNS records in full': 'سجلات DNS كاملة',
    'A, AAAA, CNAME, MX, TXT, NS, CAA. Look for records pointing at services that no longer exist.':
      'A و AAAA و CNAME و MX و TXT و NS و CAA. دوّر على سجلات بتشاور على خدمات اتشالت.',
    'Dangling records and takeover': 'سجلات معلّقة واستحواذ',
    'Expired service targets, unclaimed buckets, zone delegation to a provider you can register at.':
      'أهداف خدمة منتهية، باكتات مش متحجزة، وتفويض زون لمزوّد تقدر تسجل فيه.',
    'Zone transfer': 'نقل الزون',
    'AXFR against each nameserver; most refuse, note it if one does not.':
      'AXFR على كل نيم سيرفر؛ معظمهم بيرفض، سجّل لو واحد قبل.',
    'TLS configuration': 'إعداد TLS',
    'Protocol versions, ciphers, HSTS, certificate chain and validity.': 'نسخ البروتوكول، الشيفرات، HSTS، سلسلة الشهادة وصلاحيتها.',
    'Email security posture': 'وضع أمان الإيميل',
    'SPF softfail and DMARC none, with a spoofing proof only if the program accepts it.':
      'SPF softfail و DMARC none، مع إثبات تزييف بس لو البرنامج بيقبله.',
    'The site on the apex': 'الموقع على الدومين الأساسي',
    'Treat the web service on the domain as a web asset and run the web checklist on it.':
      'اعتبر خدمة الويب على الدومين أصل ويب وامشي عليه تشيك ليست الويب.',
    'Unpack the app': 'فكّ التطبيق',
    'apktool and jadx for Android, class-dump or a decrypted IPA for iOS. List endpoints, SDKs, keys and feature flags.':
      'apktool و jadx للأندرويد، و class-dump أو IPA مفكوك لـ iOS. طلّع الـ endpoints والـ SDKs والمفاتيح والفلاجز.',
    'Secrets on disk': 'أسرار على الجهاز',
    'SharedPreferences, UserDefaults, plists, SQLite, logcat and console logs, cached screenshots.':
      'SharedPreferences و UserDefaults و plists و SQLite و logcat واللوجز وصور الكاش.',
    'Keychain and Keystore use': 'استخدام Keychain و Keystore',
    'Plaintext tokens, backups allowed with sensitive data, files readable on shared storage.':
      'توكنات نص صريح، نسخ احتياطي مسموح لبيانات حساسة، وملفات مقروءة على التخزين المشترك.',
    'Exported Android components': 'مكوّنات أندرويد مكشوفة',
    'Activities, services, receivers and providers with exported=true that other apps can invoke.':
      'Activities و services و receivers و providers بـ exported=true تقدر تطبيقات تانية تناديها.',
    'Deep links and URL schemes': 'الدبلينكات والـ URL schemes',
    'Unvalidated parameters, a token in a link, links that open authenticated screens or change state.':
      'باراميترات من غير تحقق، توكن في لينك، ولينكات بتفتح شاشات محمية أو بتغيّر حالة.',
    'Transport security': 'أمان النقل',
    'Certificate pinning present, cleartext allowed, does a proxy with a custom CA see the traffic.':
      'فيه pinning ولا لأ، HTTP مسموح، وهل بروكسي بشهادة مخصصة بيشوف الترافيك.',
    'WebView configuration': 'إعداد WebView',
    'JS bridge exposure, file:// access, loading URLs from intent extras, addJavascriptInterface.':
      'جسر JS مكشوف، وصول file://، تحميل لينكات من intent extras، و addJavascriptInterface.',
    'Biometric and local auth': 'البصمة والدخول المحلي',
    'Can the local lock be bypassed, is the token readable while locked, is auth checked client-side only.':
      'ينفع تتخطى القفل، والتوكن مقروء وانت مقفول، وهل المصادقة في الكلاينت بس.',
    'Logout and token lifetime': 'الخروج وعمر التوكن',
    'Does logout invalidate the token server-side, are refresh tokens reused across devices.':
      'هل الخروج بيلغي التوكن من السيرفر، وهل refresh tokens بتتشارك بين الأجهزة.',
    'Debuggable and tamper flags': 'فلاجز التصحيح والتلاعب',
    'android:debuggable, backup flag, root and jailbreak detection, anti-tamper. Report only what the policy accepts.':
      'android:debuggable، فلاج النسخ، كشف الروت والجيلبريك، ومقاومة التلاعب. بلّغ بس باللي الـ policy بتقبله.',
    'Screenshots and clipboard': 'الصور والحافظة',
    'Sensitive screens without FLAG_SECURE, passwords left on the clipboard, keyboard cache.':
      'شاشات حساسة من غير FLAG_SECURE، باسوردات على الحافظة، وكاش الكيبورد.',
    'Client-trusted values': 'قيم موثوقة في الكلاينت',
    'Prices, limits, roles and entitlements decided on the device and accepted by the API unchanged.':
      'أسعار وحدود وأدوار وصلاحيات بتتحدد على الجهاز والـ API بيقبلها زي ما هي.',
    'Inspect the installed client': 'افحص الكلاينت المثبت',
    'Unpack Electron asar, decompile .NET or Java, run strings. Collect endpoints, update URLs and embedded keys.':
      'فكّ Electron asar، فكّ .NET أو Java، واعمل strings. اجمع الـ endpoints ولينكات التحديث والمفاتيح المدمجة.',
    'Update mechanism': 'آلية التحديث',
    'Unsigned or HTTP updates, a signature check that can be skipped, an update manifest you can influence.':
      'تحديثات من غير توقيع أو على HTTP، فحص توقيع ينفع تتخطاه، وملف تحديث تقدر تأثر فيه.',
    'Files, config and permissions': 'الملفات والإعدادات والصلاحيات',
    'Tokens in plaintext config, world-readable install directory, writable binaries.':
      'توكنات في إعدادات نص صريح، مجلد تنصيب مقروء للكل، وملفات تنفيذية قابلة للكتابة.',
    'IPC and embedded browser': 'الـ IPC والمتصفح المدمج',
    'Electron nodeIntegration, exposed ipcRenderer, preload bridging, contextIsolation off.':
      'nodeIntegration في Electron، ipcRenderer مكشوف، جسر preload، و contextIsolation مقفول.',
    'Local services and debug ports': 'خدمات محلية وبورتات تصحيح',
    'A local HTTP server or CDP/devtools port listening on localhost without auth.':
      'سيرفر HTTP محلي أو بورت CDP/devtools سامع على localhost من غير مصادقة.',
    'Protocol handlers and file types': 'معالجات البروتوكول وأنواع الملفات',
    'A custom URL scheme or file association that runs code or opens authenticated views.':
      'URL scheme مخصص أو ربط ملف بيشغّل كود أو بيفتح شاشات محمية.',
    'Login and token storage': 'الدخول وتخزين التوكن',
    'OAuth callback handling, refresh tokens on disk, session surviving logout.':
      'معالجة OAuth callback، refresh tokens على الديسك، وجلسة بتفضل بعد الخروج.',
    'Client-side enforcement': 'تطبيق في الكلاينت بس',
    'Licence, plan or feature limits enforced only in the UI.': 'حدود الترخيص أو الخطة أو الميزات مطبقة في الواجهة بس.',
    'Map the codebase': 'ارسم خريطة الكود',
    'Entry points, auth middleware, data layer, every place user input reaches a sink.':
      'نقاط الدخول، middleware المصادقة، طبقة البيانات، وكل مكان بيوصل فيه إدخال المستخدم لـ sink.',
    'Secrets in history and config': 'أسرار في التاريخ والإعدادات',
    'git log -p, CI files, .env examples, hardcoded keys and tokens that still work.':
      'git log -p وملفات CI وملفات .env والمفاتيح والتوكنات المدمجة اللي لسه شغالة.',
    'Vulnerable dependencies': 'مكتبات فيها ثغرات',
    'Known CVEs in the lockfile; report only if the vulnerable path is reachable and the policy covers it.':
      'CVEs معروفة في ملف المكتبات؛ بلّغ بس لو المسار المصاب متاح والـ policy بتغطيه.',
    'Missing authorization checks': 'فحوصات صلاحيات ناقصة',
    'Handlers that read an object by ID without an ownership check; compare with the tests that exist.':
      'هاندلرز بتقرا كائن بالـ ID من غير فحص ملكية؛ قارن بالاختبارات الموجودة.',
    'Dangerous sinks': 'sinks خطيرة',
    'Query building, template rendering, shell calls, deserialization, path joins, archive extraction.':
      'بناء الاستعلامات، القوالب، استدعاء الشل، فك التسلسل، دمج المسارات، وفك الأرشيف.',
    'Workflow injection': 'حقن الـ workflow',
    'pull_request_target with a checkout of untrusted code, secrets echoed in logs, self-hosted runners.':
      'pull_request_target مع كود غير موثوق، أسرار بتطلع في اللوجز، ورانرز مستضافة عندكم.',
    'Cryptography': 'التشفير',
    'Hardcoded keys, weak RNG, ECB mode, custom crypto, predictable reset tokens.':
      'مفاتيح مدمجة، مولّد عشوائي ضعيف، وضع ECB، تشفير مخصص، وتوكنات استعادة متوقعة.',
    'Race conditions': 'حالات سباق',
    'TOCTOU on file operations, double spend, concurrent updates to the same row.':
      'TOCTOU في الملفات، صرف مزدوج، وتحديثات متزامنة لنفس السجل.',
    'Identify exposed services': 'اعرف الخدمات المكشوفة',
    'Banner, TLS cert and HTTP headers on each open port. Only scan ports if the policy allows it.':
      'البانر والشهادة والهيدرات على كل بورت مفتوح. امسح البورتات بس لو الـ policy بتسمح.',
    'Management interfaces': 'واجهات إدارة',
    'Admin panels, databases, caches, CI runners, dashboards reachable without a network boundary.':
      'لوحات أدمن، قواعد بيانات، كاش، CI، وداشبوردات متاحة من غير حدود شبكة.',
    'Default and empty credentials': 'بيانات دخول افتراضية وفاضية',
    'Known defaults on management software; try only the ones the policy allows.':
      'الافتراضية المعروفة في برامج الإدارة؛ جرّب بس اللي الـ policy بتسمح بيه.',
    'Outdated software': 'برامج قديمة',
    'Versions with public CVEs that are reachable and exploitable without harm.':
      'نسخ فيها CVEs معروفة ومتاحة وينفع تستغلها من غير ضرر.',
    'TLS and certificates': 'TLS والشهادات',
    'Expired, self-signed, weak protocols, SNI mismatch.': 'منتهية، موقعة ذاتيًا، بروتوكولات ضعيفة، وعدم تطابق SNI.',
    'Unauthenticated endpoints': 'endpoints من غير مصادقة',
    '/metrics, /health, /debug/pprof, /actuator, /server-status and the data they return.':
      '/metrics و /health و /debug/pprof و /actuator و /server-status والبيانات اللي بترجعها.',
    'Input handling of the service': 'تعامل الخدمة مع الإدخال',
    'If the service itself is in scope, test its own parameters with the same discipline as a web app.':
      'لو الخدمة نفسها في الـ scope، اختبر باراميتراتها بنفس دقة تطبيق ويب.',
    'Open proxies and relays': 'بروكسيات ومرحّلات مفتوحة',
    'Open SMTP relay, open proxy, exposed Docker API, unauthenticated Redis or Elasticsearch.':
      'SMTP مرحّل مفتوح، بروكسي مفتوح، Docker API مكشوف، و Redis أو Elasticsearch من غير مصادقة.',
    'Describe the asset precisely': 'اوصف الأصل بدقة',
    'What is it, where does it run, who can reach it, what does the program say is allowed on it.':
      'إيه هو، شغال فين، مين يقدر يوصله، والبرنامج بيقول مسموح بيه إيه.',
    'Confirm the rules for this asset': 'اتأكد من قواعد الأصل ده',
    'Ask the program before testing anything ambiguous. A wrong assumption here is the expensive kind.':
      'اسأل البرنامج قبل أي حاجة مش واضحة. الغلط هنا غالي.',
    'Apply the closest checklist': 'امشي على أقرب تشيك ليست',
    'Pick the type that matches best (web, API, mobile, host) and work that list.':
      'اختار النوع الأقرب (ويب، API، موبايل، هوست) وامشي على ليسته.',

    'Enumerate subdomains': 'عدّ السبردومينات',
    'Anything that looks like dev, staging, admin, jenkins, internal.': 'أي حاجة شكلها dev أو staging أو admin أو jenkins أو داخلية.',
    'TLS posture': 'وضع TLS',
    'TLS': 'TLS',
    /* commands */
    'Fingerprint the stack': 'اعرف التقنيات المستخدمة',
    'Old frameworks, server versions, admin paths in the plugins list.': 'فريموركات قديمة، نسخ السيرفر، ومسارات أدمن في ليستة الإضافات.',
    'Read the headers and cookies': 'اقرا الهيدرات والكوكيز',
    'Missing HSTS, SameSite=None, a session cookie without HttpOnly, a stack that names itself.':
      'HSTS ناقص، SameSite=None، كوكيز جلسة من غير HttpOnly، وتقنية بتعرّف نفسها.',
    'Collect old URLs': 'اجمع لينكات قديمة',
    'Endpoints that no longer exist in the UI but still answer.': 'endpoints اتشالت من الواجهة بس لسه بترد.',
    'Crawl with JS parsing': 'امشي في الموقع مع تحليل JS',
    'API calls the UI makes that are not linked anywhere.': 'طلبات API الواجهة بتعملها ومش مربوطة في أي مكان.',
    'Probe the hidden paths': 'جرّب المسارات المخفية',
    '200 and 403 both matter: 403 means it exists and you are not allowed.': '200 و 403 مهمين: 403 معناها موجود بس مش مسموحلك.',
    'Templated checks': 'فحوصات بالتمبلت',
    'Every hit is a lead, not a finding. Open the template and reproduce it by hand.':
      'كل نتيجة بداية مش ثغرة. افتح التمبلت وكررها بإيدك.',
    'Parameter discovery': 'اكتشاف الباراميترات',
    'Hidden parameters that change the response. Needs a policy that allows fuzzing.':
      'باراميترات مخفية بتغيّر الرد. محتاجة policy بتسمح بالفازينج.',
    'Confirm a suspected injection': 'أكّد حقن مشكوك فيه',
    'Only after a manual test suggests it. Keep risk at 1 and stop at the first confirmed read.':
      'بعد اختبار يدوي بيشاور عليه بس. خلّي risk عند 1 وقف عند أول قراءة متأكدة.',
    'Fetch the contract': 'هات عقد الـ API',
    'Routes the client never calls: admin, internal, v2 endpoints.': 'مسارات الكلاينت مبيستخدمهاش: أدمن، داخلية، ونسخ v2.',
    'List the auth surface': 'اعرف سطح المصادقة',
    'Internal types in the schema, mutations without obvious authorization.': 'أنواع داخلية في الـ schema، و mutations من غير صلاحيات واضحة.',
    'Watch a real session': 'راقب جلسة حقيقية',
    'How the token is sent, what the client trusts, which ids are sequential.': 'التوكن بيتبعت إزاي، الكلاينت واثق في إيه، والـ IDs المتسلسلة.',
    'Enumerate routes': 'عدّ المسارات',
    'Any route that answers without a token is worth a look.': 'أي مسار بيرد من غير توكن يستاهل نظرة.',
    'Compare two accounts': 'قارن حسابين',
    '200 with another tenant data is the whole bug. Do it with two accounts you own.':
      '200 ببيانات حساب تاني هي الثغرة كلها. اعملها بحسابين بتوعك.',
    'Method and content-type swaps': 'تبديل الميثود ونوع المحتوى',
    'A 200 where the UI only allows GET, or a field that sticks.': '200 في مكان الواجهة بتسمح فيه بـ GET بس، أو حقل بيثبت.',
    'Resolve them': 'حلّهم',
    'Hosts pointing at cloud providers: S3, Heroku, Azure, GitHub Pages.': 'هوستات بتشاور على خدمات سحابية: S3 و Heroku و Azure و GitHub Pages.',
    'Fingerprint the live ones': 'بصمة الهوستات الشغالة',
    'Default install pages, directory listings, login panels, 404 pages from a host that should exist.':
      'صفحات تنصيب افتراضية، قوايم مجلدات، لوحات دخول، وصفحة 404 لهوست المفروض موجود.',
    'Screenshot the estate': 'صوّر كل الهوستات',
    'Which host is a forgotten copy of the main app.': 'أنهي هوست نسخة منسية من التطبيق الأساسي.',
    'Takeover candidates': 'مرشحي الاستحواذ',
    'A dangling CNAME answering with the provider error page. Do not claim the resource.':
      'CNAME معلّق بيرد بصفحة خطأ المزوّد. متحجزش المورد.',
    'TLS and certs': 'TLS والشهادات',
    'Expired or mismatched certs on a host the program owns.': 'شهادات منتهية أو مش متطابقة على هوست ملك البرنامج.',
    'Ports on the in-scope hosts': 'بورتات الهوستات في الـ scope',
    'Only if the policy allows scanning. Databases and caches reachable from the internet are the prize.':
      'بس لو الـ policy بتسمح بالسكان. قواعد البيانات والكاش المتاحة من الإنترنت هي الجايزة.',
    'All the records': 'كل السجلات',
    'Records pointing at a service that no longer exists.': 'سجلات بتشاور على خدمة اتشالت.',
    'A full zone means every host at once. Most refuse.': 'زون كامل يعني كل الهوستات مرة واحدة. معظمهم بيرفض.',
    'Weak protocols, expired chain, no HSTS.': 'بروتوكولات ضعيفة، سلسلة منتهية، ومفيش HSTS.',
    'Email posture': 'وضع الإيميل',
    'Softfail with no DMARC. Only report it if the program pays for it.': 'softfail من غير DMARC. بلّغ بس لو البرنامج بيدفع عليها.',
    'Unpack the APK': 'فكّ الـ APK',
    'Endpoints, SDKs, feature flags, hardcoded hosts.': 'endpoints و SDKs وفلاجز وهوستات مدمجة.',
    'Grep for secrets': 'فتّش على الأسرار',
    'A live key in the client is a finding; a public SDK key is not.': 'مفتاح شغال في الكلاينت ثغرة؛ مفتاح SDK عام مش ثغرة.',
    'Read the manifest': 'اقرا المانيفست',
    'exported=true on an activity that takes data from an intent.': 'exported=true على activity بتاخد بيانات من intent.',
    'Watch the traffic': 'راقب الترافيك',
    'What the app sends, and whether pinning blocks you.': 'التطبيق بيبعت إيه، وهل الـ pinning بيمنعك.',
    'Runtime inspection': 'فحص وقت التشغيل',
    'What is in memory and on disk while signed in. Needs a rooted or patched device.':
      'اللي في الذاكرة وعلى الديسك وانت مسجل. محتاج جهاز روت أو باتش.',
    'Unpack an Electron build': 'فكّ بناء Electron',
    'The main process code, IPC handlers, update URLs.': 'كود العملية الرئيسية، معالجات IPC، ولينكات التحديث.',
    'Strings for endpoints and keys': 'strings للـ endpoints والمفاتيح',
    'Internal hosts and embedded credentials.': 'هوستات داخلية وبيانات دخول مدمجة.',
    'Watch local traffic and ports': 'راقب الترافيك والبورتات المحلية',
    'A local port with no auth that the web UI trusts.': 'بورت محلي من غير مصادقة والواجهة واثقة فيه.',
    'Clone and map': 'انزل الكود وارسمه',
    'The auth middleware and every handler that reads an object by id.': 'middleware المصادقة وكل هاندلر بيقرا كائن بالـ ID.',
    'Secrets in history': 'أسرار في التاريخ',
    'A key that still works is a real finding; a dead one is a cleanup note.': 'مفتاح لسه شغال ثغرة حقيقية؛ ميت يبقى ملاحظة تنضيف.',
    'Static analysis': 'تحليل ساكن',
    'Input reaching a sink: query building, exec, template render, path join.': 'إدخال بيوصل لـ sink: بناء استعلام، exec، قالب، ودمج مسار.',
    'Dangerous calls': 'استدعاءات خطيرة',
    'Whether the input is user controlled and reachable.': 'هل الإدخال تحت سيطرة المستخدم ومتاح.',
    'What is answering': 'إيه اللي بيرد',
    'Server header, redirect target, default page.': 'هيدر السيرفر، هدف التحويل، والصفحة الافتراضية.',
    'Expired, self-signed, weak ciphers.': 'منتهية، موقعة ذاتيًا، وشيفرات ضعيفة.',
    'Service versions': 'نسخ الخدمات',
    'Only if the policy allows it. Old versions with a public CVE are the lead.': 'بس لو الـ policy بتسمح. النسخ القديمة فيها CVE معروفة هي البداية.',
    'Exposed endpoints': 'endpoints مكشوفة',
    'A 200 on /metrics or /.git/config is usually a report on its own.': '200 على /metrics أو /.git/config غالبًا تقرير لوحده.',
    'Confirm what it is': 'اتأكد إنه إيه',
    'What the service claims to be, and which of the other checklists fits it.': 'الخدمة بتقول إنها إيه، وأنهي تشيك ليست يناسبها.',

    'Where it sits, what it is for, login you have': 'مكانه، بيعمل إيه، والدخول اللي معاك',
    'What you tried, what came back, the request that mattered.': 'جرّبت إيه، رجع إيه، والريكوست اللي فارق.',
    'IDOR in invoice PDF endpoint exposes other tenants\' invoices': 'IDOR في endpoint فاتورة PDF بيكشف فواتير حسابات تانية',
    'Banned tools, rate limits, the excluded bug classes, how to submit, the triage contact.': 'أدوات ممنوعة، حدود المعدل، أنواع الثغرات المستثناة، طريقة التقديم، وجهة التواصل.',
    'Skip to content': 'روح للمحتوى',
    'Workbench keeps every note in this browser. Nothing is uploaded and no asset is ever contacted.':
      'Workbench بيحفظ كل ملاحظة في المتصفح ده. مفيش حاجة بتترفع ومفيش أصل بيتم لمسه.',
    'Test only assets a program lists as in scope, inside its published policy. When a policy is silent, ask the program before you test.':
      'اختبر بس الأصول اللي البرنامج كاتبها in scope، وجوّه الـ policy المنشورة. لو الـ policy ساكتة، اسأل البرنامج قبل ما تختبر.',
    'Everything else works with no key at all, and the panel should say plainly that the key is free and where to get it.':
      'كل حاجة تانية شغالة من غير مفتاح.',
    /* asset types */
    'Web app': 'تطبيق ويب', 'API': 'API', 'Wildcard domain': 'دومين wildcard', 'Domain': 'دومين',
    'Mobile app': 'تطبيق موبايل', 'Desktop app': 'تطبيق ديسكتوب', 'Source code': 'كود مصدري',
    'Host / IP': 'هوست / IP', 'Other': 'أخرى', 'Other asset': 'أصل آخر',

    /* categories */
    'Recon': 'استطلاع', 'Authentication': 'مصادقة', 'Session': 'الجلسة', 'Access control': 'الصلاحيات',
    'Injection': 'حقن', 'Client-side': 'ناحية العميل', 'Business logic': 'منطق العمل',
    'Configuration': 'إعدادات', 'Takeover': 'استحواذ', 'Exposure': 'تعرّض', 'Data storage': 'تخزين البيانات',
    'Components': 'المكونات', 'Network': 'الشبكة', 'Hardening': 'تقوية', 'Updates': 'التحديثات',
    'Local': 'محلي', 'Secrets': 'أسرار', 'Dependencies': 'مكتبات', 'CI/CD': 'CI/CD', 'Crypto': 'تشفير',
    'Logic': 'منطق', 'Testing': 'اختبار', 'Realtime': 'لحظي',

    /* policy rules */
    'I read the whole policy and the scope list': 'قرأت الـ policy كلها وليستة الـ scope',
    'Not the summary card. The full policy page, including the banned techniques.':
      'مش الكارت المختصر. صفحة الـ policy كاملة، ومعاها التقنيات الممنوعة.',
    'Every asset I test is explicitly in scope': 'كل أصل بختبره مكتوب صريح إنه in scope',
    'If it is not on the list, it is out. Named in chat is not in scope.':
      'اللي مش في الليستة يبقى برّه. الاسم في الشات مش scope.',
    'Automated scanning is allowed, or I am not using it': 'المسح الآلي مسموح، أو أنا مش بستخدمه',
    'Many programs ban scanners outright. Manual testing is the default.': 'برامج كتير بتمنع السكانر. الشغل اليدوي هو الأساس.',
    'I stay inside the rate limits the policy sets': 'ملتزم بحدود المعدل اللي الـ policy حطتها',
    'No load, no fuzzing at scale, no DoS, even as a test.': 'مفيش حمل، مفيش فازينج بالجملة، مفيش DoS حتى كتجربة.',
    'I only touch accounts and data I created': 'بلمس حسابات وبيانات أنا عملتها بس',
    'Two accounts of your own cover most authorization bugs.': 'حسابين بتوعك بيغطوا معظم ثغرات الصلاحيات.',
    'No social engineering, phishing or physical access': 'مفيش هندسة اجتماعية ولا تصيّد ولا وصول مادي',
    'Unless the program runs a separate, opt-in track for it.': 'إلا لو البرنامج عامل مسار منفصل اختياري لكده.',
    'I stop at the minimum proof': 'بقف عند أقل دليل',
    'One record, one screenshot. No exfiltration, no changes beyond the PoC, no persistence.':
      'سجل واحد، صورة واحدة. مفيش سحب بيانات، مفيش تغييرات بره الـ PoC، مفيش بقاء.',
    'If I reach real user data, I stop and report it': 'لو وصلت لبيانات مستخدمين حقيقية، بقف وأبلغ',
    'Immediately, with what happened, before anything else.': 'فورًا، ومعايا اللي حصل، قبل أي حاجة.',
    'I keep it private until disclosure is allowed': 'بخليها سرية لحد ما الإفصاح يسمح',
    'No public writeups, no tweets, no sharing with friends.': 'مفيش مقالات عامة، مفيش توييت، مفيش مشاركة مع أصحابي.',
    'I know how to report and what is excluded': 'عارف أقدّم إزاي وإيه المستثنى',
    'Out-of-scope bug classes, known issues, duplicate rules and the safe-harbour terms.':
      'أنواع الثغرات المستثناة، المشاكل المعروفة، قواعد التكرار، وشروط الحماية القانونية.',

    /* vulnerability presets */
    'Stored XSS': 'XSS مخزّن', 'Reflected XSS': 'XSS منعكس', 'SQL injection': 'حقن SQL',
    'IDOR / broken object authorization': 'IDOR / صلاحيات كائن مكسورة', 'Privilege escalation': 'رفع صلاحيات',
    'Authentication bypass': 'تخطي المصادقة', 'Server-side request forgery': 'SSRF',
    'CSRF': 'CSRF', 'Open redirect': 'تحويل مفتوح', 'Subdomain takeover': 'استحواذ ساب دومين',
    'Information disclosure': 'كشف معلومات', 'Missing rate limit / brute force': 'مفيش حد للمحاولات',
    'Business logic flaw': 'خلل منطق عمل', 'File upload to code execution': 'رفع ملف لتنفيذ كود',
    'GraphQL authorization gap': 'ثغرة صلاحيات GraphQL', 'Host header injection': 'حقن Host header',
    'Exposed secret / API key': 'سر أو مفتاح مكشوف', 'Insecure mobile data storage': 'تخزين غير آمن على الموبايل',
    'Exported mobile component': 'مكوّن موبايل مكشوف', 'Default credentials': 'بيانات دخول افتراضية',
    'Other / describe it yourself': 'أخرى / اوصفها بنفسك',

    /* toasts and misc */
    'Backup downloaded. The assistant key is not in it.': 'النسخة نزلت. مفتاح المساعد مش جواها.',
    'Key saved in this browser.': 'المفتاح اتحفظ في المتصفح ده.',
    'Key removed.': 'المفتاح اتشال.',
    'Backup restored.': 'النسخة رجعت.',
    'That file is not a Workbench backup.': 'الملف ده مش نسخة Workbench.',
    'Erase everything?': 'تمسح كل حاجة؟',
    'Every program, checklist and finding in this browser is deleted. Export a backup first if you want to keep it.':
      'كل برنامج وتشيك ليست وثغرة في المتصفح ده هيتشالوا. نزّل نسخة الأول لو عايز تحتفظ بحاجة.',
    'Erase': 'امسح', 'Cancel': 'إلغاء', 'Delete this finding?': 'تمسح الثغرة دي؟',
    'The writeup and its checklist go with it.': 'التقرير والتشيك ليست بتاعها هيمشوا معاها.',
    'Paste the scope list first.': 'الزق ليستة الـ scope الأول.',
    'Add a finding first.': 'ضيف ثغرة الأول.',
    'Add a free Gemini key below first.': 'حط مفتاح Gemini المجاني تحت الأول.',
    'Report copied.': 'التقرير اتنسخ.',
    'Asset removed.': 'الأصل اتشال.',
    'Finding deleted.': 'الثغرة اتشالت.',
    'This browser refused to save. Export a backup before closing.': 'المتصفح رفض يحفظ. نزّل نسخة قبل ما تقفل.',
    'Paste the key first.': 'الزق المفتاح الأول.',
    'Vector applied.': 'الفيكتور اتطبق.'
  };

  var SKIP = 'pre.md, .cmd-code, code.k, .asset-raw, .cand-v, .cvss-vec, #md-out, #ai-out, .mono';
  var lang = 'en';

  function t(s) { return lang === 'ar' ? (AR[s] || s) : s; }

  function localize(root) {
    if (lang !== 'ar') return;
    root = root || document.body;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        var s = n.nodeValue.trim();
        if (!s || !AR[s]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var s = node.nodeValue, key = s.trim();
      if (node._origText == null) node._origText = s;
      node.nodeValue = s.replace(key, AR[key]);
    });
    Array.prototype.forEach.call(root.querySelectorAll('[placeholder]'), function (el) {
      var k = el.getAttribute('placeholder');
      if (AR[k]) {
        if (el.getAttribute('data-orig-ph') == null) el.setAttribute('data-orig-ph', k);
        el.setAttribute('placeholder', AR[k]);
      }
    });
    Array.prototype.forEach.call(root.querySelectorAll('[aria-label]'), function (el) {
      var k = el.getAttribute('aria-label');
      if (AR[k]) {
        if (el.getAttribute('data-orig-al') == null) el.setAttribute('data-orig-al', k);
        el.setAttribute('aria-label', AR[k]);
      }
    });
  }

  /* put the English text back when switching away from Arabic */
  function restore(root) {
    root = root || document.body;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var n, list = [];
    while ((n = walker.nextNode())) if (n._origText != null) list.push(n);
    list.forEach(function (node) { node.nodeValue = node._origText; node._origText = null; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-orig-ph]'), function (el) {
      el.setAttribute('placeholder', el.getAttribute('data-orig-ph'));
      el.removeAttribute('data-orig-ph');
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-orig-al]'), function (el) {
      el.setAttribute('aria-label', el.getAttribute('data-orig-al'));
      el.removeAttribute('data-orig-al');
    });
  }

  function apply(l) {
    var was = lang;
    lang = (l === 'ar') ? 'ar' : 'en';
    if (lang === 'en' && was !== 'en') { try { restore(document.body); } catch (e) { } }
    var dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', dir);
    if (document.body) document.body.setAttribute('dir', dir);
    try { localStorage.setItem('bbw.lang', lang); } catch (e) { }
    try { window.scrollTo(0, 0); document.documentElement.scrollLeft = 0; } catch (e) { }
  }
  function current() { return lang; }
  function stored() { try { return localStorage.getItem('bbw.lang') || 'en'; } catch (e) { return 'en'; } }

  global.WBI18N = { t: t, localize: localize, restore: restore, apply: apply, current: current, stored: stored, AR: AR };
})(window);
