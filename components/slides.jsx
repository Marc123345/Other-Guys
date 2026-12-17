// The 13 slides of "RoofCoat Leads for The Other Guys Construction", one component each.
// Edit copy here. To embed something, import Embed and drop it into any slide.
// import Embed from "./Embed";
import AdVideo from "./AdVideo";
import Count from "./Count";

// Gold accent for the last words of a title, as in the High Technology template.
const A = ({ children }) => <span className="accent">{children}</span>;

// Drifting glow layers behind each slide; `v` picks where the light sits.
const Glow = ({ v = 0 }) => (
  <div className={`glow g${v}`} aria-hidden="true"><i /><i /><i /><span className="spot" /></div>
);

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// The RoofCoat Leads logo, as on roofcoatleads.com: the RC roof badge plus the wordmark.
const Logo = ({ size = 44, className = "" }) => (
  <span className={`logo ${className}`}>
    <img src="/img/logo-icon.svg" alt="" width={size} height={size} />
    <span>RoofCoat <b>Leads</b></span>
  </span>
);

function Frame({ n, total, eyebrow, title, children, className = "" }) {
  return (
    <section className={`slide ${className}`}>
      <Glow v={n % 4} />
      <header className="top">
        <p className="eyebrow">{eyebrow}</p>
        <Logo size={30} className="brand" />
      </header>
      <h2 className="title">{title}</h2>
      {children}
      <footer className="foot">
        <span className="page">{String(n).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </footer>
    </section>
  );
}

/* 01 — Cover */
function Cover() {
  return (
    <section className="slide cover" style={{ backgroundImage: "url(/img/cover.jpg)" }}>
      <Glow v={1} />
      <Logo size={64} className="cover-logo" />
      <div className="cover-body">
        <h1>Commercial roof restoration inquiries for <A>The Other Guys Construction.</A></h1>
        <p className="lead">Pricing and expectations for western Illinois, southeast Iowa and northeast Missouri, prepared for Shane.</p>
      </div>
      <div className="cover-meta">
        <span>December 17, 2026</span>
        <span>roofcoatleads.com</span>
      </div>
    </section>
  );
}

/* 02 — What you asked for */
function Asked(p) {
  const cards = [
    ["01", "$1,500", "A month to us, flat. Campaigns, creative, landing page, CRM and a weekly call."],
    ["02", "~$50", "A day in ad spend, paid on your card directly to Meta and YouTube."],
    ["03", "20–50", "Inquiries a month per market."],
  ];
  return (
    <Frame {...p} eyebrow="What you asked for" title={<>Pricing and expectations, <A>up front.</A></>}>
      <div className="grid-3 stats">
        {cards.map(([num, big, text], i) => (
          <div className={`card ${i === 0 ? "card-wide" : ""}`} key={num}>
            <span className="ghost">{num}</span>
            <strong className="big"><Count>{big}</Count></strong>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className="total">
        <span className="total-label">Together</span>
        <strong><Count>~$3,000 a month</Count></strong>
        <span className="total-math">$1,500 to us + about $1,500 in ad spend (~$50 a day). All-in for one market.</span>
      </div>
      <div className="pills">
        <span>Month to month, cancel any time</span>
        <span>Setup takes 48 hours</span>
        <span>First inquiries usually within 72 hours</span>
      </div>
      <p className="note">An inquiry is a building owner asking for a roof evaluation. It is not a job, volume varies by market, and we do not guarantee a count.</p>
    </Frame>
  );
}

/* 03 — Video ads */
function Ads(p) {
  const ads = [
    { src: "/ads/ad-1.mp4", poster: "/ads/ad-1.jpg", label: "Is your roof ready for the next season", text: "Extend your roof life by 15+ years for a fraction of replacement cost.", headline: "Is Your Roof Ready for Next Season?", cta: "Get Quote" },
    { src: "/ads/ad-2.mp4", poster: "/ads/ad-2.jpg", label: "If this was your building", text: "Restore your metal roof for 25% of replacement cost. 20-year warranty.", headline: "Free Roof Coating Inspection", cta: "Book Now" },
    { src: "/ads/ad-3.mp4", poster: "/ads/ad-3.jpg", label: "Before you replace it", text: "Save 30% on cooling costs. Stop leaks for good. No full replacement needed.", headline: "Coat It Before You Replace It", cta: "Learn More" },
  ];
  return (
    <Frame {...p} eyebrow="What the ads look like" title={<>Video ads from our <A>roof coating campaigns.</A></>} className="ads-slide">
      <div className="ads">{ads.map((a) => <AdVideo key={a.src} {...a} />)}</div>
      <p className="ads-note"><strong>Run on Facebook, Instagram and YouTube.</strong> Click an ad to play it with sound. These are example ads: the savings and warranty terms are illustrations, and your campaign is written for The Other Guys Construction, your coating, your counties and your warranty.</p>
    </Frame>
  );
}

/* 04 — How it works */
function HowItWorks(p) {
  const steps = [
    ["An owner sees the ad", "Video ads for roof restoration on Facebook, Instagram and YouTube, shown to owners in your counties."],
    ["They answer four questions", "Property type, roof age, timeline and budget, asked on the form before anything reaches you."],
    ["We check the area", "Each inquiry is checked against your service area before it is passed on."],
    ["It lands on your phone", "In the LeadConnector app, with an instant text back to the owner."],
  ];
  return (
    <Frame {...p} eyebrow="How it works" title={<>How an inquiry reaches <A>your phone.</A></>}>
      <ol className="grid-4 steps">
        {steps.map(([h, t], i) => (
          <li className="card" key={h}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{h}</h3>
            <p>{t}</p>
          </li>
        ))}
      </ol>
      <p className="note">We run ads for roof coating contractors only. You never have to open an ads dashboard.</p>
    </Frame>
  );
}

/* 05 — Your markets */
function Markets(p) {
  const list = [
    ["Quincy", "Start here", "36 mi. Plants, Blessing Hospital, warehouses, retail.", "t1"],
    ["Quad Cities", "Tier 1", "82 mi. Davenport, Bettendorf, Moline, Rock Island.", "t1"],
    ["Peoria & Pekin", "Tier 1", "80–85 mi. Peoria, East Peoria, Pekin.", "t1"],
    ["Burlington & Muscatine", "Tier 2", "27–70 mi. Manufacturing and the medical center.", "t2"],
    ["Galesburg, Macomb & Monmouth", "Tier 2", "25–55 mi. Rail yard, university, food processing.", "t2"],
    ["Keokuk & Fort Madison", "Tier 2", "13–18 mi. Industrial buildings and plants.", "t2"],
    ["Hannibal & Palmyra", "Tier 2", "50 mi. Food manufacturing, chemical plants.", "t2"],
    ["Jacksonville & Mount Sterling", "Tier 3", "35–67 mi. Dot Foods campus, industrial.", "t3"],
  ];
  return (
    <Frame {...p} eyebrow="Your markets" title={<>Where the commercial <A>roofs are.</A></>} className="markets">
      <div className="markets-wrap">
        <img src="/img/tri-state-map.svg" alt="Map of western Illinois, southeast Iowa and northeast Missouri around Carthage, with the seven target markets numbered" className="map" />
        <ol className="market-list">
          {list.map(([name, tier, fact, t], i) => (
            <li key={name}>
              <span className={`badge ${t}`}>{i + 1}</span>
              <div>
                <strong>{name}</strong> <em className={i === 0 ? "hot" : ""}>{tier}</em>
                <p>{fact}</p>
              </div>
            </li>
          ))}
          <li>
            <span className="badge pd" />
            <div><strong>Farm country in between</strong><p>Grain facilities, co-ops, machine sheds, churches, schools. Pitch metal roof restoration.</p></div>
          </li>
        </ol>
      </div>
      <p className="note small">Straight-line miles from Carthage. Your site says about 75 miles, but your town list runs to the Quad Cities and Peoria, so we would target the full 100-mile ring.</p>
    </Frame>
  );
}

/* 06 — First 30 days */
function First30(p) {
  const phases = [
    ["Days 0–2", "Setup", "Campaign, ads, landing page and LeadConnector are built in 48 hours."],
    ["Days 3–5", "First inquiries", "Most campaigns produce their first inquiries within 72 hours of launch."],
    ["Weeks 1–4", "Weekly call", "We read your notes in LeadConnector and change what is not working."],
    ["Day 30", "Review", "Inquiries, evaluations booked and proposals out. You decide whether to carry on."],
  ];
  return (
    <Frame {...p} eyebrow="What to expect" title={<>Your first <A>30 days.</A></>}>
      <div className="timeline">
        {phases.map(([when, h, t]) => (
          <div className="phase" key={when}>
            <span className="dot" />
            <span className="when">{when}</span>
            <h3>{h}</h3>
            <p>{t}</p>
          </div>
        ))}
      </div>
      <div className="callout">
        <strong className="big"><Count>20 to 50</Count></strong>
        <div><b>inquiries a month per market</b><p>Inquiries, never jobs. Markets vary, and we do not guarantee a count.</p></div>
      </div>
    </Frame>
  );
}

/* 07 — What one job covers */
function OneJob(p) {
  const rows = [
    ["8,000 sq ft", "$50,000", "$20,000", "6 months"],
    ["25,000 sq ft", "$150,000", "$60,000", "20 months"],
    ["75,000 sq ft", "$375,000", "$150,000", "50 months"],
  ];
  return (
    <Frame {...p} eyebrow="What one job covers" title={<>What one restoration <A>job covers.</A></>}>
      <table className="table">
        <thead><tr><th>Roof size</th><th>Job value</th><th>Gross profit at 40%</th><th>Covers</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i === 3 ? "gold" : ""}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <p className="body">One mid-sized warehouse or plant roof in Quincy or Burlington covers well over a year of the program.</p>
      <p className="note small">Illustrative: $5 to $6.25 per sq ft, a 40% gross margin, and months counted at about $3,000 a month in fees and ad spend. Put your own pricing in.</p>
    </Frame>
  );
}

/* 08 — What is included */
function Included(p) {
  const cols = [
    ["The leads", ["Campaign build and daily management", "Ad creative for Facebook, Instagram and YouTube", "A landing page for the offer", "A form that screens property type, roof age, timeline and budget", "Call and lead tracking"]],
    ["Turning leads into jobs", ["LeadConnector CRM on your phone", "An instant text back to every new lead", "Missed-call text back", "Automated follow-up sequences", "Sales training and call scripts"]],
  ];
  return (
    <Frame {...p} eyebrow="What is included" title={<>What <A>$1,500 a month</A> covers.</>}>
      <div className="grid-2">
        {cols.map(([h, items]) => (
          <div className="card" key={h}>
            <h3 className="col-h">{h}</h3>
            <ul className="ticks">{items.map((t) => <li key={t}><Arrow />{t}</li>)}</ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* 09 — Working together */
function Together(p) {
  const cols = [
    ["From us", ["A weekly pipeline call", "We read your LeadConnector notes before each call", "We change what is not working"]],
    ["From The Other Guys Construction", ["Call every new lead within five minutes", "Follow up at least three times", "Update each lead's stage in LeadConnector", "Leave a note on every lead"]],
  ];
  return (
    <Frame {...p} eyebrow="Working together" title={<>How we work <A>together.</A></>}>
      <div className="grid-2">
        {cols.map(([h, items], i) => (
          <div className={`card ${i === 1 ? "card-gold" : ""}`} key={h}>
            <h3 className="col-h">{h}</h3>
            <ul className="ticks">{items.map((t) => <li key={t}><Arrow />{t}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="note">Your notes on each lead are how we tune the targeting. Marketing can only fix what it can see.</p>
    </Frame>
  );
}

/* 10 — Side by side */
function SideBySide(p) {
  const rows = [
    ["Trades they work in", "All of them", "Roof coating only"],
    ["Campaigns optimized for", "Clicks and form fills", "Commercial inquiries in your area"],
    ["What the campaigns start from", "Your account alone", "Campaigns already tested across our markets"],
    ["Time before it performs", "3 to 6 months", "First inquiries usually within 72 hours"],
    ["Commitment", "Usually 6 to 12 months", "Month to month"],
    ["Monthly cost", "$2,000 to $5,000 plus ad spend", "$1,500, plus about $50 a day in ad spend"],
  ];
  return (
    <Frame {...p} eyebrow="Side by side" title={<>Us against a <A>generalist agency.</A></>}>
      <table className="table compare">
        <thead><tr><th /><th>A generalist agency</th><th className="us">RoofCoat Leads</th></tr></thead>
        <tbody>
          {rows.map(([k, them, us]) => (
            <tr key={k}><th scope="row">{k}</th><td className="dim">{them}</td><td className="us">{us}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="note">Shared lead platforms sell one inquiry to up to four contractors. Ours go to you alone and are never resold.</p>
    </Frame>
  );
}

/* 11 — Complimentary */
function Complimentary(p) {
  const items = [
    ["Social media management", "We post for you on Facebook and Instagram, so an owner who looks you up after seeing an ad finds an active company."],
    ["SEO", "Work on your website and Google Business Profile, so you come up when owners search for roof coating in your counties."],
    ["AEO & GEO", "Answer and generative engine optimization, so ChatGPT, Google's AI answers and Perplexity can name you when owners ask."],
    ["Graphic design", "Graphics for your social posts and sales material, made by our creative team."],
  ];
  return (
    <Frame {...p} eyebrow="At no extra cost" title={<>Complimentary services, <A>included.</A></>}>
      <div className="grid-4 steps">
        {items.map(([h, t], i) => (
          <div className="card" key={h}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{h}</h3>
            <p>{t}</p>
          </div>
        ))}
      </div>
      <p className="note">All four come with the $1,500 a month. There is no extra fee.</p>
    </Frame>
  );
}

/* 12 — Pricing */
function Pricing(p) {
  return (
    <Frame {...p} eyebrow="Pricing" title={<>Pricing for <A>The Other Guys Construction.</A></>}>
      <div className="pricing">
        <div className="card price-main">
          <strong className="huge"><Count>$1,500</Count></strong>
          <span>a month to us</span>
          <p className="tag">Month to month · Cancel any time</p>
        </div>
        <div className="price-side">
          <div className="card"><strong>~$50 a day</strong><p>Ad spend, on your card, paid directly to Meta and YouTube.</p></div>
          <div className="card"><strong>~$3,000 a month</strong><p>All-in for one market.</p></div>
          <div className="card"><strong>+ ~$50 a day</strong><p>For each market you add. The fee stays at $1,500.</p></div>
        </div>
      </div>
      <p className="note">Setup takes 48 hours. First inquiries usually arrive within 72 hours of launch.</p>
    </Frame>
  );
}

/* 13 — References */
function References(p) {
  const refs = [
    ["Richard", "GC Construction", "845 699 0242"],
    ["David", "Northstar Coatings", "407 416 4609"],
    ["Bernie", "BLinzy Roofing", "701 720 0826"],
    ["Ron", "Buildco Contracting", "248 875 3263"],
  ];
  return (
    <Frame {...p} eyebrow="References" title={<>Contractors <A>you can call.</A></>}>
      <p className="body">Each of these contractors is on the system. Call any of them and say Marc gave you the number.</p>
      <div className="grid-4 refs">
        {refs.map(([name, co, tel], i) => (
          <div className="card" key={name}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{name}</h3>
            <p>{co}</p>
            <a href={`tel:+1${tel.replace(/\D/g, "")}`} className="tel">{tel}</a>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* 14 — Next steps */
function NextSteps({ n, total }) {
  const steps = [
    "Confirm the 100-mile radius. We would weight the ads to Quincy, the Quad Cities and Peoria.",
    "Confirm the counties your crews will take work in from day one.",
    "Tell us who will take new inquiries during the day.",
    "Book a 30-minute onboarding call. The campaign is live within 48 hours.",
  ];
  return (
    <section className="slide closing" style={{ backgroundImage: "url(/img/closing.jpg)" }}>
      <Glow v={2} />
      <header className="top">
        <p className="eyebrow">Next steps</p>
        <Logo size={30} className="brand" />
      </header>
      <h2 className="title">Four steps to your <A>first inquiries.</A></h2>
      <div className="closing-grid">
        <ol className="next">
          {steps.map((t, i) => (
            <li key={i}><span className="num">{String(i + 1).padStart(2, "0")}</span>{t}</li>
          ))}
        </ol>
        <div className="contact card">
          <strong>Marc Friedman</strong>
          <span className="role">Head of Sales, RoofCoat Leads</span>
          <a href="tel:+16172793357">617 279 3357</a>
          <a href="mailto:marcfriedmancm@roofcoatleads.com">marcfriedmancm@roofcoatleads.com</a>
          <a href="https://roofcoatleads.com" target="_blank" rel="noreferrer">roofcoatleads.com</a>
          <p className="tag">Month to month · Cancel any time</p>
        </div>
      </div>
      <footer className="foot">
        <span className="page">{String(n).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </footer>
    </section>
  );
}

const slides = [Cover, Asked, Ads, HowItWorks, Markets, First30, OneJob, Included, Together, SideBySide, Complimentary, Pricing, References, NextSteps];
export default slides;
