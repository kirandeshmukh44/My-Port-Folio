import { useEffect, useState, useRef } from "react";

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const { ref, inView } = useInView();
  return (
    <section
      id={id}
      ref={ref}
      className={`will-change-transform transition-all duration-[800ms] ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"} ${className}`}
      data-inview={inView ? "true" : "false"}
    >
      {children}
    </section>
  );
}


export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const fullText = "Full Stack Developer";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll("section[id]");
      const scrollY = window.scrollY + 120;
      sections.forEach((section) => {
        const top = (section as HTMLElement).offsetTop;
        const height = (section as HTMLElement).offsetHeight;
        const id = section.getAttribute("id") || "";
        if (scrollY >= top && scrollY < top + height) setActiveSection(id);
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#education", label: "Education" },
    { href: "#achievements", label: "Awards" },
    { href: "#contact", label: "Contact" },
  ];

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#060611] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden pt-16 sm:pt-20">
      {/* ── Animated Background ── */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-25%] left-[-15%] w-[550px] h-[550px] bg-cyan-600/[0.08] rounded-full blur-[120px] animate-[float_22s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/[0.08] rounded-full blur-[120px] animate-[float_28s_ease-in-out_infinite_reverse]" />
        <div className="absolute top-[50%] left-[40%] w-[400px] h-[400px] bg-indigo-600/[0.05] rounded-full blur-[100px] animate-[float_35s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      {/* ── Navigation ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#060611]/80 backdrop-blur-2xl border-b border-white/5 shadow-2xl shadow-black/50" : "bg-transparent"}`}>
        <div className="mx-auto max-w-7xl px-6 h-16 md:h-20 flex items-center justify-between">
          <a href="#home" onClick={(e) => go(e, "#home")} className="text-lg font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Kiran D.
          </a>
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${activeSection === l.href.slice(1) ? "bg-white/10 text-white shadow-lg shadow-black/20" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="ml-3 px-6 py-2.5 text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
            >
              Hire Me
            </a>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-colors" aria-label="Menu">
            <div className="space-y-1.5">
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0 scale-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 right-0 bg-[#060611]/95 backdrop-blur-2xl border-b border-white/5 transition-all duration-500 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}`}>
          <div className="px-6 py-6 space-y-2">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeSection === l.href.slice(1) ? "bg-white/10 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"}`}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ══════════════════ HERO ══════════════════ */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 py-32">
        <div className="mx-auto max-w-5xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-8 animate-[fadeInUp_0.8s_ease-out]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            Open to Internships &amp; Entry-Level Opportunities
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight leading-[1.08] mb-4 animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            <span className="text-white">Hi, I'm</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Deshmukh Kiran
            </span>
          </h1>
          <div className="text-xl md:text-2xl font-semibold text-slate-300 mb-6 h-9 animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
            {typed}
            <span className="animate-pulse text-cyan-400">|</span>
          </div>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10 animate-[fadeInUp_0.8s_ease-out_0.25s_both]">
            Fresher Full Stack Developer with internship experience in web development &amp; database integration. Built a Drug Recommendation System using Python &amp; ML as Project Leader. Awarded Best Outstanding Intern.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-[fadeInUp_0.8s_ease-out_0.35s_both]">
            <a href="#projects" onClick={(e) => go(e, "#projects")} className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-1">
              View My Work
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <a href="#contact" onClick={(e) => go(e, "#contact")} className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm">
              Get In Touch
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto animate-[fadeInUp_1s_ease-out_0.5s_both]">
            {[
              { v: "2+", l: "Projects Built", icon: "🚀" },
              { v: "3+", l: "Months Internship", icon: "💼" },
              { v: "4", l: "Team Members Led", icon: "👥" },
              { v: "🏆", l: "Best Intern Award", icon: "" },
            ].map((s, i) => (
              <div key={i} className="group bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl p-5 md:p-6 text-center hover:bg-white/[0.07] hover:border-cyan-500/20 transition-all duration-300 hover:-translate-y-1">
                {s.icon ? <div className="text-2xl md:text-3xl mb-1.5 group-hover:scale-110 transition-transform duration-300">{s.icon}</div> : null}
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{s.v}</div>
                <div className="text-xs md:text-sm text-slate-500 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ ABOUT ══════════════════ */}
      <Section id="about" className="relative py-20 md:py-32 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />About Me
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                Turning Ideas Into<br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Digital Reality</span>
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  I'm a passionate Full Stack Developer based in Sangamner, Maharashtra, India. I recently completed an internship at <strong className="text-slate-300">Sumago Infotech Pvt. Ltd.</strong> where I developed a full-stack web application and led a 4-member team to successful project delivery.
                </p>
                <p>
                  I have experience with HTML, CSS, JavaScript, MySQL, Git, and Python. I built an end-to-end ML pipeline for a <strong className="text-slate-300">Drug Recommendation System</strong> as my college capstone project — serving as Project Leader.
                </p>
                <p>
                  I'm a quick learner, hard-working, and detail-oriented. I believe in continuous learning and staying updated with the latest technologies. Looking for opportunities to grow and make an impact.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Hard-working", "Quick Learner", "Team Leader", "Problem Solver", "Detail-Oriented", "Willing to Learn"].map((t, i) => (
                  <span key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 hover:border-cyan-500/30 hover:text-cyan-400 transition-all duration-300">{t}</span>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-[80px]" />
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#0c0c1a] to-[#10101f] border border-white/10 flex items-center justify-center shadow-2xl shadow-cyan-500/10">
                  <div className="w-48 h-48 md:w-60 md:h-60 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-5xl md:text-6xl font-extrabold shadow-inner">
                    DK
                  </div>
                  <div className="absolute -right-2 top-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg animate-bounce">👋 Hello!</div>
                  <div className="absolute -left-2 bottom-10 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">🚀 Full Stack Dev</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ══════════════════ SKILLS ══════════════════ */}
      <Section id="skills" className="relative py-20 md:py-32 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />Technical Skills
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">My Tech Toolbox</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Technologies &amp; tools I use to bring ideas to life.</p>
          </div>

          {/* Frontend */}
          <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2"><span className="w-8 h-px bg-gradient-to-r from-cyan-500 to-transparent" />Frontend</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5 mb-8">
            {[
              { n: "HTML5", i: "🌐", c: "from-orange-500/10 to-red-500/10 border-orange-500/20 hover:border-orange-400/50" },
              { n: "CSS3", i: "🎨", c: "from-blue-500/10 to-cyan-500/10 border-blue-500/20 hover:border-blue-400/50" },
              { n: "JavaScript", i: "⚡", c: "from-yellow-500/10 to-amber-500/10 border-yellow-500/20 hover:border-yellow-400/50" },
            ].map((s, i) => (
              <div key={i} className={`group p-6 rounded-2xl bg-gradient-to-br ${s.c} border backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-default`}>
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{s.i}</div>
                <div className="text-sm font-semibold text-slate-200">{s.n}</div>
              </div>
            ))}
          </div>

          {/* Languages */}
          <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2"><span className="w-8 h-px bg-gradient-to-r from-cyan-500 to-transparent" />Programming Languages</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5 mb-8">
            {[
              { n: "Python", i: "🐍", c: "from-green-500/10 to-emerald-500/10 border-green-500/20 hover:border-green-400/50", tag: "Learning" },
              { n: "Java", i: "☕", c: "from-orange-500/10 to-red-500/10 border-orange-500/20 hover:border-orange-400/50" },
              { n: "C", i: "⚙️", c: "from-blue-500/10 to-sky-500/10 border-blue-500/20 hover:border-blue-400/50" },
              { n: "C++", i: "🔧", c: "from-indigo-500/10 to-purple-500/10 border-indigo-500/20 hover:border-indigo-400/50" },
            ].map((s, i) => (
              <div key={i} className={`group relative p-6 rounded-2xl bg-gradient-to-br ${s.c} border backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-default`}>
                {s.tag && <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">{s.tag}</span>}
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{s.i}</div>
                <div className="text-sm font-semibold text-slate-200">{s.n}</div>
              </div>
            ))}
          </div>

          {/* Database & Tools */}
          <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2"><span className="w-8 h-px bg-gradient-to-r from-cyan-500 to-transparent" />Database &amp; Tools</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5 mb-8">
            {[
              { n: "MySQL / SQL", i: "🐬", c: "from-cyan-500/10 to-teal-500/10 border-cyan-500/20 hover:border-cyan-400/50" },
              { n: "Git & GitHub", i: "📦", c: "from-red-500/10 to-orange-500/10 border-red-500/20 hover:border-red-400/50" },
              { n: "VS Code", i: "💻", c: "from-blue-500/10 to-indigo-500/10 border-blue-500/20 hover:border-blue-400/50" },
              { n: "Jupyter Notebook", i: "📓", c: "from-orange-500/10 to-amber-500/10 border-orange-500/20 hover:border-orange-400/50" },
            ].map((s, i) => (
              <div key={i} className={`group p-6 rounded-2xl bg-gradient-to-br ${s.c} border backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-default`}>
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{s.i}</div>
                <div className="text-sm font-semibold text-slate-200">{s.n}</div>
              </div>
            ))}
          </div>

          {/* ML & Python Libraries */}
          <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2"><span className="w-8 h-px bg-gradient-to-r from-cyan-500 to-transparent" />Python &amp; ML Libraries</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5">
            {[
              { n: "NumPy", i: "🔬", c: "from-blue-500/10 to-sky-500/10 border-blue-500/20 hover:border-blue-400/50" },
              { n: "Pandas", i: "🐼", c: "from-green-500/10 to-lime-500/10 border-green-500/20 hover:border-green-400/50" },
              { n: "Scikit-learn", i: "🤖", c: "from-orange-500/10 to-amber-500/10 border-orange-500/20 hover:border-orange-400/50" },
              { n: "Matplotlib", i: "📊", c: "from-purple-500/10 to-violet-500/10 border-purple-500/20 hover:border-purple-400/50" },
              { n: "Django", i: "🟢", c: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20 hover:border-emerald-400/50", tag: "Learning" },
              { n: "Flask", i: "🔥", c: "from-slate-500/10 to-gray-500/10 border-slate-500/20 hover:border-slate-400/50" },
            ].map((s, i) => (
              <div key={i} className={`group relative p-6 rounded-2xl bg-gradient-to-br ${s.c} border backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-default`}>
                {s.tag && <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">{s.tag}</span>}
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{s.i}</div>
                <div className="text-sm font-semibold text-slate-200">{s.n}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════ PROJECTS ══════════════════ */}
      <Section id="projects" className="relative py-20 md:py-32 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />Featured Projects
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Things I've Built</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Projects demonstrating my technical skills and problem-solving abilities.</p>
          </div>

          <div className="space-y-6">
            {/* Project 1: Drug Recommendation System */}
            <div className="group relative bg-white/[0.03] backdrop-blur-md border border-white/[0.07] rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10 max-w-4xl mx-auto">
              <div className="h-56 md:h-64 bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.1),transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(99,102,241,0.3),transparent_50%)]" />
                <span className="text-7xl md:text-8xl relative z-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">💊</span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#060611]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/10 backdrop-blur-sm rounded-full text-white/80">College Capstone Project</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 backdrop-blur-sm rounded-full text-cyan-300">Project Leader</span>
                </div>
              </div>
              <div className="p-6 md:p-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">Drug Recommendation System</h3>
                  <span className="text-sm font-semibold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full w-fit">Jan – Apr 2025</span>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Built an end-to-end Python ML pipeline to recommend drugs based on patient symptoms using a Kaggle medical dataset. Performed data cleaning, feature selection, and exploratory data analysis (EDA) using Pandas and NumPy. Trained and evaluated classification models (Decision Tree, Random Forest) using Scikit-learn; compared model accuracy scores. Visualised prediction results and model performance metrics using Matplotlib. Led team milestones, integrated individual components, and managed project documentation. Project successfully completed on 4 April 2025.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Machine Learning", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Decision Tree", "Random Forest"].map((t, i) => (
                    <span key={i} className="px-3 py-1.5 text-xs font-semibold bg-white/5 border border-white/10 text-slate-300 rounded-full group-hover:border-cyan-500/20 group-hover:text-cyan-400 transition-all duration-300">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project 2: Gangotri Estimate Manager */}
            <div className="group relative bg-white/[0.03] backdrop-blur-md border border-white/[0.07] rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 max-w-4xl mx-auto">
              <div className="h-56 md:h-64 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.1),transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(99,102,241,0.3),transparent_50%)]" />
                <span className="text-7xl md:text-8xl relative z-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">🧾</span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#060611]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/10 backdrop-blur-sm rounded-full text-white/80">Internship Project</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 backdrop-blur-sm rounded-full text-blue-200">Team Leader</span>
                </div>
              </div>
              <div className="p-6 md:p-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-blue-300 transition-colors">Gangotri Estimate Manager</h3>
                  <span className="text-sm font-semibold text-blue-300 bg-blue-500/10 px-3 py-1 rounded-full w-fit">Jun 2025 – Aug 2025</span>
                </div>
                <div className="text-xs md:text-sm font-medium text-cyan-300 mb-3">Web Application</div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Developed a web-based system to manage and calculate project estimates for the team. Implemented login functionality, CRUD operations, and MySQL database connectivity. Contributed across backend logic, frontend pages, and database design with guidance.
                </p>

                <ul className="space-y-2 text-sm text-slate-400 mb-6">
                  <li className="flex gap-3"><span className="text-blue-300 mt-1 shrink-0">•</span>Role: Team Leader (4-member team)</li>
                  <li className="flex gap-3"><span className="text-blue-300 mt-1 shrink-0">•</span>Backend: Java, Spring Boot (basic/project-based usage)</li>
                  <li className="flex gap-3"><span className="text-blue-300 mt-1 shrink-0">•</span>Frontend: HTML, CSS, JavaScript • Database: MySQL</li>
                  <li className="flex gap-3"><span className="text-blue-300 mt-1 shrink-0">•</span>Tools: Git, GitHub</li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  {["Login", "CRUD", "MySQL", "Spring Boot", "GitHub", "Team Leadership"].map((t, i) => (
                    <span key={i} className="px-3 py-1.5 text-xs font-semibold bg-white/5 border border-white/10 text-slate-300 rounded-full transition-all duration-300">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>


      {/* ══════════════════ EXPERIENCE ══════════════════ */}
      <Section id="experience" className="relative py-20 md:py-32 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />Experience
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Where I've Worked</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Real-world experience through hands-on development and leadership.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative group">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/60 via-blue-500/40 to-transparent" />
              <div className="ml-8 relative">
                <div className="absolute -left-10 top-3 w-4 h-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full border-4 border-[#060611] shadow-lg shadow-cyan-500/50 group-hover:scale-150 transition-transform duration-300" />
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.07] rounded-2xl p-6 md:p-8 hover:bg-white/[0.06] hover:border-cyan-500/20 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl font-bold text-white">Full Stack Development Intern</h3>
                    <span className="text-sm font-semibold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full w-fit">June – Aug 2025</span>
                  </div>
                  <p className="text-slate-300 font-medium mb-4">Sumago Infotech Pvt. Ltd. • Nashik</p>
                  <ul className="space-y-3 text-sm text-slate-400 leading-relaxed">
                    <li className="flex gap-3"><span className="text-cyan-400 mt-1 shrink-0">▹</span>Developed a full-stack web application with backend logic, frontend UI, and MySQL database integration.</li>
                    <li className="flex gap-3"><span className="text-cyan-400 mt-1 shrink-0">▹</span>Served as Team Leader for a 4-member team — coordinated tasks, assigned modules, and ensured on-time delivery.</li>
                    <li className="flex gap-3"><span className="text-cyan-400 mt-1 shrink-0">▹</span>Implemented user authentication, CRUD operations, and relational database schema design.</li>
                    <li className="flex gap-3"><span className="text-cyan-400 mt-1 shrink-0">▹</span>Applied MVC architecture concepts, REST-style routing, and version control using Git and GitHub.</li>
                    <li className="flex gap-3"><span className="text-cyan-400 mt-1 shrink-0">▹</span><strong className="text-yellow-400">Awarded Best Outstanding Intern</strong> for exceptional dedication and leadership.</li>
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-white/5">
                    {["HTML", "CSS", "JavaScript", "MySQL", "Git", "GitHub", "MVC", "REST API"].map((s, i) => (
                      <span key={i} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 text-slate-300 rounded-full hover:border-cyan-500/30 hover:text-cyan-400 transition-all">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section >

      {/* ══════════════════ EDUCATION ══════════════════ */}
      < Section id="education" className="relative py-20 md:py-32 px-6" >
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />Education
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Academic Journey</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { d: "Diploma in Computer Engineering", inst: "Akole Taluka Education Society's Faculty of Polytechnic", yr: "Aug 2023 – Jul 2026 (Expected)", loc: "Akole, Maharashtra", gradient: "from-cyan-500 to-blue-600", icon: "🎓", status: "Pursuing" },
              { d: "Secondary School Certificate (SSC)", inst: "Maharashtra State Board", yr: "2023", loc: "Maharashtra", gradient: "from-blue-500 to-indigo-600", icon: "🏫", status: "Completed" },
            ].map((e, i) => (
              <div key={i} className="group bg-white/[0.03] backdrop-blur-md border border-white/[0.07] rounded-2xl overflow-hidden hover:border-cyan-500/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/5">
                <div className={`h-3 bg-gradient-to-r ${e.gradient}`} />
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{e.icon}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${e.status === "Pursuing" ? "bg-yellow-500/20 text-yellow-400" : "bg-emerald-500/20 text-emerald-400"}`}>{e.status}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{e.d}</h3>
                  <p className="text-sm text-slate-400 mb-1">{e.inst}</p>
                  <div className="flex flex-col sm:flex-row gap-1 sm:gap-3 text-sm mt-4 pt-4 border-t border-white/5">
                    <span className="text-cyan-400 font-medium">{e.yr}</span>
                    <span className="text-slate-600 hidden sm:inline">•</span>
                    <span className="text-slate-500">{e.loc}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section >

      {/* ══════════════════ ACHIEVEMENTS ══════════════════ */}
      < Section id="achievements" className="relative py-20 md:py-32 px-6" >
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />Achievements
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Recognition &amp; Awards</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Milestones that mark my journey of growth and dedication.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Outstanding Intern Award 🏆",
                subtitle: "Best Outstanding Intern",
                description: "Recognised for exceptional dedication, team leadership, and learning ability during the Full Stack Development internship at Sumago Infotech Pvt. Ltd.",
                gradient: "from-yellow-500 to-amber-600",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516" />
                  </svg>
                ),
              },
              {
                title: "Project Leadership 🏆",
                subtitle: "Drug Recommendation System — On-time Completion",
                description: "Appreciated for leading the Drug Recommendation System project to successful and on-time completion (Apr 2025). Managed team milestones and integrated individual components.",
                gradient: "from-emerald-500 to-teal-600",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                  </svg>
                ),
              },
            ].map((a, i) => (
              <div key={i} className="group relative bg-white/[0.03] backdrop-blur-md border border-white/[0.07] rounded-2xl p-8 hover:bg-white/[0.06] hover:border-cyan-500/20 transition-all duration-500 hover:-translate-y-1">
                <div className={`absolute inset-0 bg-gradient-to-br ${a.gradient} opacity-0 group-hover:opacity-[0.06] rounded-2xl transition-opacity duration-500`} />
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${a.gradient} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>{a.icon}</div>
                <h3 className="text-lg font-bold text-white mb-1">{a.title}</h3>
                <p className="text-sm font-semibold text-cyan-400 mb-3">{a.subtitle}</p>
                <p className="text-sm text-slate-400 leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section >

      {/* ══════════════════ LANGUAGES & STRENGTHS ══════════════════ */}
      < Section id="extra" className="relative py-20 md:py-32 px-6" >
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Strengths */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />Strengths
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">What Defines Me</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "💪", text: "Hard-working" },
                  { icon: "🧠", text: "Quick Learner" },
                  { icon: "👥", text: "Team Leader" },
                  { icon: "🧩", text: "Problem Solver" },
                  { icon: "📚", text: "Willing to Learn" },
                  { icon: "🔍", text: "Detail-Oriented" },
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.06] hover:border-cyan-500/20 transition-all duration-300">
                    <span className="text-2xl">{s.icon}</span>
                    <span className="text-sm font-medium text-slate-300">{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Languages */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />Languages
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">I Communicate In</h3>
              <div className="space-y-4">
                {[
                  { lang: "Marathi", level: "Native", pct: 100, flag: "🇮🇳" },
                  { lang: "Hindi", level: "Fluent", pct: 85, flag: "🇮🇳" },
                  { lang: "English", level: "Working Knowledge", pct: 65, flag: "🇬🇧" },
                ].map((l, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.06] hover:border-blue-500/20 transition-all duration-300">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{l.flag}</span>
                        <span className="text-sm font-semibold text-white">{l.lang}</span>
                      </div>
                      <span className="text-xs font-medium text-blue-400">{l.level}</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000" style={{ width: `${l.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section >

      {/* ══════════════════ CONTACT ══════════════════ */}
      < Section id="contact" className="relative py-20 md:py-32 px-6" >
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />Get In Touch
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
                Let's Build<br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Something Great</span>
              </h2>
              <p className="text-slate-400 mb-10 leading-relaxed">Have a project in mind or looking for a dedicated developer? I'd love to hear from you!</p>
              <div className="space-y-4">
                {[
                  { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, label: "Email", value: "kiran44deshmukh@gmail.com", href: "mailto:kiran44deshmukh@gmail.com" },
                  { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>, label: "Phone", value: "+91 9325822152", href: "tel:+919325822152" },
                  { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>, label: "Location", value: "Sangamner, Maharashtra, India" },
                ].map((item, i) => (
                  <a key={i} href={item.href || "#"} className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.07] hover:border-cyan-500/20 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-300 shrink-0">{item.icon}</div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 mb-0.5">{item.label}</p>
                      <p className="text-sm font-medium text-white group-hover:text-cyan-400 transition-colors truncate">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
              {/* Socials */}
              <div className="flex gap-4 mt-8">
                <a href="https://www.linkedin.com/in/kirandeshmukh44" target="_blank" rel="noopener noreferrer" className="group w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center text-slate-400 hover:bg-cyan-500/10 hover:border-cyan-500/20 hover:text-cyan-400 transition-all duration-300 hover:-translate-y-1" aria-label="LinkedIn">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                </a>
                <a href="https://github.com/kirandeshmukh44" target="_blank" rel="noopener noreferrer" className="group w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center text-slate-400 hover:bg-cyan-500/10 hover:border-cyan-500/20 hover:text-cyan-400 transition-all duration-300 hover:-translate-y-1" aria-label="GitHub">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                </a>
              </div>
            </div>
            <div>
              <form onSubmit={(e) => { e.preventDefault(); alert("Thanks for your message! Kiran will get back to you soon."); }} className="bg-white/[0.03] backdrop-blur-md border border-white/[0.07] rounded-2xl p-6 md:p-8">
                <h3 className="text-xl font-bold text-white mb-6">Send a Message ✉️</h3>
                <div className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                    <input type="text" id="name" className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/[0.07] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all" placeholder="Your Name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                    <input type="email" id="email" className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/[0.07] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all" placeholder="your@email.com" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                    <textarea id="message" rows={4} className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/[0.07] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none" placeholder="Tell me about your project or opportunity..." />
                  </div>
                  <button type="submit" className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Section >

      {/* ── Footer ── */}
      < footer className="relative py-8 px-6 border-t border-white/5" >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Deshmukh Kiran Avinash. All rights reserved.</p>
            <div className="flex gap-6">
              {navLinks.slice(0, 5).map((l) => (
                <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="text-slate-500 hover:text-white text-sm transition-colors">{l.label}</a>
              ))}
            </div>
          </div>
        </div>
      </footer >

      {/* ── Scroll-to-top ── */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:-translate-y-1 transition-all duration-300 ${scrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
        aria-label="Scroll to top"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* ── Global Styles ── */}
      <style>{`

        @keyframes fadeInUp {
          from { opacity:0; transform:translateY(28px) }
          to { opacity:1; transform:translateY(0) }
        }
        @keyframes float {
          0%,100% { transform:translate(0,0) }
          50% { transform:translate(30px,-30px) }
        }


        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; }
        }

        html { scroll-behavior:smooth }

        ::-webkit-scrollbar { width:8px }
        ::-webkit-scrollbar-track { background:#060611 }
        ::-webkit-scrollbar-thumb { background:linear-gradient(to bottom,#06b6d4,#3b82f6); border-radius:999px }
      `}</style >
    </div >
  );
}
