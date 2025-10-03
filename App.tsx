import { useEffect } from "react";
import { motion } from "framer-motion";

export default function ALPFAEmorySite() {
  // set the browser tab title
  useEffect(() => {
    document.title = "ALPFA Emory";
  }, []);

  // ——————————— Theme (tweak here to match latest IG vibe) ———————————
  const palette = {
    red: "#E41E2B", // ALPFA red
    navy: "#0C2340", // Emory navy
    blue: "#1246A6", // brighter accent blue
    gold: "#B58500", // Emory gold accent
    ink: "#0F172A", // text
    bg: "#F7F8FA", // soft background
    card: "#FFFFFF",
  } as const;

  const gradientHero = `bg-[radial-gradient(1200px_600px_at_80%_-10%,${palette.blue}20%,transparent),radial-gradient(800px_400px_at_20%_10%,${palette.red}20%,transparent),linear-gradient(180deg,${palette.bg},#FFFFFF)]`;
  const gradientCTA = `bg-[radial-gradient(400px_200px_at_10%_0%,${palette.red}15%,transparent),radial-gradient(400px_200px_at_90%_100%,${palette.blue}15%,transparent)]`;

  // ——————————— Content data (swap with real content later) ———————————
  const events = [
    { date: "Oct 10", title: "Recruiting Prep: Case & Coffee", where: "Goizueta – Room 201", tag: "Workshop" },
    { date: "Oct 18", title: "Mentorship Kickoff", where: "Woodruff Library", tag: "Mentorship" },
    { date: "Oct 28", title: "Latino in Finance Panel", where: "Sankofa Room", tag: "Panel" },
  ];

  const programs = [
    { name: "ALPFAm and MentorMigos", summary: "1:1 mentor matches, monthly checkpoints, and peer pods.", icon: "👥" },
    { name: "Career Readiness", summary: "Resume labs, mock interviews, and technical finance bootcamps.", icon: "🧠" },
    { name: "Community & Service", summary: "Volunteering, culture nights, and wellness events.", icon: "🤝" },
  ];

  const officers = [
    { name: "President", person: "Antonia Arze", handle: "@alpfaemory" },
    { name: "President", person: "Juan Quintero", handle: "@alpfaemory" },
    { name: "Vice President", person: "Valeria Alvarez", handle: "@alpfaemory" },
    { name: "Vice President", person: "Julia Karrer", handle: "@alpfaemory" },
    { name: "Senior Consultant", person: "Santiago Gonzalez del Solar", handle: "@alpfaemory" },
    { name: "Outreach Director", person: "Martin Arze", handle: "@alpfaemory" },
    { name: "Outreach Director", person: "Maria Gonzalez", handle: "@alpfaemory" },
    { name: "Outreach Director", person: "Julian Salazar", handle: "@alpfaemory" },
    { name: "Marketing Director", person: "Jessica Mishkin", handle: "@alpfaemory" },
    { name: "Marketing Director", person: "Alessia Martinez", handle: "@alpfaemory" },
    { name: "Finance Director", person: "Rafael Golergant", handle: "@alpfaemory" },
    { name: "Finance Director", person: "Justin Meneses", handle: "@alpfaemory" },
    { name: "Secretary", person: "Isabela Rodrigues", handle: "@alpfaemory" },
    { name: "Freshman Representative", person: "Thomas Regueiro", handle: "@alpfaemory" },
    { name: "Freshman Representative", person: "Lucas Delgado", handle: "@alpfaemory" },
  ];

  const sponsors = ["BlackRock", "Bain", "Deloitte", "J.P. Morgan", "KPMG", "Gartner"]; // placeholders

  return (
    <div className="min-h-screen" style={{ background: palette.bg, color: palette.ink }}>
      {/* ——————————— Nav ——————————— */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo palette={palette} />
              <span className="font-semibold tracking-wide">ALPFA Emory Website</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a className="hover:opacity-80" href="#events">Events</a>
              <a className="hover:opacity-80" href="#programs">Programs</a>
              <a className="hover:opacity-80" href="#undergrad">Undergrad</a>
              <a className="hover:opacity-80" href="#masters">Masters</a>
              <a className="hover:opacity-80" href="#alumni">Connect with Alumni</a>
              <a className="hover:opacity-80" href="#team">Team</a>
              <a className="hover:opacity-80" href="#sponsors">Partners</a>
              <a className="hover:opacity-80" href="#join">Join</a>
              <a className="hover:opacity-80" href="#instagram">Instagram</a>
            </nav>
            <a
              href="#join"
              className="hidden md:inline-flex items-center rounded-2xl px-4 py-2 text-sm font-semibold shadow-sm"
              style={{ backgroundColor: palette.red, color: "white" }}
            >
              Join Us
            </a>
          </div>
        </div>
      </header>

      {/* ——————————— Hero ——————————— */}
      <section className={`relative ${gradientHero}`}>
        <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_20%,black,transparent)]">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-30" style={{ background: palette.red }} />
          <div className="absolute top-40 -left-24 h-80 w-80 rounded-full blur-3xl opacity-20" style={{ background: palette.blue }} />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium shadow-sm ring-1 ring-slate-200">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: palette.red }} />
                Emory University Chapter
              </p>
              <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight" style={{ color: palette.navy }}>
                Empowering Latino leaders in business.
              </h1>
              <p className="mt-4 text-slate-700 text-lg max-w-prose">
                We’re a student-led community advancing careers through mentorship, skill-building, and meaningful connections.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#join" className="rounded-2xl px-5 py-3 font-semibold shadow-sm transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0" style={{ backgroundColor: palette.red, color: "#fff" }}>Become a Member</a>
                <a href="#events" className="rounded-2xl px-5 py-3 font-semibold border" style={{ borderColor: palette.navy, color: palette.navy }}>See Upcoming Events</a>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-6 text-center">
                {/* stat cards with subtle glass effect */}
                {[
                  { k: "Members", v: "80+" },
                  { k: "Partners", v: "8+" },
                  { k: "Events / yr", v: "15+" },
                ].map((s) => (
                  <div key={s.k} className="rounded-2xl border bg-white/80 backdrop-blur p-4 shadow-sm ring-1 ring-white/60">
                    <div className="text-2xl font-bold" style={{ color: palette.red }}>{s.v}</div>
                    <div className="text-xs uppercase tracking-wide text-slate-600">{s.k}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl ring-1 ring-slate-200 bg-white">
                <HeroCollage palette={palette} />
              </div>
              <div className="absolute -bottom-6 -left-6 rotate-[-2deg] rounded-2xl px-4 py-2 text-sm font-semibold shadow" style={{ backgroundColor: palette.gold, color: "#111" }}>
                ALPFA Emory • Lead with purpose
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——————————— Events ——————————— */}
      <section id="events" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Header label="Events" title="What’s next" palette={palette} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <article key={e.title} className="rounded-3xl border bg-white p-6 shadow-sm hover:shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold" style={{ color: palette.red }}>{e.date}</span>
                  <span className="text-xs rounded-full px-2 py-1" style={{ backgroundColor: `${palette.blue}10`, color: palette.blue }}>{e.tag}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold" style={{ color: palette.navy }}>{e.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{e.where}</p>
                <div className="mt-4 flex gap-3">
                  <a className="text-sm font-semibold hover:underline" style={{ color: palette.blue }} href="#">Details</a>
                  <a className="text-sm font-semibold hover:underline" style={{ color: palette.red }} href="#">Add to Calendar</a>
                  <a className="text-sm font-semibold hover:underline" style={{ color: palette.navy }} href="https://groupme.com/join_group/your-announcements-link" target="_blank" rel="noreferrer">Announcements Chat</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ——————————— Programs ——————————— */}
      <section id="programs" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Header label="Programs" title="How we help you grow" palette={palette} />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {programs.map((p) => (
              <div key={p.name} className="rounded-3xl border bg-white p-6 shadow-sm hover:shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <div className="text-3xl" aria-hidden>{p.icon}</div>
                <h3 className="mt-3 text-xl font-semibold" style={{ color: palette.navy }}>{p.name}</h3>
                <p className="mt-2 text-slate-600">{p.summary}</p>
                <a className="mt-4 inline-block text-sm font-semibold hover:underline" style={{ color: palette.red }} href="#">Learn more</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——————————— Undergraduate ——————————— */}
      <section id="undergrad" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Header label="Undergraduate" title="Undergraduate Community" palette={palette} />
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[{t:"Freshman Onboarding",d:"Kickoff events, mentorship pairings, and how to get involved early."},{t:"Sophomore Year",d:"Recruiting prep starts here—resume labs, coffee chats, and alumni panels."},{t:"Junior/Senior Leadership",d:"Committee roles, leading initiatives, and internship/job search support."}].map((x)=> (
              <div key={x.t} className="rounded-3xl border bg-white p-6 shadow-sm hover:shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <h4 className="text-lg font-semibold" style={{color:palette.navy}}>{x.t}</h4>
                <p className="mt-2 text-slate-600 text-sm">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl border bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold" style={{color:palette.navy}}>Undergrad interest form</h3>
            <p className="mt-2 text-slate-700">If you’re a BBA student, sign up here to stay connected to events and opportunities tailored to you.</p>
            <form className="mt-6 grid gap-3 md:grid-cols-2">
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="Full name" />
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="Email" />
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2 md:col-span-2" placeholder="Graduation year" />
              <textarea className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2 md:col-span-2" rows={4} placeholder="What are you looking for (e.g., IB, consulting, product)?" />
              <div className="mt-2 flex gap-3">
                <button type="button" className="rounded-2xl px-5 py-3 font-semibold shadow-sm transition-transform duration-300 hover:-translate-y-0.5" style={{backgroundColor:palette.red,color:'#fff'}}>Submit</button>
                <a href="mailto:alpfaemory@emory.edu?subject=ALPFA%20Undergrad%20Community" className="rounded-2xl px-5 py-3 font-semibold border" style={{borderColor:palette.navy,color:palette.navy}}>Email us</a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ——————————— Masters ——————————— */}
      <section id="masters" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Header label="Graduate" title="Goizueta Masters Community" palette={palette} />
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[{t:"MSBA / MSF Welcome",d:"Advanced analytics & finance tracks—join events, mentorship, and recruiting prep tailored for grads."},{t:"MBA Connect",d:"Leadership panels, coffee chats with alumni, and cross-cohort mixers."},{t:"Career Sprint Weeks",d:"Targeted prep for case, technical, and behavioral interviews."}].map((x)=> (
              <div key={x.t} className="rounded-3xl border bg-white p-6 shadow-sm hover:shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <h4 className="text-lg font-semibold" style={{color:palette.navy}}>{x.t}</h4>
                <p className="mt-2 text-slate-600 text-sm">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl border bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold" style={{color:palette.navy}}>Grad interest form</h3>
            <p className="mt-2 text-slate-700">If you’re in MSBA, MSF, or MBA, opt in below and we’ll loop you into grad-specific programming.</p>
            <form className="mt-6 grid gap-3 md:grid-cols-2">
              <select className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2">
                <option>MSBA</option>
                <option>MSF</option>
                <option>MBA</option>
                <option>Other Masters</option>
              </select>
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="Full name" />
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="Email" />
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="LinkedIn URL" />
              <textarea className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2 md:col-span-2" rows={4} placeholder="What are you looking for (e.g., IB, consulting, product)?" />
              <div className="mt-2 flex gap-3">
                <button type="button" className="rounded-2xl px-5 py-3 font-semibold shadow-sm transition-transform duration-300 hover:-translate-y-0.5" style={{backgroundColor:palette.red,color:'#fff'}}>Submit</button>
                <a href="mailto:alpfaemory@emory.edu?subject=ALPFA%20Masters%20Community" className="rounded-2xl px-5 py-3 font-semibold border" style={{borderColor:palette.navy,color:palette.navy}}>Email us</a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ——————————— Alumni ——————————— */}
      <section id="alumni" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Header label="Network" title="Connect with Alumni" palette={palette} />

          {/* value props */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[{t:"Career guidance",d:"Coffee chats, resume/LI reviews, and industry intros."},{t:"Recruiting support",d:"Mock interviews, case prep, and internship tips."},{t:"Long-term mentorship",d:"Quarterly check-ins and goal tracking."}].map((x)=> (
              <div key={x.t} className="rounded-3xl border bg-white p-6 shadow-sm hover:shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <h4 className="text-lg font-semibold" style={{color:palette.navy}}>{x.t}</h4>
                <p className="mt-2 text-slate-600 text-sm">{x.d}</p>
              </div>
            ))}
          </div>

          {/* alumni spotlights */}
          <div className="mt-10">
            <h3 className="text-xl font-bold" style={{color:palette.navy}}>Alumni spotlights</h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {n:"María G.", r:"IB Analyst, J.P. Morgan", f:"BBA ’24 – Finance"},
                {n:"Diego R.", r:"Consultant, Bain & Co.", f:"BBA ’23 – Strategy"},
                {n:"Camila A.", r:"Product @ Microsoft", f:"BBA ’22 – ISOM"},
              ].map((a)=> (
                <div key={a.n} className="rounded-3xl border bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-slate-100 ring-1 ring-slate-200 grid place-items-center font-semibold" style={{color:palette.red}}>{a.n.split(' ')[0][0]}</div>
                    <div>
                      <p className="font-semibold" style={{color:palette.navy}}>{a.n}</p>
                      <p className="text-sm text-slate-600">{a.r}</p>
                      <p className="text-xs text-slate-500">{a.f}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-3">
                    <a className="text-sm font-semibold hover:underline" style={{color:palette.blue}} href="#">LinkedIn</a>
                    <a className="text-sm font-semibold hover:underline" style={{color:palette.red}} href="#">Request a chat</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* connection form */}
          <div className="mt-12 rounded-3xl border bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold" style={{color:palette.navy}}>Raise your hand</h3>
            <p className="mt-2 text-slate-700">Students and alumni can opt in below. We’ll facilitate intros based on interests.</p>
            <form className="mt-6 grid gap-3 md:grid-cols-2">
              <select className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2">
                <option>I’m a student</option>
                <option>I’m an alum</option>
              </select>
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="Full name" />
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="Email" />
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="LinkedIn URL" />
              <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2 md:col-span-2" placeholder="Interests (e.g., IB, consulting, product)" />
              <textarea className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2 md:col-span-2" rows={4} placeholder="What would you like help with?" />
              <div className="mt-2 flex gap-3">
                <button type="button" className="rounded-2xl px-5 py-3 font-semibold shadow-sm transition-transform duration-300 hover:-translate-y-0.5" style={{backgroundColor:palette.red,color:'#fff'}}>Submit</button>
                <a href="mailto:alpfaemory@emory.edu?subject=ALPFA%20Alumni%20Connection" className="rounded-2xl px-5 py-3 font-semibold border" style={{borderColor:palette.navy,color:palette.navy}}>Email us</a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ——————————— Instagram ——————————— */}
      <section id="instagram" className={`py-16 ${gradientCTA}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/80 p-8 ring-1 ring-slate-200 shadow-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: palette.red }}>Follow our vibe</p>
                <h3 className="text-2xl md:text-3xl font-bold" style={{ color: palette.navy }}>Latest from Instagram</h3>
                <p className="mt-2 text-slate-700 max-w-prose">We match the visual vibe of our grid—bold reds, clean navy, bright accents, and lots of community energy. See highlights, wins, and event recaps.</p>
              </div>
              <a
                href="https://www.instagram.com/alpfaemory"
                className="rounded-2xl px-5 py-3 font-semibold shadow-sm transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
                style={{ backgroundColor: palette.navy, color: "#fff" }}
                target="_blank"
                rel="noreferrer"
              >
                Visit @alpfaemory
              </a>
            </div>
            {/* Simple IG-style grid placeholders (swap with an embed or API later) */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-slate-200 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold" style={{ color: i % 2 === 0 ? palette.red : palette.navy }}>ALPFA</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ——————————— Team ——————————— */}
      <section id="team" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Header label="Team" title="Meet the board" palette={palette} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {officers.map((o, idx) => (
              <div key={idx} className="rounded-3xl border bg-white p-6 shadow-sm text-center hover:shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <div className="mx-auto h-20 w-20 rounded-full bg-slate-100 ring-1 ring-slate-200 flex items-center justify-center text-lg font-bold" style={{ color: palette.red }}>A</div>
                <h4 className="mt-3 font-semibold" style={{ color: palette.navy }}>{o.person}</h4>
                <p className="text-sm text-slate-600">{o.name}</p>
                <a className="mt-2 inline-block text-xs font-semibold hover:underline" style={{ color: palette.blue }} href="#">{o.handle}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——————————— Sponsors ——————————— */}
      <section id="sponsors" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Header label="Partners" title="Our recruiting & program partners" palette={palette} />
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center">
            {sponsors.map((s) => (
              <div key={s} className="rounded-2xl border bg-white p-4 shadow-sm text-center text-sm text-slate-600">
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——————————— Join ——————————— */}
      <section id="join" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border bg-white p-10 shadow-sm grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: palette.red }}>Get involved</p>
              <h3 className="text-3xl font-bold" style={{ color: palette.navy }}>Ready to build your network?</h3>
              <p className="mt-2 text-slate-700">Join our mailing list, apply to mentorship, and RSVP for upcoming events. No experience needed—just curiosity and drive.</p>
              <form className="mt-6 grid gap-3 sm:grid-cols-2">
                <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="Your name" />
                <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2" placeholder="Email" />
                <input className="rounded-xl border px-4 py-3 shadow-sm focus:outline-none focus:ring-2 sm:col-span-2" placeholder="Graduation year" />
                <div className="flex gap-3 mt-2">
                  <button type="button" className="rounded-2xl px-5 py-3 font-semibold shadow-sm transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0" style={{ backgroundColor: palette.red, color: "#fff" }}>Join the List</button>
                  <button type="button" className="rounded-2xl px-5 py-3 font-semibold border" style={{ borderColor: palette.navy, color: palette.navy }}>Apply to ALPFAm</button>
                </div>
              </form>
            </div>
            <div className="rounded-2xl p-6" style={{ backgroundColor: `${palette.navy}08` }}>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start gap-3"><Check palette={palette} /> Weekly newsletters with internships & events</li>
                <li className="flex items-start gap-3"><Check palette={palette} /> Priority access to recruiting prep sessions</li>
                <li className="flex items-start gap-3"><Check palette={palette} /> 1:1 mentorship & peer support</li>
                <li className="flex items-start gap-3"><Check palette={palette} /> Leadership opportunities on committees</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ——————————— Footer ——————————— */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center gap-3"><Logo palette={palette} /><span className="font-semibold">ALPFA Emory</span></div>
              <p className="mt-3 text-sm text-slate-600 max-w-prose">A community for aspiring Latino leaders across business, tech, and beyond. We create opportunities and belonging—on campus and in industry.</p>
              <div className="mt-4 flex gap-3">
                <a href="https://www.instagram.com/alpfaemory" target="_blank" rel="noreferrer" className="text-sm font-semibold hover:underline" style={{ color: palette.red }}>Instagram</a>
                <a href="#" className="text-sm font-semibold hover:underline" style={{ color: palette.blue }}>LinkedIn</a>
                <a href="#" className="text-sm font-semibold hover:underline" style={{ color: palette.navy }}>Email</a>
              </div>
            </div>
            <div>
              <h5 className="font-semibold" style={{ color: palette.navy }}>Explore</h5>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                <li><a className="hover:underline" href="#alumni">Connect with Alumni</a></li>
                <li><a className="hover:underline" href="#events">Events</a></li>
                <li><a className="hover:underline" href="#programs">Programs</a></li>
                <li><a className="hover:underline" href="#team">Team</a></li>
                <li><a className="hover:underline" href="#sponsors">Partners</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold" style={{ color: palette.navy }}>Contact</h5>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                <li>Goizueta Business School</li>
                <li>Atlanta, GA</li>
                <li><a className="hover:underline" href="mailto:alpfaemory@emory.edu">alpfaemory@emory.edu</a></li>
              </ul>
            </div>
          </div>
          <p className="mt-8 text-xs text-slate-500">© {new Date().getFullYear()} ALPFA Emory. This student website is not formally affiliated with ALPFA, Inc.</p>
        </div>
      </footer>
    </div>
  );
}

function Header({ label, title, palette }: { label: string; title: string; palette: any }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: palette.red }}>{label}</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: palette.navy }}>{title}</h2>
      </div>
      <div className="hidden md:block text-right">
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold ring-1 ring-slate-200 shadow-sm">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: palette.gold }} />
          Built for students
        </div>
      </div>
    </div>
  );
}

function Logo({ palette }: { palette: any }) {
  return (
    <div className="relative">
      <div className="h-7 w-7 grid place-items-center rounded-lg" style={{ backgroundColor: palette.red }}>
        <span className="text-white text-xs font-bold">A</span>
      </div>
      <div className="absolute -right-2 -bottom-2 h-3 w-3 rounded-full" style={{ backgroundColor: palette.blue }} />
    </div>
  );
}

function Check({ palette }: { palette: any }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={palette.red} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mt-1">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function HeroCollage({ palette }: { palette: any }) {
  return (
    <div className="h-full w-full p-6 grid grid-cols-6 grid-rows-6 gap-3 bg-white">
      <div className="col-span-3 row-span-3 rounded-2xl ring-1 ring-slate-200 bg-gradient-to-br" style={{ backgroundImage: `linear-gradient(135deg, ${palette.red}, ${palette.red}40%)` }} />
      <div className="col-span-3 row-span-2 rounded-2xl ring-1 ring-slate-200 bg-gradient-to-br from-slate-50 to-slate-100" />
      <div className="col-span-2 row-span-3 rounded-2xl ring-1 ring-slate-200 bg-gradient-to-br" style={{ backgroundImage: `linear-gradient(135deg, ${palette.navy}, ${palette.blue})` }} />
      <div className="col-span-2 row-span-1 rounded-2xl ring-1 ring-slate-200 bg-white grid place-items-center">
        <span className="text-sm font-semibold" style={{ color: palette.navy }}>Resume Lab</span>
      </div>
      <div className="col-span-2 row-span-2 rounded-2xl ring-1 ring-slate-200 bg-white grid place-items-center">
        <span className="text-sm font-semibold" style={{ color: palette.red }}>Mentorship</span>
      </div>
      <div className="col-span-4 row-span-2 rounded-2xl ring-1 ring-slate-200 bg-white grid place-items-center">
        <span className="text-sm font-semibold" style={{ color: palette.blue }}>Community</span>
      </div>
    </div>
  );
}
