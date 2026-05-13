// NURS-6630 Study Guide — main app

const { useState, useEffect, useMemo, useRef, useCallback } = React;

// ---- Markdown-lite: **bold** + line breaks
function md(text) {
  if (!text) return null;
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return <strong key={i}>{p.slice(2, -2)}</strong>;
    }
    // line breaks
    const lines = p.split("\n\n");
    return lines.map((l, j) => (
      <React.Fragment key={i + "_" + j}>
        {j > 0 && <><br/><br/></>}
        {l}
      </React.Fragment>
    ));
  });
}

// Highlight search matches in plain text
function highlight(node, query) {
  if (!query || query.length < 2) return node;
  if (typeof node === "string") {
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    const parts = node.split(re);
    return parts.map((p, i) =>
      re.test(p) ? <mark key={i} className="hl">{p}</mark> : p
    );
  }
  return node;
}

// Apply md() then highlight string segments
function richText(text, query) {
  if (!text) return null;
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return <strong key={i}>{highlight(p.slice(2, -2), query)}</strong>;
    }
    const lines = p.split("\n\n");
    return lines.map((l, j) => (
      <React.Fragment key={i + "_" + j}>
        {j > 0 && <><br/><br/></>}
        {highlight(l, query)}
      </React.Fragment>
    ));
  });
}

function Cover({ meta }) {
  return (
    <header className="cover">
      <div className="cover-eyebrow">NURS-6630C · Psychopharmacology</div>
      <h1>Psychopharmacology, <em>condensed.</em></h1>
      <div className="cover-sub">A working reference for PMHNP practice.</div>
      <dl className="cover-meta">
        <div><dt>Author</dt><dd>{meta.author}</dd></div>
        <div><dt>Program</dt><dd>{meta.program}</dd></div>
        <div><dt>Instructor</dt><dd>{meta.instructor}</dd></div>
        <div><dt>Date</dt><dd>{meta.date}</dd></div>
      </dl>
    </header>
  );
}

function Table({ block, query }) {
  const [revealed, setRevealed] = useState({});
  const onReveal = (r, c) => setRevealed(s => ({ ...s, [r + ":" + c]: true }));

  return (
    <div className="tbl-wrap">
      {block.caption && <div className="tbl-cap">{block.caption}</div>}
      <table>
        <thead>
          <tr>{block.head.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => {
                const isFirst = c === 0;
                const cls = !isFirst && revealed[r + ":" + c] ? "revealed" : "";
                return (
                  <td
                    key={c}
                    className={cls}
                    onClick={isFirst ? undefined : () => onReveal(r, c)}
                  >
                    <span>{richText(cell, query)}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Callout({ block, query }) {
  return (
    <div className={`callout ${block.kind}`}>
      <div className="callout-tag">{block.tag}</div>
      <div className="callout-body">{richText(block.text, query)}</div>
    </div>
  );
}

function Mnemonic({ block, query }) {
  return (
    <div className="callout mnemonic">
      <div className="callout-tag">{block.word} — {block.subtitle}</div>
      <div className="mnemonic-grid">
        {block.letters.map(([l, t], i) => (
          <div key={i} className="mnemonic-letter">
            <strong>{l}</strong>
            <span>{highlight(t, query)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Section({ section, query, reviewed, onToggleReview }) {
  const isReviewed = !!reviewed[section.id];

  return (
    <section id={section.id} className="section" data-section={section.id}>
      <div className="section-head">
        <div className="section-num">§ {section.num}</div>
        <div className="section-title-wrap">
          <h2>{highlight(section.title, query)}</h2>
          {section.intro && <p className="section-intro">{highlight(section.intro, query)}</p>}
        </div>
        {section.id !== "refs" && (
          <button
            className={`review-btn ${isReviewed ? "done" : ""}`}
            onClick={() => onToggleReview(section.id)}
          >
            <span className="review-dot"></span>
            {isReviewed ? "Reviewed" : "Mark reviewed"}
          </button>
        )}
      </div>

      {section.blocks.map((b, i) => {
        if (b.type === "p") return <p key={i}>{richText(b.text, query)}</p>;
        if (b.type === "h3") return <h3 key={i}>{highlight(b.text, query)}</h3>;
        if (b.type === "table") return <Table key={i} block={b} query={query} />;
        if (b.type === "callout") return <Callout key={i} block={b} query={query} />;
        if (b.type === "mnemonic") return <Mnemonic key={i} block={b} query={query} />;
        if (b.type === "list") return (
          <ul key={i} className="bullets">
            {b.items.map((it, j) => <li key={j}>{richText(it, query)}</li>)}
          </ul>
        );
        if (b.type === "refs") return (
          <div key={i} className="refs">
            {b.items.map((r, j) => <p key={j}>{r}</p>)}
          </div>
        );
        return null;
      })}
    </section>
  );
}

function Sidebar({ sections, activeId, reviewed, onJump, progressPct }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu when jumping to a section
  const handleJump = (id) => {
    onJump(id);
    setMobileOpen(false);
  };

  return (
    <aside className={`sidebar ${mobileOpen ? "expanded" : ""}`}>
      <div className="brand">NURS-6630C</div>
      <div className="brand-sub">Psychopharmacology · PMHNP</div>
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen(v => !v)}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
      >
        {mobileOpen ? "Close" : "Menu"}
      </button>
      <div className="author">
        <strong>Pearl Graham</strong><br />
        Walden University<br />
        Dr. Gryzenia · May 2026
      </div>

      <div className="progress">
        <div className="progress-label">Review progress</div>
        <div className="progress-num">{progressPct}<small>%</small></div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: progressPct + "%" }}></div>
        </div>
      </div>

      <nav className="toc">
        <div className="toc-label">Contents</div>
        {sections.map(s => (
          <div
            key={s.id}
            className={`toc-item ${activeId === s.id ? "active" : ""}`}
            onClick={() => handleJump(s.id)}
          >
            <span className="toc-num">{s.num}</span>
            <span className="toc-name">{s.title}</span>
            {s.id !== "refs" && (
              <span className={`toc-check ${reviewed[s.id] ? "done" : ""}`}></span>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

function App() {
  const data = window.GUIDE_DATA;
  const [query, setQuery] = useState("");
  const [quizMode, setQuizMode] = useState(false);
  const [activeId, setActiveId] = useState(data.sections[0].id);
  const [scrolled, setScrolled] = useState(false);
  const [reviewed, setReviewed] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nurs6630-reviewed") || "{}"); }
    catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem("nurs6630-reviewed", JSON.stringify(reviewed));
  }, [reviewed]);

  const toggleReview = useCallback((id) => {
    setReviewed(s => ({ ...s, [id]: !s[id] }));
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // Topbar shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard: / focuses search
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        document.querySelector(".search input").focus();
      }
      if (e.key === "Escape") setQuery("");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const jump = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 88, behavior: "smooth" });
  };

  // Filter: which sections match the query
  const visibleSections = useMemo(() => {
    if (!query || query.length < 2) return data.sections.map(s => s.id);
    const q = query.toLowerCase();
    return data.sections.filter(s => {
      const hay = JSON.stringify(s).toLowerCase();
      return hay.includes(q);
    }).map(s => s.id);
  }, [query, data.sections]);

  // Progress %
  const reviewedCount = useMemo(() => {
    return data.sections.filter(s => s.id !== "refs" && reviewed[s.id]).length;
  }, [reviewed, data.sections]);
  const totalReviewable = data.sections.filter(s => s.id !== "refs").length;
  const progressPct = Math.round((reviewedCount / totalReviewable) * 100);

  return (
    <div className="app" data-quiz={quizMode ? "on" : "off"}>
      <Sidebar
        sections={data.sections}
        activeId={activeId}
        reviewed={reviewed}
        onJump={jump}
        progressPct={progressPct}
      />
      <main className="main">
        <div className={`topbar ${scrolled ? "scrolled" : ""}`}>
          <div className="search">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Search drugs, side effects, interactions…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <span className="kbd">/</span>
          </div>
          <div className="mode-toggle">
            <button
              className={!quizMode ? "active" : ""}
              onClick={() => setQuizMode(false)}
            >Read</button>
            <button
              className={quizMode ? "active" : ""}
              onClick={() => setQuizMode(true)}
            >Quiz</button>
          </div>
        </div>

        <Cover meta={data.meta} />

        {/* Intro */}
        <section className="section" id="intro">
          <div className="section-head">
            <div className="section-num">§ 00</div>
            <div className="section-title-wrap">
              <h2>How to use this guide</h2>
              <p className="section-intro">{highlight(data.intro[0], query)}</p>
            </div>
          </div>
          <p>{richText(data.intro[1], query)}</p>
          <div className="callout pearl">
            <div className="callout-tag">Three ways to study with this</div>
            <div className="callout-body">
              <strong>Read mode</strong> shows everything. <strong>Quiz mode</strong> blurs definition columns — tap any cell to reveal. <strong>Mark sections reviewed</strong> as you finish them; your progress is saved on this device. Press <span className="pill">/</span> any time to search.
            </div>
          </div>
        </section>

        {data.sections.map(s => (
          <div key={s.id} className={visibleSections.includes(s.id) ? "" : "hidden"}>
            <Section
              section={s}
              query={query}
              reviewed={reviewed}
              onToggleReview={toggleReview}
            />
          </div>
        ))}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
