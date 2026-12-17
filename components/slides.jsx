// The 14 slides of "RoofCoat Leads for The Other Guys Construction", one component each.
// Edit copy here. To embed something, import Embed and drop it into any slide.
// import Embed from "./Embed";
import AdVideo from "./AdVideo";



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
      <Logo size={64} className="cover-logo" />
      <div className="cover-body">
        <h1>Commercial roof restoration inquiries for The Other Guys Construction.</h1>
        <p className="lead">Pricing and what to expect in western Illinois, southeast Iowa and northeast Missouri. Prepared for Shane.</p>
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
    ["01", "$1,500", "Our monthly fee. Covers your ads, landing page, LeadConnector app and a weekly call."],
    ["02", "~$50", "A day in ad spend, charged to your card by Meta and YouTube."],
    ["03", "20–50", "Inquiries a month in each market."],
  ];
  return (
    <Frame {...p} eyebrow="Pricing" title="About $3,000 a month, all in, for one market.">
      <div className="grid-3 stats">
        {cards.map(([num, big, text], i) => (
          <div className={`card ${i === 0 ? "card-wide" : ""}`} key={num}>
            <span className="ghost">{num}</span>
            <strong className="big">{big}</strong>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className="total">
        <span className="total-label">Total</span>
        <strong>~$3,000 a month</strong>
        <span className="total-math">Our $1,500 fee plus about $1,500 in ad spend. One market.</span>
      </div>
      <div className="pills">
        <span>Month to month. Cancel any time.</span>
        <span>Live in 48 hours</span>
        <span>First inquiries usually within 72 hours</span>
      </div>
      <p className="note">An inquiry is a property owner asking for a roof evaluation, not a signed job. Numbers vary by market, and we can’t guarantee a count.</p>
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
    <Frame {...p} eyebrow="The ads" title="What property owners will see." className="ads-slide">
      <div className="ads">{ads.map((a) => <AdVideo key={a.src} {...a} />)}</div>
      <p className="ads-note"><strong>Runs on Facebook, Instagram and YouTube.</strong> Click an ad to play it with sound. These are samples, so the savings and warranty figures are placeholders. Your ads will use your company name, coating, counties and warranty.</p>
    </Frame>
  );
}

/* 04 — How it works */
function HowItWorks(p) {
  const steps = [
    ["An owner sees your ad", "Video ads run on Facebook, Instagram and YouTube for property owners in your counties."],
    ["The owner answers four questions", "Property type, roof age, timeline and budget, before anything reaches you."],
    ["We check the location", "Inquiries from outside your service area never reach you."],
    ["It lands on your phone", "In the LeadConnector app. The owner gets an instant text back."],
  ];
  return (
    <Frame {...p} eyebrow="How it works" title="From ad to your phone in four steps.">
      <ol className="grid-4 steps">
        {steps.map(([h, t], i) => (
          <li className="card" key={h}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{h}</h3>
            <p>{t}</p>
          </li>
        ))}
      </ol>
      <p className="note">We only run ads for roof coating contractors. You never need to open an ad account.</p>
    </Frame>
  );
}

/* 05 — Your markets */
function Markets(p) {
  const list = [
    ["Quincy", "Start here", "36 mi. Plants, Blessing Hospital, warehouses and retail.", "t1"],
    ["Quad Cities", "Top market", "82 mi. Davenport, Bettendorf, Moline, Rock Island.", "t1"],
    ["Peoria & Pekin", "Top market", "80–85 mi. Peoria, East Peoria, Pekin.", "t1"],
    ["Burlington & Muscatine", "Second wave", "27–70 mi. Manufacturing and a regional medical center.", "t2"],
    ["Galesburg, Macomb & Monmouth", "Second wave", "25–55 mi. A rail yard, a university and food processing.", "t2"],
    ["Keokuk & Fort Madison", "Second wave", "13–18 mi. Industrial buildings and plants.", "t2"],
    ["Hannibal & Palmyra", "Second wave", "50 mi. Food manufacturing and chemical plants.", "t2"],
    ["Jacksonville & Mount Sterling", "Third wave", "35–67 mi. The Dot Foods campus and industrial buildings.", "t3"],
  ];
  return (
    <Frame {...p} eyebrow="Your markets" title="Eight markets within 100 miles of Carthage." className="markets">
      <div className="markets-wrap">
        <img src="/img/tri-state-map.svg" alt="Map of western Illinois, southeast Iowa and northeast Missouri around Carthage, with the eight target markets numbered" className="map" />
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
            <div><strong>Farm country in between</strong><p>Grain facilities, co-ops, machine sheds, churches and schools. Lead with metal roof restoration here.</p></div>
          </li>
        </ol>
      </div>
      <p className="note small">Miles are straight-line from Carthage. Your website says about 75 miles, but your town list reaches the Quad Cities and Peoria, so we’d target the full 100-mile ring.</p>
    </Frame>
  );
}

/* 06 — First 30 days */
function First30(p) {
  const phases = [
    ["Days 0–2", "Setup", "We build your campaign, ads, landing page and LeadConnector app in 48 hours."],
    ["Days 3–5", "First inquiries", "Most campaigns get their first inquiries within 72 hours of launch."],
    ["Weeks 1–4", "Weekly call", "We read your LeadConnector notes and fix what isn’t working."],
    ["Day 30", "Review", "We go through inquiries, evaluations booked and proposals sent. You decide whether to continue."],
  ];
  return (
    <Frame {...p} eyebrow="First 30 days" title="What happens in your first month.">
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
        <strong className="big">20 to 50</strong>
        <div><b>inquiries a month in each market</b><p>Inquiries, not signed jobs. Numbers vary by market, and we can’t guarantee a count.</p></div>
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
    <Frame {...p} eyebrow="Return" title="One mid-sized roof pays for 20 months.">
      <table className="table">
        <thead><tr><th>Roof size</th><th>Job value</th><th>Gross profit at 40%</th><th>Pays for</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i === 3 ? "gold" : ""}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <p className="body">A single warehouse or plant roof in Quincy or Burlington pays for more than a year of the campaign.</p>
      <p className="note small">Example figures: $5 to $6.25 per sq ft, a 40% gross margin, and about $3,000 a month in fees and ad spend. Swap in your own pricing.</p>
    </Frame>
  );
}

/* 08 — What is included */
function Included(p) {
  const cols = [
    ["Getting inquiries", ["Campaign setup and daily management", "Video ads for Facebook, Instagram and YouTube", "A landing page for your offer", "A form that screens property type, roof age, timeline and budget", "Call and inquiry tracking"]],
    ["Turning inquiries into jobs", ["The LeadConnector app on your phone", "An instant text back to every new inquiry", "A text back to every missed call", "Automatic follow-up messages", "Sales training and call scripts"]],
  ];
  return (
    <Frame {...p} eyebrow="What’s included" title="What our $1,500 fee covers.">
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
    ["What we do", ["Run a weekly pipeline call", "Read your LeadConnector notes before each call", "Fix what isn’t working"]],
    ["What your team does", ["Call every new inquiry within five minutes", "Follow up at least three times", "Update each inquiry’s stage in LeadConnector", "Add a note to every inquiry"]],
  ];
  return (
    <Frame {...p} eyebrow="Working together" title="What we each do.">
      <div className="grid-2">
        {cols.map(([h, items], i) => (
          <div className={`card ${i === 1 ? "card-gold" : ""}`} key={h}>
            <h3 className="col-h">{h}</h3>
            <ul className="ticks">{items.map((t) => <li key={t}><Arrow />{t}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="note">Your notes show us which ads bring real jobs. We can only fix what we can see.</p>
    </Frame>
  );
}

/* 10 — Side by side */
function SideBySide(p) {
  const rows = [
    ["Trades they work in", "All of them", "Roof coating only"],
    ["Built to get", "Clicks and form fills", "Commercial inquiries in your area"],
    ["Starting point", "A new account from scratch", "Campaigns already tested in other markets"],
    ["Time to first results", "3 to 6 months", "First inquiries usually within 72 hours"],
    ["Commitment", "Usually 6 to 12 months", "Month to month"],
    ["Monthly cost", "$2,000 to $5,000 plus ad spend", "$1,500 plus about $50 a day in ad spend"],
  ];
  return (
    <Frame {...p} eyebrow="Comparison" title="RoofCoat Leads vs. a general marketing agency.">
      <table className="table compare">
        <thead><tr><th /><th>General agency</th><th className="us">RoofCoat Leads</th></tr></thead>
        <tbody>
          {rows.map(([k, them, us]) => (
            <tr key={k}><th scope="row">{k}</th><td className="dim">{them}</td><td className="us">{us}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="note">Shared lead sites sell each inquiry to as many as four contractors. Yours go only to you and are never resold.</p>
    </Frame>
  );
}

/* 11 — Complimentary */
function Complimentary(p) {
  const items = [
    ["Social media posting", "We post on your Facebook and Instagram, so owners who look you up after an ad find an active company."],
    ["Search engine optimization", "We improve your website and Google Business Profile, so you show up when owners search for roof coating nearby."],
    ["AI search visibility", "We make it easier for ChatGPT, Google’s AI answers and Perplexity to recommend you when owners ask."],
    ["Graphic design", "Our designers make graphics for your social posts and sales materials."],
  ];
  return (
    <Frame {...p} eyebrow="Included" title="Four more services at no extra cost.">
      <div className="grid-4 steps">
        {items.map(([h, t], i) => (
          <div className="card" key={h}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{h}</h3>
            <p>{t}</p>
          </div>
        ))}
      </div>
      <p className="note">All four are part of the $1,500 fee.</p>
    </Frame>
  );
}

/* 12 — Pricing */
function Pricing(p) {
  return (
    <Frame {...p} eyebrow="Pricing" title="$1,500 a month. Cancel any time.">
      <div className="pricing">
        <div className="card price-main">
          <strong className="huge">$1,500</strong>
          <span>our monthly fee</span>
          <p className="tag">Month to month · Cancel any time</p>
        </div>
        <div className="price-side">
          <div className="card"><strong>~$50 a day</strong><p>Ad spend, charged to your card by Meta and YouTube.</p></div>
          <div className="card"><strong>~$3,000 a month</strong><p>All in, for one market.</p></div>
          <div className="card"><strong>+ ~$50 a day</strong><p>For each extra market. Our fee stays $1,500.</p></div>
        </div>
      </div>
      <p className="note">Live in 48 hours. First inquiries usually arrive within 72 hours of launch.</p>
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
    <Frame {...p} eyebrow="References" title="Call contractors who use us today.">
      <p className="body">All four run campaigns with us now. Call any of them and say Marc sent you.</p>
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
    "Confirm the 100-mile radius. We’d put most ad spend on Quincy, the Quad Cities and Peoria.",
    "List the counties your crews will work in from day one.",
    "Name who answers new inquiries during the day.",
    "Book a 30-minute onboarding call. Your campaign goes live within 48 hours.",
  ];
  return (
    <section className="slide closing" style={{ backgroundImage: "url(/img/closing.jpg)" }}>
      <header className="top">
        <p className="eyebrow">Next steps</p>
        <Logo size={30} className="brand" />
      </header>
      <h2 className="title">Four steps to your first inquiries.</h2>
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
