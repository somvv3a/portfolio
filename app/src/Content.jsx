/* Content ported 1:1 from the approved static build. Language strings stay on
   data-en / data-ar attributes; App applies them when the toggle changes. */
export function NavBar({ lang, onToggle }) {
  return (
    <header className="nav" id="nav">
<a className="nav__logo" href="#top" aria-label="اسماعيل محمد — الرئيسية"><span>م</span></a>
  <nav className="nav__links" aria-label="التنقل">
    <a href="#work" data-en="Work" data-ar="الأعمال">الأعمال</a>
    <a href="#services" data-en="Services" data-ar="الخدمات">الخدمات</a>
    <a href="#about" data-en="About" data-ar="عني">عني</a>
    <a href="#cv" data-en="CV" data-ar="السيرة">السيرة</a>
    <a href="#contact" data-en="Contact" data-ar="تواصل">تواصل</a>
  </nav>
  <a className="nav__cta" href="https://wa.me/201040685877" target="_blank" rel="noopener">
    <span data-en="Say hi" data-ar="كلّمني">كلّمني</span> <span className="arw">↗</span>
  </a>
  <button className="nav__lang" id="lang" type="button" onClick={onToggle} aria-label={lang === "en" ? "التبديل للعربية" : "Switch to English"}><span>{lang === "en" ? "ع" : "EN"}</span></button>
    </header>
  )
}

export function Content() {
  return (
    <>
<div className="marquee" aria-hidden="true">
    <div className="marquee__track">
      <span>مواقع ويب · متاجر أونلاين · تطبيقات فلاتر · لوحات تحكم · HTML · CSS · PHP · MySQL · Supabase · Flutter · Dart · </span>
      <span>مواقع ويب · متاجر أونلاين · تطبيقات فلاتر · لوحات تحكم · HTML · CSS · PHP · MySQL · Supabase · Flutter · Dart · </span>
    </div>
  </div>
  <section className="section section--tight">
    <div className="wrap">
      <div className="nums">
        <div className="num reveal">
          <b>1</b>
          <span data-en="live store for a real client" data-ar="متجر شغال لعميل حقيقي">متجر شغال لعميل حقيقي</span>
        </div>
        <div className="num reveal">
          <b>8</b>
          <span data-en="complete Flutter apps" data-ar="تطبيقات فلاتر كاملة">تطبيقات فلاتر كاملة</span>
        </div>
        <div className="num reveal">
          <b>6</b>
          <span data-en="web projects, live" data-ar="مشاريع ويب منشورة">مشاريع ويب منشورة</span>
        </div>
      </div>
    </div>
  </section>
  <section className="section" id="about">
    <div className="wrap about">
      <div className="about__head">
        <p className="eyebrow"><span data-en="ABOUT ME" data-ar="عني">عني</span></p>
        <h2 className="h2"><span data-en="Who I" data-ar="مين">مين</span> <em data-en="am" data-ar="أنا">أنا</em></h2>
      </div>
      <div className="about__body">
        <p className="lead" id="lead" data-en="My name is Ismael Mohamed. I study Computer Science and Artificial Intelligence at Banha University, graduating 2026. I work across the whole web stack: HTML, CSS and JavaScript on the front, PHP with MySQL or Supabase on the back, and an admin panel that runs products, categories and orders." data-ar="اسمي اسماعيل محمد، طالب في كلية الحسابات والذكاء الاصطناعي بجامعة بنها ومتخرج 2026. بشتغل على الويب من الأول للآخر: واجهة بـHTML وCSS وJavaScript، وباك اند بـPHP وMySQL أو Supabase، ولوحة تحكم بتدير منها المنتجات والأقسام والطلبات.">اسمي اسماعيل محمد، طالب في كلية الحسابات والذكاء الاصطناعي بجامعة بنها ومتخرج 2026. بشتغل على الويب من الأول للآخر: واجهة بـHTML وCSS وJavaScript، وباك اند بـPHP وMySQL أو Supabase، ولوحة تحكم بتدير منها المنتجات والأقسام والطلبات.</p>
        <p data-en="I also build Arabic Flutter apps with a right-to-left interface that run on Android and compile for the web. What matters to me is that the site opens on a phone from the first try, loads fast, and is clear to both the business owner and the visitor. My security background — HTB labs and bug bounty practice on authorised programs — makes the web I write more careful with input and permissions." data-ar="وبعمل تطبيقات فلاتر عربية بواجهة من اليمين للشمال، بتشتغل على أندرويد وبتتبني للويب كمان. اللي يهمني إن الموقع يفتح على الموبايل من أول مرة، يبقى سريع، ويكون واضح لصاحب البيزنس وللزائر. وخلفيتي في أمن المعلومات (لابات HTB وممارسة بج باونتي على برامج مصرّح بها) بتخلي الويب اللي بكتبه أوعى في التعامل مع المدخلات والصلاحيات.">وبعمل تطبيقات فلاتر عربية بواجهة من اليمين للشمال، بتشتغل على أندرويد وبتتبني للويب كمان. اللي يهمني إن الموقع يفتح على الموبايل من أول مرة، يبقى سريع، ويكون واضح لصاحب البيزنس وللزائر. وخلفيتي في أمن المعلومات (لابات HTB وممارسة بج باونتي على برامج مصرّح بها) بتخلي الويب اللي بكتبه أوعى في التعامل مع المدخلات والصلاحيات.</p>
        <div className="about__actions">
          <a className="btn btn--solid" href="https://wa.me/201040685877" target="_blank" rel="noopener"><span data-en="Message me" data-ar="كلّمني">كلّمني</span> <span className="arw">↗</span></a>
          <a className="btn" href="#cv"><span data-en="Download CV" data-ar="حمّل السيرة">حمّل السيرة</span></a>
        </div>
      </div>
    </div>
  </section>
  <section className="section" id="work">
    <div className="wrap">
      <div className="head">
        <p className="eyebrow"><span data-en="SELECTED WORK" data-ar="أعمال مختارة">أعمال مختارة</span></p>
        <h2 className="h2"><span data-en="Web" data-ar="مشاريع">مشاريع</span> <em data-en="work" data-ar="الويب">الويب</em></h2>
        <p className="head__note" data-en="Six web builds: a store running for a real client, a design proposal for a real business, two tools, an Islamic app and a prototype." data-ar="ستة شغلانات ويب: متجر شغال لعميل حقيقي، عرض تصميم لبزنس حقيقي، أداتين، تطبيق إسلامي، ونموذج أولي.">ستة شغلانات ويب: متجر شغال لعميل حقيقي، عرض تصميم لبزنس حقيقي، أداتين، تطبيق إسلامي، ونموذج أولي.</p>
      </div>
      <div className="cards">
        <article className="card card--feature reveal">
          <a href="https://regista-store.vercel.app/" target="_blank" rel="noopener" className="card__link">
            <div className="card__media"><img src="assets/shots/regista.webp" width="1200" height="750" loading="lazy" decoding="async" alt="ريجستا ستور — واجهة المتجر" /></div>
            <div className="card__body">
              <p className="card__kicker"><span className="idx">01</span> <span data-en="REAL CLIENT · LIVE" data-ar="عميل حقيقي · شغال">عميل حقيقي · شغال</span></p>
              <h3 className="card__title"><span className="ar" data-en="Regista Store" data-ar="ريجستا ستور">ريجستا ستور</span> <span className="latin">REGISTA STORE</span></h3>
              <p className="card__desc" data-en="A sports store in Banha that takes real orders. Categories for clothing, shoes and gear, product pages with similar items, a cart that sends the order to WhatsApp, and an admin panel where the owner runs products, categories and orders." data-ar="متجر رياضي حقيقي في بنها وبيستقبل طلبات: أقسام للملابس والأحذية والأدوات، صفحة منتج بمنتجات مشابهة، سلة بتجمّع الطلب وتبعته على واتساب، ولوحة تحكم يدير منها صاحب المحل المنتجات والأقسام والطلبات.">متجر رياضي حقيقي في بنها وبيستقبل طلبات: أقسام للملابس والأحذية والأدوات، صفحة منتج بمنتجات مشابهة، سلة بتجمّع الطلب وتبعته على واتساب، ولوحة تحكم يدير منها صاحب المحل المنتجات والأقسام والطلبات.</p>
              <span className="card__cta"><span data-en="Visit the store" data-ar="زيارة المتجر">زيارة المتجر</span> <span className="arw">↗</span></span>
            </div>
          </a>
        </article>
        <article className="card reveal">
          <a href="demos/balloons-decor/" className="card__link">
            <div className="card__media"><img src="assets/shots/balloons-shot.webp" width="1200" height="750" loading="lazy" decoding="async" alt="بالونز ديكور — عرض التصميم" /></div>
            <div className="card__body">
              <p className="card__kicker"><span className="idx">02</span> <span data-en="REAL BUSINESS · PROPOSAL" data-ar="بزنس حقيقي · عرض">بزنس حقيقي · عرض</span></p>
              <h3 className="card__title"><span className="ar" data-en="Balloons Decor" data-ar="بالونز ديكور">بالونز ديكور</span> <span className="latin">BALLOONS DECOR</span></h3>
              <p className="card__desc" data-en="A design proposal for an events-decor business in Banha: koshas, engagement and wedding setups, a gallery from their own work, packages without invented prices, and booking on WhatsApp. The page states it is an unofficial proposal." data-ar="عرض تصميم لبزنس ديكورات مناسبات حقيقي في بنها: كوش وديكورات خطوبة وفرح، معرض صور من شغلهم، باقات من غير أسعار وهمية، وحجز على واتساب. الصفحة مكتوب عليها إنها عرض تصميم غير رسمي.">عرض تصميم لبزنس ديكورات مناسبات حقيقي في بنها: كوش وديكورات خطوبة وفرح، معرض صور من شغلهم، باقات من غير أسعار وهمية، وحجز على واتساب. الصفحة مكتوب عليها إنها عرض تصميم غير رسمي.</p>
              <span className="card__cta"><span data-en="See the proposal" data-ar="شوف العرض">شوف العرض</span> <span className="arw">↗</span></span>
            </div>
          </a>
        </article>
        <article className="card reveal">
          <a href="demos/bugbounty-workbench/" className="card__link">
            <div className="card__media"><img src="assets/shots/bugbounty.webp" width="1200" height="750" loading="lazy" decoding="async" alt="وركبِنش — أداة تخطيط بج باونتي" /></div>
            <div className="card__body">
              <p className="card__kicker"><span className="idx">03</span> <span data-en="WEB TOOL" data-ar="أداة ويب">أداة ويب</span></p>
              <h3 className="card__title"><span className="ar" data-en="Workbench" data-ar="وركبِنش">وركبِنش</span> <span className="latin">WORKBENCH</span></h3>
              <p className="card__desc" data-en="Turns a bug bounty program scope into a checklist per asset, tracks findings, and exports a report ready to submit." data-ar="أداة بتحوّل سكوب برنامج بج باونتي لقائمة شيك ليست لكل أصل، بتتابع الـfindings، وبتطلّع تقرير جاهز للتقديم.">أداة بتحوّل سكوب برنامج بج باونتي لقائمة شيك ليست لكل أصل، بتتابع الـfindings، وبتطلّع تقرير جاهز للتقديم.</p>
              <span className="card__cta"><span data-en="Try the tool" data-ar="جرّب الأداة">جرّب الأداة</span> <span className="arw">↗</span></span>
            </div>
          </a>
        </article>
        <article className="card reveal">
          <a href="demos/gov-paperwork-guide/" className="card__link">
            <div className="card__media"><img src="assets/shots/govpaper.webp" width="1200" height="750" loading="lazy" decoding="async" alt="ورقي — دليل الأوراق الحكومية" /></div>
            <div className="card__body">
              <p className="card__kicker"><span className="idx">04</span> <span data-en="WEB TOOL" data-ar="أداة ويب">أداة ويب</span></p>
              <h3 className="card__title"><span className="ar" data-en="Waraqi" data-ar="ورقي">ورقي</span> <span className="latin">WARAQI</span></h3>
              <p className="card__desc" data-en="A web app that collects the steps, fees and issuing office for more than 30 government documents, with search and category filters." data-ar="تطبيق ويب بيجمع خطوات ورسوم ومكتب استخراج لأكتر من ٣٠ ورقة حكومية، مع بحث وفلاتر أقسام.">تطبيق ويب بيجمع خطوات ورسوم ومكتب استخراج لأكتر من ٣٠ ورقة حكومية، مع بحث وفلاتر أقسام.</p>
              <span className="card__cta"><span data-en="Try the tool" data-ar="جرّب الأداة">جرّب الأداة</span> <span className="arw">↗</span></span>
            </div>
          </a>
        </article>
        <article className="card reveal">
          <a href="https://somvv3a.github.io/josoor/" target="_blank" rel="noopener" className="card__link">
            <div className="card__media"><img src="assets/shots/tawasul.webp" width="1200" height="750" loading="lazy" decoding="async" alt="تواصل — نموذج أولي للصم والبكم" /></div>
            <div className="card__body">
              <p className="card__kicker"><span className="idx">05</span> <span data-en="PROTOTYPE" data-ar="نموذج أولي">نموذج أولي</span></p>
              <h3 className="card__title"><span className="ar" data-en="Tawasul" data-ar="تواصل">تواصل</span> <span className="latin">TAWASUL</span></h3>
              <p className="card__desc" data-en="Listens to Arabic speech in the browser, writes it on screen live, and a drawn character signs a limited vocabulary when the words match. A prototype, not sign language translation." data-ar="بيسمع الكلام العربي في المتصفح ويكتبه على الشاشة لحظيًا، وشخصية كرتونية بتشير قاموس محدود لما الكلام يطابق. نموذج أولي، مش ترجمة لغة إشارة.">بيسمع الكلام العربي في المتصفح ويكتبه على الشاشة لحظيًا، وشخصية كرتونية بتشير قاموس محدود لما الكلام يطابق. نموذج أولي، مش ترجمة لغة إشارة.</p>
              <span className="card__cta"><span data-en="Try the prototype" data-ar="جرّب النموذج">جرّب النموذج</span> <span className="arw">↗</span></span>
            </div>
          </a>
        </article>
        <article className="card reveal">
          <a href="https://bloom-device-cmi2r.ship.place/" target="_blank" rel="noopener" className="card__link">
            <div className="card__media"><img src="assets/shots/kharitat-tariq.webp" width="1200" height="750" loading="lazy" decoding="async" alt="خريطة الطريق — الصفحة الرئيسية: محطات الطريق وأذكار الصباح وورد القرآن" /></div>
            <div className="card__body">
              <p className="card__kicker"><span className="idx">06</span> <span data-en="WEB APP" data-ar="تطبيق ويب">تطبيق ويب</span></p>
              <h3 className="card__title"><span className="ar" data-en="The Road Map" data-ar="خريطة الطريق">خريطة الطريق</span> <span className="latin">ROAD MAP</span></h3>
              <p className="card__desc" data-en="An Islamic app that runs in the browser: the whole Quran, 114 surahs and 604 pages, with the Muyassar tafsir and recitation by several reciters; morning and evening adhkar with counters; the Forty Hadith with Bukhari and Muslim and their explanations; prophetic medicine; duas sorted by occasion; a seerah map with the companions' stories in audio and text; and a 27-step study path with a progress counter." data-ar="تطبيق إسلامي كامل بيشتغل في المتصفح: المصحف كله ١١٤ سورة و٦٠٤ صفحات بالتفسير الميسر وتلاوة بأصوات قراء، وأذكار الصباح والمساء بعدّادات، والأربعين النووية والبخاري ومسلم بشرح، والطب النبوي، وأدعية مصنفة، وخريطة السيرة النبوية وقصص الصحابة صوتًا ومكتوبًا، ومسار البناء المنهجي في ٢٧ خطوة بعدّاد تقدم.">تطبيق إسلامي كامل بيشتغل في المتصفح: المصحف كله ١١٤ سورة و٦٠٤ صفحات بالتفسير الميسر وتلاوة بأصوات قراء، وأذكار الصباح والمساء بعدّادات، والأربعين النووية والبخاري ومسلم بشرح، والطب النبوي، وأدعية مصنفة، وخريطة السيرة النبوية وقصص الصحابة صوتًا ومكتوبًا، ومسار البناء المنهجي في ٢٧ خطوة بعدّاد تقدم.</p>
              <span className="card__cta"><span data-en="Open the app" data-ar="افتح التطبيق">افتح التطبيق</span> <span className="arw">↗</span></span>
            </div>
          </a>
        </article>
      </div>
    </div>
  </section>
  <section className="section section--apps" id="apps">
    <div className="wrap">
      <div className="head">
        <p className="eyebrow"><span data-en="FLUTTER" data-ar="فلاتر">فلاتر</span></p>
        <h2 className="h2"><span data-en="Eight" data-ar="ثمانية">ثمانية</span> <em data-en="apps" data-ar="تطبيقات">تطبيقات</em></h2>
        <p className="head__note" data-en="Each one is built whole — interface, state, and a real account or API. The demo opens in the browser, and the code is on GitHub." data-ar="كل واحد مبني كامل: واجهة، حالة، وحساب أو API حقيقي. الديمو بيفتح في المتصفح من غير تحميل، والكود على جيت هاب.">كل واحد مبني كامل: واجهة، حالة، وحساب أو API حقيقي. الديمو بيفتح في المتصفح من غير تحميل، والكود على جيت هاب.</p>
      </div>
      <div className="apps">
        <article className="app reveal">
          <div className="app__media"><img src="assets/shots/app-masroofy.webp" width="600" height="900" loading="lazy" decoding="async" alt="مصاريفي — تطبيق مصاريف" /></div>
          <div className="app__body">
            <h3>مصاريفي <span className="latin">MASROOFY</span></h3>
            <p data-en="Monthly expenses with a budget, categories and reports. Data saved on the server." data-ar="مصاريف شهرية بميزانية وفئات وتقارير، وبياناتك محفوظة على السيرفر.">مصاريف شهرية بميزانية وفئات وتقارير، وبياناتك محفوظة على السيرفر.</p>
            <div className="app__links">
              <a href="https://somvv3a.github.io/masroofy/" target="_blank" rel="noopener" data-en="Demo ↗" data-ar="الديمو ↗">الديمو ↗</a>
              <a href="https://github.com/somvv3a/masroofy" target="_blank" rel="noopener" data-en="Code ↗" data-ar="الكود ↗">الكود ↗</a>
            </div>
          </div>
        </article>
        <article className="app reveal">
          <div className="app__media"><img src="assets/shots/app-mawaqit.webp" width="600" height="900" loading="lazy" decoding="async" alt="مواقيت — تطبيق مواقيت الصلاة" /></div>
          <div className="app__body">
            <h3>مواقيت <span className="latin">MAWAQIT</span></h3>
            <p data-en="Prayer times for Egyptian cities with a countdown and Hijri date." data-ar="مواقيت الصلاة لمدن مصر مع عدّاد تنازلي وتاريخ هجري.">مواقيت الصلاة لمدن مصر مع عدّاد تنازلي وتاريخ هجري.</p>
            <div className="app__links">
              <a href="https://somvv3a.github.io/mawaqit/" target="_blank" rel="noopener" data-en="Demo ↗" data-ar="الديمو ↗">الديمو ↗</a>
              <a href="https://github.com/somvv3a/mawaqit" target="_blank" rel="noopener" data-en="Code ↗" data-ar="الكود ↗">الكود ↗</a>
            </div>
          </div>
        </article>
        <article className="app reveal">
          <div className="app__media"><img src="assets/shots/app-tamarini.webp" width="600" height="900" loading="lazy" decoding="async" alt="تمريني — تطبيق خطط تمرين" /></div>
          <div className="app__body">
            <h3>تمريني <span className="latin">TAMARINI</span></h3>
            <p data-en="Workout plans and a live session with a rest timer and set tracking." data-ar="خطط تمرين وجلسة مباشرة بمؤقّت راحة وتتبّع للمجموعات.">خطط تمرين وجلسة مباشرة بمؤقّت راحة وتتبّع للمجموعات.</p>
            <div className="app__links">
              <a href="https://somvv3a.github.io/tamarini/" target="_blank" rel="noopener" data-en="Demo ↗" data-ar="الديمو ↗">الديمو ↗</a>
              <a href="https://github.com/somvv3a/tamarini" target="_blank" rel="noopener" data-en="Code ↗" data-ar="الكود ↗">الكود ↗</a>
            </div>
          </div>
        </article>
        <article className="app reveal">
          <div className="app__media"><img src="assets/shots/app-matami.webp" width="600" height="900" loading="lazy" decoding="async" alt="مطعم النخيل — تطبيق قائمة وسلة" /></div>
          <div className="app__body">
            <h3>مطعم النخيل <span className="latin">PALM</span></h3>
            <p data-en="A menu with categories, item details, and a cart with quantities and a total." data-ar="قائمة طعام بفئات، تفاصيل صنف، وسلة بكميات وإجمالي.">قائمة طعام بفئات، تفاصيل صنف، وسلة بكميات وإجمالي.</p>
            <div className="app__links">
              <a href="https://somvv3a.github.io/matami/" target="_blank" rel="noopener" data-en="Demo ↗" data-ar="الديمو ↗">الديمو ↗</a>
              <a href="https://github.com/somvv3a/matami" target="_blank" rel="noopener" data-en="Code ↗" data-ar="الكود ↗">الكود ↗</a>
            </div>
          </div>
        </article>
        <article className="app reveal">
          <div className="app__media"><img src="assets/shots/app-mothakirat.webp" width="600" height="900" loading="lazy" decoding="async" alt="مذكراتي — تطبيق ملاحظات" /></div>
          <div className="app__body">
            <h3>مذكراتي <span className="latin">NOTES</span></h3>
            <p data-en="Notes with categories, search and pinning, saved to your account." data-ar="ملاحظات بتصنيفات وبحث وتثبيت، محفوظة على حسابك.">ملاحظات بتصنيفات وبحث وتثبيت، محفوظة على حسابك.</p>
            <div className="app__links">
              <a href="https://somvv3a.github.io/mothakirat/" target="_blank" rel="noopener" data-en="Demo ↗" data-ar="الديمو ↗">الديمو ↗</a>
              <a href="https://github.com/somvv3a/mothakirat" target="_blank" rel="noopener" data-en="Code ↗" data-ar="الكود ↗">الكود ↗</a>
            </div>
          </div>
        </article>
        <article className="app reveal">
          <div className="app__media"><img src="assets/shots/app-ikhtibar.webp" width="600" height="900" loading="lazy" decoding="async" alt="اختبار — تطبيق كويز عربي" /></div>
          <div className="app__body">
            <h3>اختبار <span className="latin">QUIZ</span></h3>
            <p data-en="An Arabic quiz with three topics, a timer per question and a result review." data-ar="كويز عربي بثلاث مواضيع ومؤقّت لكل سؤال ومراجعة نتيجة.">كويز عربي بثلاث مواضيع ومؤقّت لكل سؤال ومراجعة نتيجة.</p>
            <div className="app__links">
              <a href="https://somvv3a.github.io/ikhtibar/" target="_blank" rel="noopener" data-en="Demo ↗" data-ar="الديمو ↗">الديمو ↗</a>
              <a href="https://github.com/somvv3a/ikhtibar" target="_blank" rel="noopener" data-en="Code ↗" data-ar="الكود ↗">الكود ↗</a>
            </div>
          </div>
        </article>
        <article className="app reveal">
          <div className="app__media"><img src="assets/shots/app-taqs.webp" width="600" height="900" loading="lazy" decoding="async" alt="طقس — تطبيق حالة الجو" /></div>
          <div className="app__body">
            <h3>طقس <span className="latin">WEATHER</span></h3>
            <p data-en="Weather and a six-day forecast with city search." data-ar="حالة الجو وستة أيام قدام مع بحث المدن.">حالة الجو وستة أيام قدام مع بحث المدن.</p>
            <div className="app__links">
              <a href="https://somvv3a.github.io/taqs/" target="_blank" rel="noopener" data-en="Demo ↗" data-ar="الديمو ↗">الديمو ↗</a>
              <a href="https://github.com/somvv3a/taqs" target="_blank" rel="noopener" data-en="Code ↗" data-ar="الكود ↗">الكود ↗</a>
            </div>
          </div>
        </article>
        <article className="app reveal">
          <div className="app__media"><img src="assets/shots/app-qartas.webp" width="600" height="900" loading="lazy" decoding="async" alt="قرطاس — تطبيق مولّد رموز QR" /></div>
          <div className="app__body">
            <h3>قرطاس <span className="latin">QARTAS</span></h3>
            <p data-en="A QR generator with colours, types and history saved to your account." data-ar="مولّد رموز QR بألوان وأنواع وسجل محفوظ على حسابك.">مولّد رموز QR بألوان وأنواع وسجل محفوظ على حسابك.</p>
            <div className="app__links">
              <a href="https://somvv3a.github.io/qartas/" target="_blank" rel="noopener" data-en="Demo ↗" data-ar="الديمو ↗">الديمو ↗</a>
              <a href="https://github.com/somvv3a/qartas" target="_blank" rel="noopener" data-en="Code ↗" data-ar="الكود ↗">الكود ↗</a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
  <section className="section" id="services">
    <div className="wrap">
      <div className="head">
        <p className="eyebrow"><span data-en="WHAT I DO" data-ar="بقدم إيه">بقدم إيه</span></p>
        <h2 className="h2"><span data-en="What you" data-ar="اللي">اللي</span> <em data-en="get" data-ar="بتاخده">بتاخده</em></h2>
      </div>
      <ol className="services">
        <li className="reveal">
          <span className="svc__num">01</span>
          <h3 data-en="A site for your business" data-ar="موقع لبيزنسك">موقع لبيزنسك</h3>
          <p data-en="One page or a full site, Arabic or English, mobile-first from the start." data-ar="صفحة واحدة أو موقع كامل، عربي أو إنجليزي، متوافق مع الموبايل من الأساس.">صفحة واحدة أو موقع كامل، عربي أو إنجليزي، متوافق مع الموبايل من الأساس.</p>
        </li>
        <li className="reveal">
          <span className="svc__num">02</span>
          <h3 data-en="An online store" data-ar="متجر أونلاين">متجر أونلاين</h3>
          <p data-en="Categories, products, product pages and a cart. The order reaches you on WhatsApp or an admin panel." data-ar="أقسام ومنتجات وصفحة منتج وسلة، والطلب بيوصل على واتساب أو على لوحة تحكم.">أقسام ومنتجات وصفحة منتج وسلة، والطلب بيوصل على واتساب أو على لوحة تحكم.</p>
        </li>
        <li className="reveal">
          <span className="svc__num">03</span>
          <h3 data-en="A Flutter app" data-ar="تطبيق فلاتر">تطبيق فلاتر</h3>
          <p data-en="A mobile app with an Arabic right-to-left interface, running on Android and built for the web too." data-ar="تطبيق موبايل بواجهة عربية من اليمين للشمال، بيشتغل على أندرويد وبيتبني للويب كمان.">تطبيق موبايل بواجهة عربية من اليمين للشمال، بيشتغل على أندرويد وبيتبني للويب كمان.</p>
        </li>
        <li className="reveal">
          <span className="svc__num">04</span>
          <h3 data-en="Fixing what's broken" data-ar="تعديل وإصلاح">تعديل وإصلاح</h3>
          <p data-en="Mobile layout problems, slowness, and messy code in a site you already have." data-ar="مشاكل العرض على الموبايل، البطء، وتنظيم الكود في موقع موجود بالفعل.">مشاكل العرض على الموبايل، البطء، وتنظيم الكود في موقع موجود بالفعل.</p>
        </li>
      </ol>
    </div>
  </section>
  <section className="section" id="skills">
    <div className="wrap">
      <div className="head">
        <p className="eyebrow"><span data-en="THE TOOLBOX" data-ar="العدة">العدة</span></p>
        <h2 className="h2"><span data-en="Tools I" data-ar="اللي">اللي</span> <em data-en="use" data-ar="بشتغل بيه">بشتغل بيه</em></h2>
      </div>
      <div className="skills">
        <div className="skill reveal">
          <p className="skill__k" data-en="WEB" data-ar="الويب">الويب</p>
          <ul><li>HTML</li><li>CSS</li><li>JavaScript</li><li>Bootstrap</li><li>PHP</li><li>MySQL</li><li>Supabase</li><li>RTL</li></ul>
        </div>
        <div className="skill reveal">
          <p className="skill__k" data-en="MOBILE" data-ar="الموبايل">الموبايل</p>
          <ul><li>Flutter</li><li>Dart</li><li data-en="Arabic RTL UI" data-ar="واجهة عربية RTL">واجهة عربية RTL</li><li data-en="Server storage" data-ar="تخزين على السيرفر">تخزين على السيرفر</li></ul>
        </div>
        <div className="skill reveal">
          <p className="skill__k" data-en="SECURITY" data-ar="الأمن">الأمن</p>
          <ul><li>OWASP Top 10</li><li>Burp Suite</li><li>Nmap</li><li>Wireshark</li><li data-en="Vulnerability reports" data-ar="تقارير ثغرات">تقارير ثغرات</li></ul>
        </div>
        <div className="skill reveal">
          <p className="skill__k" data-en="TOOLS" data-ar="أدوات">أدوات</p>
          <ul><li>Git</li><li>GitHub</li><li>Linux</li><li data-en="Arabic / English" data-ar="عربي / إنجليزي">عربي / إنجليزي</li></ul>
        </div>
      </div>
    </div>
  </section>
  <section className="section" id="cv">
    <div className="wrap cv">
      <div className="cv__text">
        <p className="eyebrow"><span data-en="THE CV" data-ar="السيرة الذاتية">السيرة الذاتية</span></p>
        <h2 className="h2"><span data-en="Two" data-ar="نسختين">نسختين</span> <em data-en="PDFs" data-ar="PDF">PDF</em></h2>
        <p data-en="Education, certificates, graduation project and experience. Two versions: web and mobile, and information security." data-ar="التعليم، الشهادات، مشروع التخرج، والخبرة. نسختين: نسخة الويب والموبايل، ونسخة أمن المعلومات.">التعليم، الشهادات، مشروع التخرج، والخبرة. نسختين: نسخة الويب والموبايل، ونسخة أمن المعلومات.</p>
        <div className="about__actions">
          <a className="btn btn--solid" href="assets/Ismael-Mohamed-CV.pdf" target="_blank" rel="noopener"><span data-en="Web &amp; mobile CV" data-ar="سيرة الويب والموبايل">سيرة الويب والموبايل</span> <span className="arw">↗</span></a>
          <a className="btn" href="assets/Ismail-Mohamed-CV.pdf" target="_blank" rel="noopener"><span data-en="Security CV" data-ar="سيرة أمن المعلومات">سيرة أمن المعلومات</span> <span className="arw">↗</span></a>
        </div>
      </div>
      <ul className="cv__list">
        <li className="reveal"><span data-en="B.Sc. Computer Science & AI — Banha University, 2021–2026" data-ar="بكالوريوس الحسابات والذكاء الاصطناعي — جامعة بنها، 2021–2026">بكالوريوس الحسابات والذكاء الاصطناعي — جامعة بنها، 2021–2026</span></li>
        <li className="reveal"><span data-en="CRTOM — Red Team Leaders, Dec 2025" data-ar="CRTOM — Red Team Leaders، ديسمبر 2025">CRTOM — Red Team Leaders، ديسمبر 2025</span></li>
        <li className="reveal"><span data-en="eJPT · eWAPT · Linux+ · Dark Web & OSINT" data-ar="eJPT · eWAPT · Linux+ · Dark Web & OSINT">eJPT · eWAPT · Linux+ · Dark Web & OSINT</span></li>
        <li className="reveal"><span data-en="Graduation project: StockVest — AI stock prediction, graded excellent" data-ar="مشروع التخرج: StockVest — منصة تنبؤ بالبورصة بالذكاء الاصطناعي، تقدير ممتاز">مشروع التخرج: StockVest — منصة تنبؤ بالبورصة بالذكاء الاصطناعي، تقدير ممتاز</span></li>
      </ul>
    </div>
  </section>
  <section className="section contact" id="contact">
    <div className="wrap">
      <p className="eyebrow center"><span data-en="CONTACT" data-ar="تواصل">تواصل</span></p>
      <h2 className="h2 h2--center"><span data-en="Let's" data-ar="خلّينا">خلّينا</span> <em data-en="talk" data-ar="نتكلم">نتكلم</em></h2>
      <p className="contact__sub" data-en="Have a project or a site that needs fixing? Tell me what it does today and where it breaks. I read every message." data-ar="عندك مشروع أو موقع محتاج يتصلّح؟ قولي بيعمل إيه دلوقتي وبيتعب فين. بقرأ كل رسالة.">عندك مشروع أو موقع محتاج يتصلّح؟ قولي بيعمل إيه دلوقتي وبيتعبه فين. بقرأ كل رسالة.</p>
      <div className="contact__grid">
        <a className="cbox reveal" href="https://wa.me/201040685877" target="_blank" rel="noopener">
          <span className="cbox__ic">☏</span>
          <b>WhatsApp</b>
          <small dir="ltr">+20 104 068 5877</small>
          <span className="cbox__arw">↗</span>
        </a>
        <a className="cbox reveal" href="mailto:ismaelmohamed0100@gmail.com">
          <span className="cbox__ic">✉</span>
          <b>Email</b>
          <small dir="ltr">ismaelmohamed0100@gmail.com</small>
          <span className="cbox__arw">↗</span>
        </a>
        <a className="cbox reveal" href="https://github.com/somvv3a" target="_blank" rel="noopener">
          <span className="cbox__ic">⌥</span>
          <b>GitHub</b>
          <small dir="ltr">github.com/somvv3a</small>
          <span className="cbox__arw">↗</span>
        </a>
        <a className="cbox reveal" href="https://www.linkedin.com/in/ismail-mohamed-b51137323" target="_blank" rel="noopener">
          <span className="cbox__ic">in</span>
          <b>LinkedIn</b>
          <small dir="ltr">ismail-mohamed</small>
          <span className="cbox__arw">↗</span>
        </a>
      </div>
    </div>
  </section>
    </>
  )
}

export function Foot() {
  return (
    <footer className="foot">
<div className="wrap foot__in">
    <p className="foot__note" data-en="© 2026 Ismael Mohamed. Regista Store is a live store for a real client; Balloons Decor is a design proposal for a real business and is not its official site. The rest are personal projects. Names and prices inside the demos are examples." data-ar="© 2026 اسماعيل محمد. ريجستا ستور متجر شغال لعميل حقيقي، وبالونز ديكور عرض تصميم لبزنس حقيقي ومش موقعه الرسمي. باقي الأعمال مشاريع شخصية، والأسماء والأسعار جوه النماذج أمثلة.">© 2026 اسماعيل محمد. ريجستا ستور متجر شغال لعميل حقيقي، وبالونز ديكور عرض تصميم لبزنس حقيقي ومش موقعه الرسمي. باقي الأعمال مشاريع شخصية، والأسماء والأسعار جوه النماذج أمثلة.</p>
    <p className="foot__meta"><span data-en="Banha, Egypt" data-ar="بنها، مصر">بنها، مصر</span> · <span data-en="Built by hand" data-ar="مبني بالإيد">مبني بالإيد</span></p>
  </div>
    </footer>
  )
}
