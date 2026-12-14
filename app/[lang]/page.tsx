import { notFound } from "next/navigation";
import { getContent, getT, isLocale } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Machine } from "@/components/Machine";
import { AboutArt } from "@/components/AboutArt";
import { Services } from "@/components/Services";
import { Faq } from "@/components/Faq";
import { CopyButton } from "@/components/CopyButton";
import { Counter, Draw, Marquee, PopGroup, Proc, Reveal, SlideIn, Wipe } from "@/components/fx";
import { IdeaRing, MaskLine, Rise } from "@/components/hero";
import { drawify } from "@/lib/draw";

/** Inline icon whose strokes <Draw> can animate. */
const Icon = ({ vb, svg }: { vb: string; svg: string }) => (
  <svg viewBox={vb} aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawify(svg) }} />
);

const STACK = ["Laravel", "Next.js", "React", "Flutter", "React Native", "Odoo", "MySQL", "Docker", "WordPress", "Shopify", "SEO"];

const BENEFITS: [string, string, string][] = [
  ["M24 6A18 18 0 1 0 24.01 6ZM24 14V24L31 29", "Hours back every week", "Orders, reminders, reports and data entry run on their own, so your team spends its time on customers, not copying numbers."],
  ["M24 5L39 11V21C39 31 32.5 38 24 42C15.5 38 9 31 9 21V11ZM17 23L22 28L31 18", "Fewer costly mistakes", "One system holds your sales, stock and invoices, so nobody retypes figures between spreadsheets and nothing falls through the gaps."],
  ["M14 5H34Q37 5 37 8V40Q37 43 34 43H14Q11 43 11 40V8Q11 5 14 5ZM16 30L22 24L27 28L33 20", "Your business, live on your phone", "Dashboards show sales, stock and cash as they happen, so decisions are based on today's numbers, not last month's."],
  ["M10 16H38L35 42H13ZM18 16V13A6 6 0 0 1 30 13V16", "Open for business 24/7", "Customers book, order and pay online at any hour, and you get notified instantly, even while the shop is closed."],
  ["M12 5H30L38 13V43H12ZM30 5V13H38M18 22H32M18 28H32M18 34H26", "Ready for e-invoicing", "An ERP that produces clean, structured invoices puts you in a good position as Morocco's mandatory e-invoicing reaches more businesses."],
  ["M6 40H42M10 34L19 25L26 31L40 16M32 16H40V24", "Grow without extra admin", "When orders double, the software handles the extra work, so growth doesn't automatically mean hiring more people for paperwork."],
];

const INDUSTRIES: [string, string, string, string[]][] = [
  ["M12 42V20a12 12 0 0 1 24 0v22M6 42h36M20 42V31a4 4 0 0 1 8 0v11", "Riads and hotels", "Direct online bookings, room availability in one place, and guests notified automatically, so you depend less on booking platforms.", ["Booking engine", "Payments", "Guest messages"]],
  ["M8 18L11 8h26l3 10M8 18v24h32V18M8 18a5.3 5.3 0 0 0 10.6 0a5.3 5.3 0 0 0 10.6 0a5.3 5.3 0 0 0 10.6 0M20 42V30h8v12", "Shops and retail", "A till that updates stock in every store, online orders that land in the same system, and daily sales you can check from your phone.", ["Point of sale", "Stock", "Online store"]],
  ["M6 22L24 8l18 14M11 18v24h26V18M20 42V31h8v11", "Real estate", "Property listings, leads followed up on time, payment schedules for buyers and a client portal for documents and progress.", ["Listings", "CRM", "Client portal"]],
  ["M12 42V8h4v34M16 8h24M16 15l9-7M37 8v11M34 19h6v6h-6zM6 42h16", "Construction and trades", "Quotes that turn into invoices, purchase orders per site, and costs tracked against the budget while the work is still going on.", ["Quotes", "Purchasing", "Site costs"]],
  ["M10 18h22v12a11 11 0 0 1-22 0zM32 21h4a4 4 0 0 1 0 8h-4M16 8v5M21 6v7M26 8v5", "Restaurants and cafés", "QR menus and ordering, ingredient stock that follows every sale, and a clear end-of-day report for each branch.", ["QR ordering", "Ingredients", "Daily reports"]],
  ["M8 12h32v28H8zM8 20h32M16 8v8M32 8v8M24 25v10M19 30h10", "Clinics and services", "Online appointments, automatic reminders that cut no-shows, and client records kept organised and private.", ["Appointments", "Reminders", "Records"]],
];

const CARE: [string, string][] = [
  ["Monitoring and hosting", "We keep an eye on your app and fix problems quickly, often before your customers notice."],
  ["Security updates", "Frameworks, plugins and servers kept patched, so your data and your customers' data stay safe."],
  ["Backups", "Your data is backed up regularly and can be restored if something goes wrong."],
  ["Fixes and small changes", "Handled by the developers who built it, who already know your code."],
  ["New features as you grow", "Online payments, a new report, a customer portal: added when your business needs them."],
  ["App Store and Google Play updates", "Mobile apps kept compatible with new iOS and Android versions and published for you."],
];

const BOARD: [string, string, "ok" | "wip"][] = [
  ["Uptime monitoring", "Online", "ok"],
  ["Security updates", "Installed", "ok"],
  ["Daily backups", "Done", "ok"],
  ["Android & iOS build", "Published", "ok"],
  ["Speed check", "Fast", "ok"],
  ["New feature: online payments", "In progress", "wip"],
];

const STACK_ROWS: [string, string[]][] = [
  ["Websites and web apps", ["Laravel", "Next.js", "React"]],
  ["Mobile apps", ["Flutter", "React Native"]],
  ["ERP", ["Odoo", "Custom ERP"]],
  ["Data", ["MySQL", "REST APIs"]],
  ["Hosting and delivery", ["Docker", "Git", "HTTPS"]],
  ["Websites and shops", ["WordPress", "Shopify", "SEO"]],
];

const SECURITY: [string, string, string][] = [
  ["M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5z", "Encrypted connections", "Every app runs over HTTPS, so data between your users and the server can't be read in transit."],
  ["M12 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8zM4 21c0-4 4-7 8-7s8 3 8 7", "The right access for each person", "Roles and permissions, so each employee sees and changes only what their job needs."],
  ["M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4", "Backups you can restore", "Regular automatic backups of your database and files, kept separately from the app."],
  ["M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4", "Tested before it goes live", "Changes are tried in a separate test version first, so your real data and customers are never the test."],
  ["M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", "Personal data handled with care", "Passwords stored hashed, personal data kept to what is needed, with Morocco's data protection law 09‑08 in mind."],
];

const DB = '<path d="M8 10c0-6 28-6 28 0v24c0 6-28 6-28 0zM8 10c0 6 28 6 28 0M8 22c0 6 28 6 28 0"/>';
const AV_RING =
  '<path d="M50 6C74 6 91 24 90 48 89 72 71 90 47 90 23 89 6 71 6 47 7 24 26 6 52 7"/><path d="M47 11C69 11 86 27 85 49 84 70 68 86 47 85 26 84 11 68 12 47 13 27 29 12 50 12"/>';
const BARS = [60, 82, 48, 96, 70, 100, 88, 64, 92, 76, 84, 98];

/** Labels of the GT Management screen mock-up, per page language. */
const MOCK = {
  en: { bar: "Dashboard", nav: ["Dashboard", "Quotes", "Invoices", "Stock", "Point of sale", "Accounting"], kpi: ["Sales this month", "Invoices", "Warehouses"], st: ["Paid", "Sent", "Quote"] },
  fr: { bar: "Tableau de bord", nav: ["Tableau de bord", "Devis", "Factures", "Stock", "Caisse", "Comptabilité"], kpi: ["Ventes du mois", "Factures", "Entrepôts"], st: ["Payée", "Envoyée", "Devis"] },
  ar: { bar: "لوحة القيادة", nav: ["لوحة القيادة", "عروض الأسعار", "الفواتير", "المخزون", "نقطة البيع", "المحاسبة"], kpi: ["مبيعات الشهر", "الفواتير", "المستودعات"], st: ["مدفوعة", "مُرسلة", "عرض سعر"] },
} as const;


export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getT(lang);
  const c = getContent(lang);
  const rtl = lang === "ar";
  const flowArrow = rtl ? "←" : "→";
  const mk = MOCK[lang];

  const h1 =
    lang === "fr" ? (
      <h1 aria-label="Relier vos idées au code.">
        <MaskLine i={0}>Relier vos</MaskLine>
        <MaskLine i={1}>
          <span className="hl">
            idées
            <IdeaRing />
          </span>{" "}
          au <span className="t">code.</span>
        </MaskLine>
      </h1>
    ) : lang === "ar" ? (
      <h1 aria-label="نربط الأفكار بالكود.">
        <MaskLine i={0}>
          نربط{" "}
          <span className="hl">
            الأفكار
            <IdeaRing />
          </span>
        </MaskLine>
        <MaskLine i={1}>
          <span className="t">بالكود.</span>
        </MaskLine>
      </h1>
    ) : (
      <h1 aria-label="Connecting ideas to code.">
        <MaskLine i={0}>Connecting</MaskLine>
        <MaskLine i={1}>
          <span className="hl">
            ideas
            <IdeaRing />
          </span>{" "}
          to <span className="t">code.</span>
        </MaskLine>
      </h1>
    );

  return (
    <>
      <a className="skip" href="#main">
        {{ en: "Skip to content", fr: "Aller au contenu", ar: "انتقل إلى المحتوى" }[lang]}
      </a>
      <Header
        lang={lang}
        l={{
          home: c.meta.home,
          sections: c.meta.sections,
          langnav: c.meta.langnav,
          cta: t("Start a project"),
          menu: t.x("menu"),
          close: t.x("close"),
          links: [
            { href: "#services", label: t("Services") },
            { href: "#industries", label: t("Industries") },
            { href: "#work", label: t("Work") },
            { href: "#care", label: t("App care") },
            { href: "#team", label: t("Team") },
            { href: "#faq", label: t("FAQ") },
          ],
        }}
      />

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className="hero" id="top">
          <div className="wrap">
            {h1}
            <div className="hero-row">
              <Rise delay={0.6}>
                <p className="lede">
                  {t("We're a software team in Marrakech. You bring the idea, we build the web app, mobile app or ERP that runs it, and connect it to the way your business already works.")}
                </p>
              </Rise>
              <Rise delay={0.72} className="cta">
                <a className="btn b1" href="#contact">
                  {t("Start a project")}
                </a>
                <a className="btn b2" href="#work">
                  {t("See our work")}
                </a>
              </Rise>
            </div>
          </div>
        </section>

        <Machine
          ideas={c.ideas}
          label={t("How an idea becomes code")}
          ideaLabel={t("Your idea")}
          shipped={t("✓ Shipped")}
          note={t("Example ideas, and the first lines of code we'd write for them.")}
        />

        <Marquee words={STACK} />

        {/* ---------- About ---------- */}
        <section className="band" id="about" style={{ paddingBottom: 0 }}>
          <div className="wrap ab">
            <AboutArt alt={t("Line drawing of a lightbulb joined by a bridge line to a laptop showing code")} />
            <div>
              <Reveal as="h2">{t("We build the bridge between how you work and the software you use.")}</Reveal>
              <Reveal as="p" className="lede" delay={0.1}>
                {t("That gap is where hours disappear: copying numbers between spreadsheets, chasing invoices, checking stock by phone. We close it with custom web apps, mobile apps and ERP systems, made by three developers in Marrakech.")}
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section className="band" id="services">
          <div className="wrap">
            <div className="svc-top">
              <Reveal as="h2">{t("What we build")}</Reveal>
              <Reveal as="p" className="lede" delay={0.1}>
                {t("Software made for your business, not a template bent to fit it. Four things we do every day, and do best together.")}
              </Reveal>
            </div>
            <Services svc={c.svc} rtl={rtl} swipe={t.x("swipe")} slide={t.x("slide")} />
          </div>
        </section>

        {/* ---------- Benefits ---------- */}
        <section className="band" id="benefits" aria-labelledby="ben-h">
          <div className="wrap">
            <div className="svc-top">
              <Reveal as="h2" id="ben-h">
                {t("What going digital changes for your business")}
              </Reveal>
              <Reveal as="p" className="lede" delay={0.1}>
                {t("Custom software isn't about having an app for the sake of it. It's about these six things, felt every day by you, your team and your customers.")}
              </Reveal>
            </div>
            <div className="bens">
              {BENEFITS.map(([d, h, p], i) => (
                <Reveal as="article" className="ben" key={h} delay={(i % 3) * 0.1} duration={0.7}>
                  <Draw delay={0.2 + (i % 3) * 0.1} duration={1.2}>
                    <Icon vb="0 0 48 48" svg={`<path d="${d}"/>`} />
                  </Draw>
                  <h3>{t(h)}</h3>
                  <p>{t(p)}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Industries ---------- */}
        <section className="band" id="industries" aria-labelledby="ind-h" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="svc-top">
              <Reveal as="h2" id="ind-h">
                {t("Built for the way Moroccan businesses work")}
              </Reveal>
              <Reveal as="p" className="lede" delay={0.1}>
                {t("Every sector has its own headaches. Here is what we typically build for the businesses we talk to most.")}
              </Reveal>
            </div>
            <div className="inds">
              {INDUSTRIES.map(([d, h, p, tags], i) => (
                <Reveal as="article" className="ind" key={h} delay={(i % 3) * 0.08}>
                  <Draw delay={0.25} duration={1.2} style={{ gridRow: "span 3" }}>
                    <Icon vb="0 0 48 48" svg={`<path d="${d}"/>`} />
                  </Draw>
                  <h3>{t(h)}</h3>
                  <p>{t(p)}</p>
                  <div className="tags">
                    {tags.map((x) => (
                      <span key={x}>{t(x)}</span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Work ---------- */}
        <section className="band" id="work">
          <div className="wrap">
            <Reveal as="h2">{t("Work our team has shipped")}</Reveal>
            <Reveal as="p" className="lede" style={{ marginTop: 18 }} delay={0.1}>
              {t("Before Fast Bridge Digital, our developers were already building ERPs, websites and apps for businesses in Morocco.")}
            </Reveal>
            <div className="feat">
              <Reveal>
                <span className="kick">{t("Featured · SaaS ERP")}</span>
                <h3>{t("GT Management, a multi-tenant ERP for Moroccan SMEs")}</h3>
                <p>
                  {t("Designed, built and deployed end to end. Quotes, invoices, stock across several warehouses, point of sale and accounting on the Moroccan chart of accounts. Every client company gets its own subdomain and its own database.")}
                </p>
                <div className="stackl">
                  <b>Laravel</b>
                  <b>Next.js</b>
                  <b>MySQL</b>
                  <b>Docker</b>
                </div>
                <a className="go" href="https://ismailbouaichi.com" target="_blank" rel="noopener">
                  {t("Visit the project →")}
                </a>
              </Reveal>
              <div>
                <Reveal className="app" rotate={-3} y={80} duration={1.1}>
                  <div className="top">
                    <i />
                    <i />
                    <i />
                    <span>client.gt-management · {mk.bar}</span>
                  </div>
                  <div className="body">
                    <div className="side">
                      <b>GT Management</b>
                      {mk.nav.map((n, i) => (
                        <span key={n} className={i === 0 ? "on" : undefined}>
                          {n}
                        </span>
                      ))}
                    </div>
                    <div className="main">
                      <div className="kpis">
                        <div className="kpi">
                          <small>{mk.kpi[0]}</small>
                          <b>
                            <Counter to={184250} /> DH
                          </b>
                        </div>
                        <div className="kpi">
                          <small>{mk.kpi[1]}</small>
                          <b>
                            <Counter to={126} />
                          </b>
                        </div>
                        <div className="kpi">
                          <small>{mk.kpi[2]}</small>
                          <b>
                            <Counter to={3} />
                          </b>
                        </div>
                      </div>
                      <PopGroup className="bars" id="bars" selector="i" from={{ scaleY: 0 }} each={0.05} duration={0.8} amount={0.6}>
                        {BARS.map((h, i) => (
                          <i key={i} style={{ ["--h" as string]: `${h}%` }} className={i === BARS.length - 1 ? "hi" : undefined} />
                        ))}
                      </PopGroup>
                      <div className="rows">
                        <div>
                          <span>FAC-2026-0412 · Riad Atlas</span>
                          <span>12 400 DH</span>
                          <em>{mk.st[0]}</em>
                        </div>
                        <div>
                          <span>FAC-2026-0413 · Café Nour</span>
                          <span>3 950 DH</span>
                          <em>{mk.st[1]}</em>
                        </div>
                        <div>
                          <span>DEV-2026-0198 · Bati Sud</span>
                          <span>48 000 DH</span>
                          <em>{mk.st[2]}</em>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
                <p className="samp">{t("Illustrative screen with sample data.")}</p>
              </div>
            </div>
            <PopGroup className="plist" id="plist" selector=".pc" from={{ opacity: 0, y: 60 }} each={0.08} duration={0.7} amount={0.15}>
              {c.proj.map((p) => (
                <article className="pc" key={p.t}>
                  <span className="k">{p.k}</span>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                  <span className={`st${p.done ? " d" : ""}`}>{p.s}</span>
                </article>
              ))}
            </PopGroup>
          </div>
        </section>

        {/* ---------- Case study ---------- */}
        <section className="band" id="case" aria-labelledby="case-h">
          <div className="wrap">
            <Reveal as="span" className="kick" style={{ fontWeight: 600, color: "var(--teal)", display: "block", marginBottom: 12 }}>
              {t("Case study")}
            </Reveal>
            <Reveal as="h2" id="case-h">
              {t("Inside GT Management: one ERP, many companies")}
            </Reveal>
            <Reveal as="p" className="lede" style={{ marginTop: 18 }} delay={0.1}>
              {t("How our lead developer designed, built and deployed a SaaS ERP that Moroccan SMEs use to run their quotes, invoices, stock and accounting.")}
            </Reveal>
            <div className="case">
              <div>
                <Reveal className="cblock">
                  <span className="n">{t("01 · The problem")}</span>
                  <h3>{t("Small companies juggling five tools")}</h3>
                  <p>{t("Quotes in Word, invoices in Excel, stock on paper and accounting done separately at the end of the month. Numbers had to be typed again at every step, and nobody had a live view of the business.")}</p>
                </Reveal>
                <Reveal className="cblock">
                  <span className="n">{t("02 · What we built")}</span>
                  <h3>{t("Every step of a sale in one system")}</h3>
                  <ul>
                    {["Quotes that become invoices in one click", "Stock tracked across several warehouses", "Point of sale for the counter", "Accounting on the Moroccan chart of accounts", "A dashboard with sales and invoices at a glance"].map((x) => (
                      <li key={x}>{t(x)}</li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal className="cblock">
                  <span className="n">{t("03 · How it works")}</span>
                  <h3>{t("Each company gets its own space")}</h3>
                  <p>{t("Every client company has its own subdomain and its own database, so data never mixes between companies. The back end runs on Laravel, the interface on Next.js, data in MySQL, and everything ships in Docker containers.")}</p>
                </Reveal>
                <Reveal className="cblock">
                  <span className="n">{t("04 · What it changes")}</span>
                  <h3>{t("One source of truth")}</h3>
                  <p>{t("A sale is entered once and flows through to the invoice, the stock and the books. Owners see where the business stands today instead of waiting for month-end, and new companies can be added without a new installation.")}</p>
                </Reveal>
              </div>
              <Reveal as="aside" className="diag" aria-label={t("How GT Management is structured")}>
                <h4>{t("One sale, entered once")}</h4>
                <PopGroup className="flow" selector="b,i" from={{ opacity: 0, scale: 0.6 }} each={0.12} bounce>
                  <b>{t("Quote")}</b>
                  <i>{flowArrow}</i>
                  <b>{t("Invoice")}</b>
                  <i>{flowArrow}</i>
                  <b>{t("Payment")}</b>
                  <i>{flowArrow}</i>
                  <b>{t("Books")}</b>
                </PopGroup>
                <h4>{t("One company, one database")}</h4>
                <div className="ten">
                  {[
                    ["atlas.gt-management", "Company A"],
                    ["nour.gt-management", "Company B"],
                    ["sud.gt-management", "Company C"],
                  ].map(([host, name], i) => (
                    <Draw key={host} delay={0.2 + i * 0.2} duration={1}>
                      <code>{host}</code>
                      <span className="arr" />
                      <Icon vb="0 0 44 44" svg={DB} />
                      <span>{t(name)}</span>
                    </Draw>
                  ))}
                </div>
                <div className="stackl" style={{ marginTop: 0 }}>
                  <b>Laravel</b>
                  <b>Next.js</b>
                  <b>MySQL</b>
                  <b>Docker</b>
                </div>
                <p className="samp">{t("Simplified diagram with example company names.")}</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- Process ---------- */}
        <section className="band" id="process">
          <div className="wrap">
            <Reveal as="h2">{t("How we cross the bridge with you")}</Reveal>
            <Reveal as="p" className="lede" style={{ marginTop: 18 }} delay={0.1}>
              {t("Four steps, the same every time, so you always know where your project is and what happens next.")}
            </Reveal>
            <Proc>
              <PopGroup className="steps" selector=".step" from={{ opacity: 0, y: 40 }} each={0.2} duration={0.7} amount={0.2}>
                {c.steps.map(([h, p], i) => (
                  <div className="step" key={h}>
                    <span className="n">
                      {c.ui.step} {i + 1}
                    </span>
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </div>
                ))}
              </PopGroup>
            </Proc>
          </div>
        </section>

        {/* ---------- App care ---------- */}
        <section className="band" id="care" aria-labelledby="care-h">
          <div className="wrap care">
            <div>
              <Reveal as="h2" id="care-h">
                {t("App management: we stay after launch")}
              </Reveal>
              <Reveal as="p" className="lede" style={{ marginTop: 18 }} delay={0.1}>
                {t("Software is never really finished. We look after your web app, mobile app or ERP so it stays fast, safe and useful as your business changes, and you always have one team to call.")}
              </Reveal>
              <ul className="clist">
                {CARE.map(([b, s], i) => (
                  <li key={b}>
                    <SlideIn delay={i * 0.07} className="clw">
                      <Draw delay={0.3 + i * 0.12} duration={0.5} as="span" style={{ display: "block" }} amount={0}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M7 12.5L10.5 16L17 9" data-d="" pathLength={1} strokeDasharray={1} strokeDashoffset={1} />
                        </svg>
                      </Draw>
                      <div>
                        <b>{t(b)}</b>
                        <span>{t(s)}</span>
                      </div>
                    </SlideIn>
                  </li>
                ))}
              </ul>
            </div>
            <Reveal className="board" id="board">
              <h3>
                {t("Your app this month")} <small>{t("Sample report")}</small>
              </h3>
              <PopGroup selector="em" from={{ opacity: 0, scale: 0 }} each={0.18} duration={0.4} bounce amount={0.4}>
                {BOARD.map(([a, b, k]) => (
                  <div className="brow" key={a}>
                    <span>{t(a)}</span>
                    <em className={k}>{t(b)}</em>
                  </div>
                ))}
              </PopGroup>
              <p className="samp">{t("Example of what a monthly care report covers.")}</p>
            </Reveal>
          </div>
        </section>

        {/* ---------- Tech & security ---------- */}
        <section className="band" id="tech" aria-labelledby="tech-h">
          <div className="wrap">
            <div className="svc-top">
              <Reveal as="h2" id="tech-h">
                {t("How we build, host and protect your software")}
              </Reveal>
              <Reveal as="p" className="lede" delay={0.1}>
                {t("Proven, widely used tools, so your software is easy to maintain and any good developer can work on it later. Security is part of the build, not an extra.")}
              </Reveal>
            </div>
            <div className="tech">
              <Reveal as="dl" className="stk" style={{ margin: 0 }}>
                {STACK_ROWS.map(([dt, dd]) => (
                  <div key={dt}>
                    <dt>{t(dt)}</dt>
                    <dd>
                      {dd.map((x) => (
                        <b key={x}>{t(x)}</b>
                      ))}
                    </dd>
                  </div>
                ))}
              </Reveal>
              <Reveal className="sec" delay={0.1}>
                <h3>{t("Security we build in from day one")}</h3>
                <ul>
                  {SECURITY.map(([d, b, s], i) => (
                    <li key={b}>
                      <Draw delay={0.3 + i * 0.1} duration={0.9} as="span" style={{ display: "block" }}>
                        <Icon vb="0 0 24 24" svg={`<path d="${d}"/>`} />
                      </Draw>
                      <div>
                        <b>{t(b)}</b>
                        <span>{t(s)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- Why now ---------- */}
        <section className="band" id="why">
          <div className="wrap why">
            <div>
              <Reveal as="h2">{t("Why Moroccan businesses are switching now")}</Reveal>
              <Reveal as="p" className="lede" style={{ marginTop: 18 }} delay={0.1}>
                {t("New rules and new funding are pushing companies off spreadsheets and onto connected systems. Here's what's changing.")}
              </Reveal>
            </div>
            <div className="facts">
              {c.facts.map((f) => (
                <Reveal className="fact" key={f.t}>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                  <a href={f.u} target="_blank" rel="noopener">
                    {c.ui.source} {f.s} ↗
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Team ---------- */}
        <section className="band" id="team">
          <div className="wrap">
            <div className="tw">
              <div>
                <Reveal as="h2">{t("The people writing your code")}</Reveal>
                <Reveal as="p" className="lede" style={{ marginTop: 18 }} delay={0.1}>
                  {t("A small team, so you talk directly to the developers building your project, from the first call to launch day.")}
                </Reveal>
                <Reveal as="ul" className="how" delay={0.15}>
                  <li>{t("You talk to developers, not account managers.")}</li>
                  <li>{t("You see working software throughout the build, not just at the end.")}</li>
                  <li>{t("One team for web, mobile and ERP, so nothing gets lost between suppliers.")}</li>
                </Reveal>
              </div>
              <figure className="twimg">
                <Wipe end="center 50%">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/line-team.webp"
                    alt={t("Line drawing of three developers working together at a desk with laptops and a dashboard on a big screen")}
                    width={1000}
                    height={457}
                    loading="lazy"
                    style={{ display: "block" }}
                  />
                </Wipe>
              </figure>
            </div>
            <div className="team">
              {c.people.map((p, i) => (
                <Reveal as="article" className="mem" key={p.n} y={70} rotate={i % 2 ? 2 : -2} delay={i * 0.1}>
                  <Draw className="av" delay={0.3 + i * 0.15} duration={1.2}>
                    <Icon vb="0 0 96 96" svg={AV_RING} />
                    <span>
                      {p.n
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </span>
                  </Draw>
                  <div>
                    <h3>{p.n}</h3>
                    <div className="role">{p.r}</div>
                  </div>
                  <p>{p.b}</p>
                  <a href={p.u} target="_blank" rel="noopener">
                    {c.ui.li} ↗
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="band" id="faq" aria-labelledby="faq-h">
          <div className="wrap faq">
            <div>
              <Reveal as="h2" id="faq-h">
                {t("Questions we hear a lot")}
              </Reveal>
              <Reveal as="p" className="lede" style={{ marginTop: 18 }} delay={0.1}>
                {t("Straight answers about cost, timelines, Odoo, mobile apps and what happens after launch.")}
              </Reveal>
            </div>
            <Faq items={c.faq} />
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className="band" id="contact">
          <div className="wrap">
            <Reveal className="cbox" y={0} scale={0.92} duration={1}>
              <div>
                <h2>{t("Got an idea? Let's write the code.")}</h2>
                <p>{t("Tell us what slows your business down today. We'll reply with a clear plan, a timeline and a price.")}</p>
                <div className="cta" style={{ marginTop: 28 }}>
                  <a className="btn b1" href="mailto:ismailbouaichi10@gmail.com?subject=New%20project%20for%20Fast%20Bridge%20Digital">
                    {t("Email us")}
                  </a>
                  <a className="btn b2" href="https://www.facebook.com/profile.php?id=61590135013133" target="_blank" rel="noopener">
                    {t("Message on Facebook")}
                  </a>
                </div>
              </div>
              <div className="info">
                <div>
                  <small>{t("Email")}</small>
                  <a href="mailto:ismailbouaichi10@gmail.com">ismailbouaichi10@gmail.com</a>
                  <CopyButton value="ismailbouaichi10@gmail.com" copy={c.ui.copy} copied={c.ui.copied} select={c.ui.sel} />
                </div>
                <div>
                  <small>{t("Phone")}</small>
                  <a href="tel:+212631192323">0631-192323</a>
                  <CopyButton value="+212631192323" copy={c.ui.copy} copied={c.ui.copied} select={c.ui.sel} />
                </div>
                <div>
                  <small>{t("Studio")}</small>
                  <span>{t("Unite Sup 3 NR C.M.N, Marrakech, Morocco")}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} {t("Fast Bridge Digital · Connecting ideas to code")}
          </span>
          <span className="kw">{t("Custom software development · Web apps · iOS and Android apps · Odoo ERP integration · Automation · App maintenance · Marrakech, Morocco")}</span>
          <span>
            <a href="https://www.facebook.com/profile.php?id=61590135013133" target="_blank" rel="noopener">
              Facebook
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
