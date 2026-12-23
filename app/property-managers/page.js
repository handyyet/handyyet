import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CtaBand from "../components/CtaBand";

export const metadata = {
  title: "Handyman for Property Managers in Orange County",
  alternates: { canonical: "/property-managers" },
  description:
    "Work orders for property managers, HOAs and commercial spaces in Orange County, Long Beach and the South Bay. Before, materials and after photos, store receipts for every part, itemized invoices. Insured, $90/hr.",
};

const PRIMARY =
  "bg-[#b4662f] text-white border-2 border-[#b4662f] hover:bg-[#9a5524] hover:border-[#9a5524] hover:shadow-[0_10px_24px_-8px_rgba(200,118,58,0.6)] transition";
const OUTLINE = "bg-white border-2 border-[#c8763a] text-zinc-950 hover:shadow-lg transition";
const WO_MAIL = "mailto:hello@handyyet.com?subject=Work%20order%20-%20%5Bproperty%20address%5D";

const trust = ["Active vendor on AppFolio & VIVE", "Insured · COI on request", "W-9 on request", "City of Huntington Beach business license", "OSHA 10 certified", "220+ five-star reviews"];

const scope = [
  { t: "Make-ready & turnovers", d: "Punch lists between tenants: hardware, fixtures, caulk, small patches, blinds, bulbs, filters." },
  { t: "Smoke & CO alarms", d: "Replace expired units, add CO alarms where required, test each one and write the install date on it." },
  { t: "Plumbing fixtures", d: "Faucets, toilets, fill valves, drains and P-traps, hose bibs, disposals, supply lines." },
  { t: "Light electrical", d: "Light fixtures, ceiling fans, switches and outlets swapped like-for-like, GFCI replacement." },
  { t: "Doors, locks & hardware", d: "Sticking doors, thresholds and sweeps, closers, deadbolts, gate and garage remotes." },
  { t: "Walls & finishes", d: "Small drywall patches, touch-up paint, baseboards, window sill and trim repair." },
  { t: "Appliances", d: "Ice makers, washer drains, fridge water valves, dishwasher and disposal swaps." },
  { t: "Retail & offices", d: "Store and office work orders: fixtures, mirrors, shades, mounting, hand sinks, doors." },
];

const steps = [
  { n: "1", t: "Send the work order", d: "Email, text, or assign it in your portal. We already take work orders through AppFolio and VIVE, plus ServiceChannel." },
  { n: "2", t: "We confirm scope & time", d: "We reply with a time window and coordinate access with the tenant or on-site contact." },
  { n: "3", t: "Work done, fully documented", d: "Before photos, photos of every part we install, after photos and a test where it applies." },
  { n: "4", t: "Report + invoice", d: "Photo report, store receipts and an itemized invoice the same day the work is finished." },
];

const proof = [
  { t: "Before", d: "The problem, photographed before we touch anything.", img: "/jobs/alarm-old.jpg" },
  { t: "Materials", d: "The product box and model of every part we install.", img: "/jobs/parts-alarms-box.jpg" },
  { t: "Receipt", d: "The store receipt for every part, attached to the invoice.", receipt: true },
  { t: "After", d: "Finished work, tested, with the install date marked.", img: "/jobs/alarm-dated.jpg" },
];

const report = [
  { tag: "Before", img: "/jobs/alarm-old.jpg", cap: "Expired hardwired smoke alarm" },
  { tag: "Materials", img: "/jobs/parts-alarms-box.jpg", cap: "First Alert wired smoke alarms" },
  { tag: "Materials", img: "/jobs/parts-alarms.jpg", cap: "First Alert 2-in-1 smoke & CO, wired" },
  { tag: "Installed", img: "/jobs/alarm-new.jpg", cap: "New unit powered, green light on" },
  { tag: "Dated", img: "/jobs/alarm-dated.jpg", cap: "Install date written on every unit" },
];

const pairs = [
  { t: "Track light rewired · luxury retail store", b: "/jobs/store-before.jpg", a: "/jobs/store-after.jpg" },
  { t: "Hidden cord · store window", b: "/jobs/store-close-before.jpg", a: "/jobs/store-close-after.jpg" },
  { t: "Sensor faucet · office restroom", b: "/jobs/sensor-before.jpg", a: "/jobs/sensor-after.jpg" },
  { t: "Roller shade · medical office", b: "/jobs/shade-before.jpg", a: "/jobs/shade-after.jpg" },
  { t: "Reception pendant · med spa", b: "/jobs/reception-before.jpg", a: "/jobs/reception-after.jpg" },
  { t: "CO alarm added · townhouse", b: "/jobs/stairs-before.jpg", a: "/jobs/stairs-after.jpg" },
  { t: "Hand sink to vanity · office", b: "/jobs/sinkA-before.jpg", a: "/jobs/sinkA-after.jpg" },
  { t: "Garage remote programmed", b: "/jobs/garage-opener.jpg", a: "/jobs/garage-remote.jpg", l: ["Opener", "New remote"] },
  { t: "Toilet replacement · rental", b: "/jobs/toilet-before.jpg", a: "/jobs/toilet-after.jpg" },
  { t: "Door sweep · entry doors", b: "/jobs/door-before.jpg", a: "/jobs/door-after.jpg" },
];

const lines = [
  { d: "Labor: replace 7 hardwired alarms, test and date each unit", q: "3.0 hr", r: "$90.00", a: "$270.00" },
  { d: "First Alert 2-in-1 smoke & CO alarm, wired (2-pack) · receipt attached", q: "2", r: "$84.97", a: "$169.94" },
  { d: "First Alert smoke alarm, wired · receipt attached", q: "3", r: "$29.98", a: "$89.94" },
];

const faq = [
  { q: "Do you send a certificate of insurance and a W-9?", a: "Yes. Ask and we send both, with your company listed as certificate holder." },
  { q: "How do you bill materials?", a: "Every part is a separate line on the invoice with the original store receipt attached, plus photos of the boxes so you can match model numbers." },
  { q: "What does it cost?", a: "$90/hr with a 1-hour minimum, plus materials per receipt. For larger punch lists we send a written estimate first." },
  { q: "Can you work through our portal?", a: "Yes. We already work as a vendor through AppFolio and VIVE, and take ServiceChannel work orders too. Plain email or text works as well." },
  { q: "Are you a licensed contractor?", a: "No. We take handyman-scope work. If a job needs a licensed contractor or a permit, we tell you up front instead of starting it." },
  { q: "Where do you work?", a: "All of Orange County, plus Long Beach and the South Bay (Torrance, Redondo, Manhattan Beach)." },
];

function Tag({ children }) {
  return <span className="absolute top-3 left-3 bg-white/95 text-zinc-950 text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full shadow">{children}</span>;
}

export default function PropertyManagersPage() {
  return (
    <main className="min-h-screen bg-[#fdfaf5] text-zinc-950">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 pt-36 pb-16 grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center">
        <div>
          <p className="text-[#9a5524] font-black uppercase tracking-widest">For property managers</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.92] mt-4">
            Work orders done.<br /><span className="text-[#b4662f]">Proof included.</span>
          </h1>
          <p className="mt-6 text-xl text-zinc-600 max-w-xl leading-relaxed">
            One reliable handyman for your units, HOAs and commercial spaces. Every job comes back with before, materials and after photos, a receipt for every part and an itemized invoice.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={WO_MAIL} className={`${PRIMARY} px-8 py-4 rounded-full font-black text-lg text-center`}>Send a work order</a>
            <a href="tel:+19498283959" className={`${OUTLINE} px-8 py-4 rounded-full font-black text-lg text-center`}>(949) 828-3959</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {trust.map((t) => (
              <span key={t} className="px-4 py-2 rounded-full bg-white border border-[#e2cdb6] font-bold text-sm">{t}</span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative rounded-[28px] overflow-hidden border border-[#ead9c6]"><Tag>Before</Tag><img src="/jobs/smoke2-before.jpg" alt="Old smoke alarm before replacement" className="w-full aspect-[3/4] object-cover" /></div>
          <div className="relative rounded-[28px] overflow-hidden border border-[#ead9c6] mt-10"><Tag>After</Tag><img src="/jobs/smoke2-after.jpg" alt="New dated smoke alarm installed in the same spot" className="w-full aspect-[3/4] object-cover" /></div>
        </div>
      </section>

      {/* What we handle */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <p className="text-[#9a5524] font-black uppercase tracking-widest">What we handle</p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-3">The work orders that pile up.</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {scope.map((s) => (
            <div key={s.t} className="bg-white rounded-[24px] p-6 border border-[#ead9c6]">
              <h3 className="text-xl font-black">{s.t}</h3>
              <p className="mt-2 text-zinc-600 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fully equipped — retail & commercial */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="relative rounded-[36px] bg-gradient-to-br from-[#efe3d4] to-[#f8efe4] overflow-hidden grid md:grid-cols-[1.2fr_1fr] items-center">
          <div className="p-8 md:p-14 relative z-10">
            <p className="text-[#9a5524] font-black uppercase tracking-widest">Retail, offices &amp; commercial</p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-3 leading-[0.95]">We show up with the whole shop.</h2>
            <p className="mt-5 text-lg text-zinc-700 max-w-xl leading-relaxed">Store managers don&apos;t have time for a second trip. We roll in with a full cordless kit, saws, drills, a wet/dry vac for cleanup and backups of the hardware the job needs, so the work order is closed in one visit.</p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 font-bold text-zinc-800">
              {["Full Milwaukee cordless kit", "Miter saw & cutting tools on site", "Wet/dry vac, we leave it clean", "Spare fasteners, anchors & hardware", "Gate & garage remotes programmed", "Photo report for district managers"].map((t) => (
                <li key={t} className="flex gap-2"><span className="text-[#b4662f]">✓</span>{t}</li>
              ))}
            </ul>
            <figure className="mt-8 rounded-[24px] overflow-hidden bg-white border border-[#ead9c6] shadow-sm">
              <img src="/images/work-store-track-light.jpg" alt="Luxury retail storefront track light before and after" loading="lazy" className="w-full" />
              <figcaption className="px-5 py-3 text-sm font-bold text-zinc-700">Recent store job: window spotlight rewired, dangling cable hidden.</figcaption>
            </figure>
            <a href={WO_MAIL} className={`${PRIMARY} mt-8 inline-block px-8 py-4 rounded-full font-black text-lg`}>Send a store work order</a>
          </div>
          <div className="relative h-full min-h-[360px] flex items-end justify-center pt-8">
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[70%] h-10 rounded-[100%] bg-black/15 blur-xl" />
            <img src="/jobs/tools-stack.webp" alt="HandyYet Milwaukee Packout tool stack and miter saw" loading="lazy" className="relative w-[62%] md:w-[72%] max-w-[380px] drop-shadow-[0_25px_35px_rgba(0,0,0,0.25)]" />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <p className="text-[#9a5524] font-black uppercase tracking-widest">How it works</p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-3">From work order to invoice.</h2>
        <div className="mt-10 grid md:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div key={s.n} className="bg-[#efe3d4]/70 rounded-[24px] p-6">
              <span className="w-10 h-10 rounded-full bg-[#b4662f] text-white font-black flex items-center justify-center">{s.n}</span>
              <h3 className="mt-4 text-xl font-black">{s.t}</h3>
              <p className="mt-2 text-zinc-700 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Documentation standard */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <p className="text-[#9a5524] font-black uppercase tracking-widest">Our documentation standard</p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-3">Nothing you have to take on trust.</h2>
        <p className="mt-4 text-lg text-zinc-600 max-w-3xl">We photograph more than before and after. You also see the box of every part we install and get the store receipt for it, so owners and auditors can match each charge to a product.</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {proof.map((p) => (
            <div key={p.t} className="bg-white rounded-[24px] overflow-hidden border border-[#ead9c6]">
              {p.receipt ? (
                <div className="aspect-[4/5] bg-[#f6efe6] flex items-center justify-center p-6">
                  <div className="w-full max-w-[200px] bg-white shadow-md rounded-sm p-4 font-mono text-[11px] leading-5 text-zinc-700 rotate-[-2deg]">
                    <p className="text-center font-bold">HOME IMPROVEMENT STORE</p>
                    <p className="text-center text-zinc-400">SAMPLE RECEIPT</p>
                    <div className="border-t border-dashed border-zinc-300 my-2" />
                    <p className="flex justify-between"><span>SMOKE/CO 2PK x2</span><span>169.94</span></p>
                    <p className="flex justify-between"><span>SMOKE ALARM x3</span><span>89.94</span></p>
                    <div className="border-t border-dashed border-zinc-300 my-2" />
                    <p className="flex justify-between font-bold"><span>SUBTOTAL</span><span>259.88</span></p>
                  </div>
                </div>
              ) : (
                <img src={p.img} alt={p.t} loading="lazy" className="w-full aspect-[4/5] object-cover" />
              )}
              <div className="p-5">
                <h3 className="text-xl font-black">{p.t}</h3>
                <p className="mt-1 text-zinc-600">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sample photo report */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <p className="text-[#9a5524] font-black uppercase tracking-widest">Sample photo report</p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-3">What lands in your inbox.</h2>
        <div className="mt-10 bg-white rounded-[32px] border border-[#ead9c6] p-6 md:p-10 shadow-sm">
          <div className="flex flex-wrap justify-between gap-4 border-b border-[#ead9c6] pb-6">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-zinc-400">Photo report · Sample</p>
              <h3 className="text-2xl md:text-3xl font-black mt-1">Smoke &amp; CO alarm replacement</h3>
              <p className="text-zinc-600 mt-1">Rental home · Orange County · one job, start to finish</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
              <dt className="text-zinc-400 font-bold">Work order</dt><dd className="font-black">WO-SAMPLE</dd>
              <dt className="text-zinc-400 font-bold">Time on site</dt><dd className="font-black">3.0 hr</dd>
              <dt className="text-zinc-400 font-bold">Status</dt><dd className="font-black text-emerald-700">Completed · tested</dd>
              <dt className="text-zinc-400 font-bold">Receipts</dt><dd className="font-black">Attached</dd>
            </dl>
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            {report.map((r) => (
              <figure key={r.img}>
                <div className="relative rounded-2xl overflow-hidden"><Tag>{r.tag}</Tag><img src={r.img} alt={r.cap} loading="lazy" className="w-full aspect-[4/5] object-cover" /></div>
                <figcaption className="mt-2 text-sm font-bold text-zinc-600">{r.cap}</figcaption>
              </figure>
            ))}
            <div className="rounded-2xl bg-[#f6efe6] p-5 text-zinc-700 flex flex-col justify-center md:aspect-[4/5]">
              <p className="text-xs font-black uppercase tracking-widest text-[#9a5524]">Notes for the manager</p>
              <p className="mt-3 leading-relaxed">Replaced 7 expired hardwired alarms: 4 First Alert 2-in-1 smoke &amp; CO and 3 smoke alarms, on the existing wiring. Every unit tested and dated.</p>
              <p className="mt-3 font-black text-zinc-950">Next replacement due 12/2036.</p>
              <p className="mt-3 text-sm">Receipts and invoice attached.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sample invoice */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <p className="text-[#9a5524] font-black uppercase tracking-widest">Sample invoice</p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-3">Itemized. Easy to approve.</h2>
        <div className="mt-10 relative bg-white rounded-[32px] border border-[#ead9c6] p-6 md:p-10 shadow-sm overflow-hidden">
          <span className="pointer-events-none select-none absolute right-6 top-6 text-5xl md:text-7xl font-black text-[#c8763a]/15 rotate-[-8deg]">SAMPLE</span>
          <div className="flex flex-wrap justify-between gap-6">
            <div>
              <p className="text-2xl font-black">Handy<span className="text-[#b4662f]">Yet</span> LLC</p>
              <p className="text-sm text-zinc-500 mt-1">Huntington Beach, CA · (949) 828-3959 · hello@handyyet.com</p>
            </div>
            <div className="text-sm text-right">
              <p className="font-black text-lg">Invoice #SAMPLE</p>
              <p className="text-zinc-500">Work order: WO-SAMPLE</p>
            </div>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
            <div className="bg-[#f6efe6] rounded-2xl p-4"><p className="text-zinc-400 font-bold uppercase text-xs tracking-wider">Bill to</p><p className="font-black mt-1">Your property management company</p></div>
            <div className="bg-[#f6efe6] rounded-2xl p-4"><p className="text-zinc-400 font-bold uppercase text-xs tracking-wider">Property</p><p className="font-black mt-1">Unit address from the work order</p></div>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr className="text-left text-zinc-400 uppercase text-xs tracking-wider border-b border-[#ead9c6]">
                  <th className="py-3 font-black">Description</th><th className="py-3 font-black">Qty</th><th className="py-3 font-black">Rate</th><th className="py-3 font-black text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((l) => (
                  <tr key={l.d} className="border-b border-[#f1e6d8]">
                    <td className="py-3 pr-4 font-semibold">{l.d}</td><td className="py-3">{l.q}</td><td className="py-3">{l.r}</td><td className="py-3 text-right font-black">{l.a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 ml-auto max-w-xs text-sm space-y-1">
            <p className="flex justify-between"><span className="text-zinc-500">Labor</span><span className="font-bold">$270.00</span></p>
            <p className="flex justify-between"><span className="text-zinc-500">Materials</span><span className="font-bold">$259.88</span></p>
            <p className="flex justify-between"><span className="text-zinc-500">Sales tax on materials (7.75%)</span><span className="font-bold">$20.14</span></p>
            <p className="flex justify-between text-lg border-t border-[#ead9c6] pt-2"><span className="font-black">Total</span><span className="font-black">$550.02</span></p>
          </div>
          <p className="mt-6 text-xs text-zinc-400">Example amounts for illustration only. Real invoices list the exact parts used, with every store receipt and the photo report attached.</p>
        </div>
      </section>

      {/* Before / after */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <p className="text-[#9a5524] font-black uppercase tracking-widest">Recent work orders</p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-3">Before. After.</h2>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {pairs.map((p) => (
            <div key={p.t} className="bg-white rounded-[28px] border border-[#ead9c6] p-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="relative rounded-2xl overflow-hidden"><Tag>{p.l?.[0] || "Before"}</Tag><img src={p.b} alt={`${p.t} before`} loading="lazy" className="w-full aspect-[3/4] object-cover" /></div>
                <div className="relative rounded-2xl overflow-hidden"><Tag>{p.l?.[1] || "After"}</Tag><img src={p.a} alt={`${p.t} after`} loading="lazy" className="w-full aspect-[3/4] object-cover" /></div>
              </div>
              <h3 className="mt-4 text-xl font-black px-1">{p.t}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing + FAQ */}
      <section className="max-w-7xl mx-auto px-5 py-16 grid lg:grid-cols-[1fr_1.4fr] gap-8">
        <div className="bg-[#efe3d4]/70 rounded-[28px] p-8 h-fit">
          <p className="text-[#9a5524] font-black uppercase tracking-widest text-sm">Pricing</p>
          <p className="mt-3 text-6xl font-black">$90<span className="text-2xl text-zinc-500">/hr</span></p>
          <ul className="mt-5 space-y-2 text-zinc-700 font-semibold">
            <li>1-hour minimum</li>
            <li>Materials per store receipt</li>
            <li>Written estimate for larger punch lists</li>
            <li>Invoices to your LLC or your portal</li>
          </ul>
          <a href={WO_MAIL} className={`${PRIMARY} mt-7 block px-7 py-4 rounded-full font-black text-center`}>Send a work order</a>
        </div>
        <div className="space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="bg-white rounded-[20px] border border-[#ead9c6] p-5 group">
              <summary className="font-black text-lg cursor-pointer list-none flex justify-between gap-4">{f.q}<span className="text-[#b4662f] group-open:rotate-45 transition">+</span></summary>
              <p className="mt-3 text-zinc-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand title="Send your next work order." sub="Photos, receipts and an itemized invoice with every job · $90/hr · Insured · Orange County, Long Beach & South Bay" quoteHref={WO_MAIL} />
      <Footer />
    </main>
  );
}
