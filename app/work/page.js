import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CtaBand from "../components/CtaBand";
import LightingGallery from "../components/LightingGallery";

export const metadata = {
  title: "Our Work: Before & After Photos",
  alternates: { canonical: "/work" },
  description: "Recent handyman work completed by HandyYet in Orange County: recessed lighting, LED mirrors, sink and flooring, fountain resurfacing, landscape lighting, ceiling fans, smart locks, TV mounting, plumbing, appliance and drywall repairs.",
};

const projects = [
  { img: "/images/work-store-track-light.jpg", title: "Storefront Track Light · Luxury Retail", text: "Window spotlight with a dangling cable rewired and the cord hidden along the ceiling." },
  { img: "/images/work-store-track-light-close.jpg", title: "Hidden Cord · Store Window", text: "Loose cable tucked into a paintable channel so nothing hangs in the display." },
  { img: "/images/work-slat-wall-tv.jpg", title: "Slat Accent Wall + TV", text: "Wood slat accent wall across the living room, TV mounted on it with hidden wiring." },
  { img: "/images/work-vanity-round.jpg", title: "Hand Sink to Vanity · Office", text: "Commercial hand sink replaced with a vanity, vessel sink and gold faucet." },
  { img: "/images/work-vanity-arched.jpg", title: "Hand Sink to Vanity · Med Spa", text: "Stainless hand sink replaced with a black vanity and matte black faucet." },
  { img: "/images/work-vanity-black.jpg", title: "Hand Sink to Floating Vanity", text: "Wall-mount hand sink swapped for a floating vanity with widespread faucet." },
  { img: "/images/work-wardrobe-wall.jpg", title: "Wardrobe Wall Assembly", text: "A full wall of wardrobes assembled, leveled and anchored to the wall." },
  { img: "/images/work-toilet-kohler.jpg", title: "Toilet Replacement", text: "Old toilet out, new Kohler in with a fresh wax seal and supply line." },
  { img: "/images/work-tv-soundbar.jpg", title: "TV + Soundbar Mount", text: "Mount positions marked, TV and soundbar hung level over the console." },
  { img: "/images/work-tv-cord-cover.jpg", title: "TV Mount + Cord Cover", text: "TV and soundbar mounted, wires run down a paintable cord cover." },
  { img: "/images/work-sensor-faucet.jpg", title: "Sensor Faucet · Office", text: "Out-of-order sensor faucet in an office restroom brought back to work." },
  { img: "/images/work-roller-shade.jpg", title: "Roller Shade · Medical Office", text: "Old vertical blinds replaced with a full-width roller shade." },
  { img: "/images/work-reception-pendant.jpg", title: "Reception Pendant · Med Spa", text: "Ring pendant hung in the ceiling recess over the reception desk." },
  { img: "/images/work-accent-spotlight.jpg", title: "Accent Spotlight · Office", text: "Ceiling spotlight added to light a display tree in the waiting area." },
  { img: "/images/work-hardwired-alarms.jpg", title: "Hardwired Smoke & CO Alarms", text: "Expired hardwired alarms replaced with First Alert 2-in-1 units, each dated." },
  { img: "/images/work-smoke-alarm.jpg", title: "Smoke Alarm Replacement", text: "Expired alarm swapped for a new 10-year unit in the same spot." },
  { img: "/images/work-ceiling-smoke-alarm.jpg", title: "Ceiling Smoke Alarm", text: "Old ceiling alarm replaced with a new sealed-battery unit." },
  { img: "/images/work-co-alarm.jpg", title: "CO Alarm at Garage Entry", text: "Carbon monoxide alarm added by the garage door and tested." },
  { img: "/images/work-garage-remote.jpg", title: "Garage Remote Programming", text: "New universal remote programmed to the garage door opener." },
  { img: "/images/work-door-sweep.jpg", title: "Door Sweep · Entry Doors", text: "Light gap under the double entry doors sealed with new sweeps." },
  { img: "/images/work-hose-bib.jpg", title: "Hose Bib Replacement", text: "Leaking, corroded spigot replaced with a new brass hose bib." },
  { img: "/images/work-window-sill.jpg", title: "Window Sill Rot Repair", text: "Rotted sill corner repaired, primed and painted to match." },
  { img: "/images/work-drywall-window.jpg", title: "Drywall Repair Under Window", text: "Cracked drywall and baseboard fixed and painted to match." },
  { img: "/images/work-ro-faucet.jpg", title: "Filtered Water Faucet", text: "Worn drinking-water faucet replaced on a marble countertop." },
  { img: "/images/work-sink-drain.jpg", title: "Sink Drain & P-Trap", text: "Leaking patched drain rebuilt with a new P-trap and tailpiece." },
  { img: "/images/work-drain-clog.jpg", title: "Bathroom Sink Clog", text: "Pop-up stopper pulled and the hair clog cleared." },
  { img: "/images/work-air-switch.jpg", title: "Disposal Air Switch", text: "Hole cut in the quartz top and an air switch installed for the disposal." },
  { img: "/images/work-undermount-sink.jpg", title: "Bathroom Sink Replacement", text: "Replaced a cracked undermount sink under a marble vanity top, resealed and reconnected the drain." },
  { img: "/images/work-led-mirror.jpg", title: "LED Backlit Mirror Install", text: "Removed the old 4-bulb vanity light and framed mirror, then mounted and wired a large LED backlit mirror." },
  { img: "/images/work-recessed-lights.jpg", title: "Recessed Lighting Install", text: "Replaced old ceiling fixtures with slim LED recessed lights across the living room and kitchen." },
  { img: "/images/work-bathroom-vinyl-floor.jpg", title: "Bathroom Vinyl Flooring", text: "Pulled the old carpet and installed waterproof vinyl plank flooring in the bathroom." },
  { img: "/images/work-toilet-reset-floor.jpg", title: "Toilet Pull & Reset on New Floor", text: "Removed the toilet, laid new vinyl flooring underneath, and reset it with a fresh wax seal." },
  { img: "/images/work-metal-door-awning.jpg", title: "Metal Door Awning Install", text: "Mounted a standing-seam metal awning with steel brackets over the front entry." },
  { img: "/images/work-exterior-sconce.jpg", title: "Exterior Sconce Repair", text: "Traced the dead circuit with a circuit tracer, fixed the wiring and remounted the outdoor wall sconce." },
  { img: "/images/work-nest-thermostat.jpg", title: "Nest Thermostat Install", text: "Wired and set up a Google Nest thermostat with a clean trim plate over the old wall marks." },
  { img: "/images/work-new-outlet.jpg", title: "New Outlet Added", text: "Cut in an old-work box and added a new outlet where the wall had none." },
  { img: "/images/work-fountain-resurfacing.jpg", title: "Fountain Pool Resurfacing", text: "Scraped off the peeling old coating, patched the surface, and recoated the whole fountain with waterproof pool paint." },
  { img: "/images/work-office-slat-wall.jpg", title: "Office Slat Wall + Shelf Lighting", text: "Installed a wood slat accent wall and a floating shelf with LED under-lighting in a home office." },
  { img: "/images/work-ceiling-fan-replacement.jpg", title: "Ceiling Fan Replacement", text: "Swapped a dated 5-blade fan for a modern 3-blade wood propeller fan." },
  { img: "/images/work-ceiling-box-replacement.jpg", title: "Fan-Rated Ceiling Box Upgrade", text: "Replaced a standard light-fixture box with a fan-rated box so the ceiling can safely support the new fan." },
  { img: "/images/work-smart-lock-replacement.jpg", title: "Smart Lock Replacement", text: "Replaced a worn smart lock with a new keypad smart lock on the front door." },
  { img: "/images/work-maytag-suspension-rods.jpg", title: "Washer Suspension Rod Replacement", text: "Replaced worn suspension rods on a Maytag top-load washer." },
  { img: "/images/work-fridge-water-valve.jpg", title: "Refrigerator Water Valve Replacement", text: "Replaced the worn water inlet valve that feeds the ice maker and water dispenser." },
  { img: "/images/work-smart-toilet-install.jpg", title: "Smart Toilet Installation", text: "Installed a new tankless smart toilet on the existing flange." },
  { img: "/images/work-tv-mount-outlet-relocation.jpg", title: "TV Mount & In-Wall Wiring", text: "Mounted the TV and ran power and cables in-wall for a clean, wire-free look." },
  { img: "/images/work-drywall-baseboard-repair.jpg", title: "Drywall & Baseboard Repair", text: "Replaced damaged lower drywall, matched the texture and paint, and reinstalled the baseboard." },
  { img: "/images/work-shower-fixture.jpg", title: "Shower Cartridge Replacement", text: "Replaced a worn cartridge and restored cold water supply to the shower." },
  { img: "/images/work-ceiling-fan.jpg", title: "Ceiling Fan Installation", text: "Installed a new ceiling fan onto the existing wiring." },
  { img: "/images/work-closet-shelving.jpg", title: "Custom Closet Shelving", text: "Built and installed a full 4-shelf system in a custom nook." },
  { img: "/images/work-bidet-seat.jpg", title: "Bidet Seat Installation", text: "Installed a new bidet attachment with adjustable water spray." },
  { img: "/images/work-toilet-replacement.jpg", title: "Toilet Replacement", text: "Removed the old toilet and corroded flange, installed a new one with a fresh wax seal." },
  { img: "/images/work-shutoff-valve.jpg", title: "Shutoff Valve Installation", text: "Installed a new supply line shutoff valve on exposed copper piping." },
  { img: "/images/work-kitchen-faucet.jpg", title: "Kitchen Faucet Replacement", text: "Replaced the old pull-down faucet with a modern matte black kitchen faucet." },
  { img: "/images/work-storage-shed.jpg", title: "Storage Shed Assembly", text: "Cleared the site and assembled a new outdoor storage shed." },
  { img: "/images/work-garbage-disposal.jpg", title: "Garbage Disposal Replacement", text: "Swapped out an old garbage disposal for a new unit under the sink." },
  { img: "/images/work-shower-head.jpg", title: "Shower Head Upgrade", text: "Upgraded a fixed shower head to a dual rain and handheld combo." },
  { img: "/images/work-bathroom-faucet.jpg", title: "Bathroom Faucet Replacement", text: "Replaced an old two-handle faucet with a modern single-handle matte black fixture." },
  { img: "/images/work-playhouse.jpg", title: "Kids Playhouse Assembly", text: "Assembled a wooden kids' playhouse from the box in the backyard." },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#f6f3ee] text-zinc-950">
      <Navbar />
      <section className="max-w-7xl mx-auto px-5 pt-36 pb-20">
        <p className="text-orange-500 font-black uppercase tracking-widest">Work</p>
        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] mt-4">Before. After. Done.</h1>
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {projects.map((project) => (
            <div key={project.title} className="bg-white rounded-[32px] overflow-hidden border border-black/10 shadow-sm">
              <img
                src={project.img}
                className="w-full aspect-[1360/1010] object-cover bg-zinc-200"
                alt={project.title}
                loading="lazy"
              />
              <div className="p-6">
                <h2 className="text-2xl font-black">{project.title}</h2>
                <p className="text-zinc-500 mt-2">{project.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Landscape Lighting Showcase */}
      <section className="max-w-7xl mx-auto px-5 pb-20">
        <div className="bg-[#fdfaf5] rounded-[36px] border-2 border-[#c8763a]/50 shadow-[0_20px_60px_-30px_rgba(200,118,58,0.35)] p-6 md:p-10">
          <p className="text-orange-500 font-black uppercase tracking-widest text-sm">Featured</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-[0.95] mt-2">Landscape Lighting</h2>
          <p className="text-zinc-500 text-lg mt-3 max-w-2xl">
            Complete lighting system replacements: front yards, backyards, pools and gardens.
          </p>
          <LightingGallery />
        </div>
      </section>

      <CtaBand title="Want results like these?" />
      <Footer />
    </main>
  );
}
