// NURS-6630 Exam Practice — main app
// Three modes: Practice (one at a time + reveal), Quiz (timed batch + grade), Simulator (full exam)

const { useState, useEffect, useMemo, useRef, useCallback } = React;

const STORAGE_KEY = "nurs6630-exam-state";

// ─── localStorage helpers ────────────────────────────────────────
function loadState(examId) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return all[examId] || { answered: {}, wrong: [], flagged: [], completed: false };
  } catch {
    return { answered: {}, wrong: [], flagged: [], completed: false };
  }
}
function saveState(examId, state) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    all[examId] = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {}
}

// ─── Topic dot ──────────────────────────────────────────────────
function TopicTag({ topicId, topics }) {
  const t = topics[topicId];
  if (!t) return null;
  return <span className="topic-tag">{t.label}</span>;
}

// ─── Question card ───────────────────────────────────────────────
function QuestionCard({ q, topics, mode, userAnswer, onAnswer, revealed, onReveal, flagged, onToggleFlag, total }) {
  const isAnswered = userAnswer !== undefined && userAnswer !== null;
  const showFeedback = mode === "practice" ? (revealed || isAnswered) : false;
  const showSimulator = mode === "simulator";

  return (
    <div className="q-card">
      <div className="q-card-head">
        <div className="q-num">
          Question {q.n} <span className="q-total">/ {total}</span>
        </div>
        <div className="q-meta">
          <TopicTag topicId={q.topic} topics={topics} />
          <button
            className={`flag-btn ${flagged ? "active" : ""}`}
            onClick={onToggleFlag}
            title={flagged ? "Unflag" : "Flag for review"}
          >
            {flagged ? "★ Flagged" : "☆ Flag"}
          </button>
        </div>
      </div>

      <div className="q-stem">{q.stem}</div>

      <div className="q-options">
        {q.options.map((opt, i) => {
          const isSelected = userAnswer === i;
          const isCorrect = i === q.correct;
          let cls = "q-option";
          if (isSelected) cls += " selected";
          if (showFeedback && isCorrect) cls += " correct";
          if (showFeedback && isSelected && !isCorrect) cls += " incorrect";
          return (
            <button
              key={i}
              className={cls}
              onClick={() => onAnswer(i)}
              disabled={showFeedback && mode === "practice"}
            >
              <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
              <span className="opt-text">{opt}</span>
              {showFeedback && isCorrect && <span className="opt-mark correct-mark">✓</span>}
              {showFeedback && isSelected && !isCorrect && <span className="opt-mark incorrect-mark">✗</span>}
            </button>
          );
        })}
      </div>

      {/* Practice mode: rationale shown after answer */}
      {mode === "practice" && showFeedback && (
        <div className="q-rationale">
          <div className="rationale-tag">Rationale</div>
          <div className="rationale-body">{q.rationale}</div>
        </div>
      )}

      {/* Practice mode: reveal button if user wants to see without answering */}
      {mode === "practice" && !isAnswered && !revealed && (
        <button className="reveal-btn" onClick={onReveal}>
          Show answer and rationale
        </button>
      )}
    </div>
  );
}

// ─── Practice mode: one at a time with immediate feedback ──────
function PracticeMode({ exam, topics, state, setState, onExit }) {
  const [idx, setIdx] = useState(0);
  const [filterTopic, setFilterTopic] = useState("all");
  const [filterWrong, setFilterWrong] = useState(false);
  const [revealed, setRevealed] = useState({});

  // Filtered question list
  const filtered = useMemo(() => {
    let qs = exam.questions;
    if (filterTopic !== "all") qs = qs.filter(q => q.topic === filterTopic);
    if (filterWrong) qs = qs.filter(q => state.wrong.includes(q.n));
    return qs;
  }, [exam.questions, filterTopic, filterWrong, state.wrong]);

  // Clamp idx to filtered length
  useEffect(() => { if (idx >= filtered.length) setIdx(0); }, [filtered.length, idx]);

  const q = filtered[idx];
  if (!q) {
    return (
      <div className="empty-state">
        <h3>No questions match your filter</h3>
        <button className="btn-primary" onClick={() => { setFilterTopic("all"); setFilterWrong(false); }}>
          Clear filters
        </button>
      </div>
    );
  }

  const userAnswer = state.answered[q.n];
  const onAnswer = (choice) => {
    const correct = choice === q.correct;
    const next = { ...state };
    next.answered = { ...next.answered, [q.n]: choice };
    if (!correct && !next.wrong.includes(q.n)) {
      next.wrong = [...next.wrong, q.n];
    } else if (correct) {
      next.wrong = next.wrong.filter(n => n !== q.n);
    }
    setState(next);
  };

  const onReveal = () => setRevealed(r => ({ ...r, [q.n]: true }));
  const isFlagged = state.flagged.includes(q.n);
  const onToggleFlag = () => {
    const next = { ...state };
    next.flagged = isFlagged ? next.flagged.filter(n => n !== q.n) : [...next.flagged, q.n];
    setState(next);
  };

  const progressPct = filtered.length > 0 ? Math.round(((idx + 1) / filtered.length) * 100) : 0;

  return (
    <div className="practice-mode">
      <div className="mode-bar">
        <button className="btn-ghost" onClick={onExit}>← Back to overview</button>
        <div className="mode-title">Practice Mode</div>
        <div className="mode-progress">
          <span>{idx + 1} of {filtered.length}</span>
          <div className="mini-bar"><div className="mini-fill" style={{ width: progressPct + "%" }}></div></div>
        </div>
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <label>Topic:</label>
          <select value={filterTopic} onChange={e => { setFilterTopic(e.target.value); setIdx(0); }}>
            <option value="all">All topics</option>
            {Object.entries(topics).map(([id, t]) => (
              <option key={id} value={id}>{t.label}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={filterWrong}
              onChange={e => { setFilterWrong(e.target.checked); setIdx(0); }}
            />
            Wrong answers only ({state.wrong.length})
          </label>
        </div>
      </div>

      <QuestionCard
        q={q}
        topics={topics}
        mode="practice"
        userAnswer={userAnswer}
        onAnswer={onAnswer}
        revealed={revealed[q.n]}
        onReveal={onReveal}
        flagged={isFlagged}
        onToggleFlag={onToggleFlag}
        total={filtered.length}
      />

      <div className="nav-buttons">
        <button
          className="btn-ghost"
          onClick={() => setIdx(i => Math.max(0, i - 1))}
          disabled={idx === 0}
        >← Previous</button>
        <button
          className="btn-primary"
          onClick={() => setIdx(i => Math.min(filtered.length - 1, i + 1))}
          disabled={idx >= filtered.length - 1}
        >Next →</button>
      </div>
    </div>
  );
}

// ─── Quiz mode: short timed batch with grading at end ──────────
function QuizMode({ exam, topics, state, setState, onExit }) {
  const [setup, setSetup] = useState({ count: 25, topic: "all", started: false, complete: false });
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState([]);
  const [idx, setIdx] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState([]);

  const start = () => {
    let pool = exam.questions;
    if (setup.topic !== "all") pool = pool.filter(q => q.topic === setup.topic);
    // Shuffle and take N
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(setup.count, shuffled.length));
    setQuizQuestions(selected);
    setAnswers({});
    setFlagged([]);
    setIdx(0);
    setSetup(s => ({ ...s, started: true, complete: false }));
  };

  const submit = () => {
    // Calculate score, update state
    const wrongQs = [];
    quizQuestions.forEach(q => {
      const ans = answers[q.n];
      if (ans !== undefined && ans !== q.correct) wrongQs.push(q.n);
    });
    const next = { ...state };
    next.answered = { ...next.answered, ...answers };
    // Merge wrong list
    wrongQs.forEach(n => {
      if (!next.wrong.includes(n)) next.wrong.push(n);
    });
    // Remove correctly-answered from wrong list
    quizQuestions.forEach(q => {
      if (answers[q.n] === q.correct) {
        next.wrong = next.wrong.filter(n => n !== q.n);
      }
    });
    setState(next);
    setSetup(s => ({ ...s, complete: true }));
  };

  // Setup screen
  if (!setup.started) {
    return (
      <div className="quiz-setup">
        <div className="mode-bar">
          <button className="btn-ghost" onClick={onExit}>← Back to overview</button>
          <div className="mode-title">Quiz Mode</div>
          <div></div>
        </div>

        <div className="setup-card">
          <h2>Configure your quiz</h2>
          <p className="setup-desc">Quiz mode delivers a randomized batch of questions and grades you at the end. Wrong answers are added to your review queue.</p>

          <div className="setup-row">
            <label>Number of questions</label>
            <div className="setup-options">
              {[10, 25, 50].map(n => (
                <button
                  key={n}
                  className={setup.count === n ? "chip active" : "chip"}
                  onClick={() => setSetup(s => ({ ...s, count: n }))}
                >{n}</button>
              ))}
            </div>
          </div>

          <div className="setup-row">
            <label>Topic focus</label>
            <select value={setup.topic} onChange={e => setSetup(s => ({ ...s, topic: e.target.value }))}>
              <option value="all">All topics</option>
              {Object.entries(topics).map(([id, t]) => (
                <option key={id} value={id}>{t.label}</option>
              ))}
            </select>
          </div>

          <button className="btn-primary btn-lg" onClick={start}>Start quiz</button>
        </div>
      </div>
    );
  }

  // Results screen
  if (setup.complete) {
    const correct = quizQuestions.filter(q => answers[q.n] === q.correct).length;
    const incorrect = quizQuestions.filter(q => answers[q.n] !== undefined && answers[q.n] !== q.correct);
    const skipped = quizQuestions.filter(q => answers[q.n] === undefined);
    const score = Math.round((correct / quizQuestions.length) * 100);

    return (
      <div className="quiz-results">
        <div className="mode-bar">
          <button className="btn-ghost" onClick={onExit}>← Back to overview</button>
          <div className="mode-title">Quiz Results</div>
          <div></div>
        </div>

        <div className="results-summary">
          <div className="score-display">
            <div className="score-num">{score}<small>%</small></div>
            <div className="score-label">
              {correct} of {quizQuestions.length} correct
            </div>
          </div>
          <div className="result-stats">
            <div className="stat"><div className="stat-val correct-color">{correct}</div><div className="stat-lbl">Correct</div></div>
            <div className="stat"><div className="stat-val incorrect-color">{incorrect.length}</div><div className="stat-lbl">Incorrect</div></div>
            <div className="stat"><div className="stat-val muted">{skipped.length}</div><div className="stat-lbl">Skipped</div></div>
          </div>
        </div>

        {incorrect.length > 0 && (
          <div className="results-review">
            <h3>Review incorrect answers</h3>
            {incorrect.map(q => (
              <div key={q.n} className="review-card">
                <div className="review-num">Q{q.n}</div>
                <div className="review-body">
                  <div className="review-stem">{q.stem}</div>
                  <div className="review-answers">
                    <div className="review-answer wrong">
                      <span className="answer-label">Your answer:</span> {q.options[answers[q.n]]}
                    </div>
                    <div className="review-answer right">
                      <span className="answer-label">Correct:</span> {q.options[q.correct]}
                    </div>
                  </div>
                  <div className="review-rationale">{q.rationale}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="results-actions">
          <button className="btn-primary" onClick={() => setSetup({ count: 25, topic: "all", started: false, complete: false })}>
            New quiz
          </button>
          <button className="btn-ghost" onClick={onExit}>Back to overview</button>
        </div>
      </div>
    );
  }

  // Active quiz screen
  const q = quizQuestions[idx];
  const isFlagged = flagged.includes(q.n);
  const onToggleFlag = () => setFlagged(f => isFlagged ? f.filter(n => n !== q.n) : [...f, q.n]);
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="quiz-active">
      <div className="mode-bar">
        <button className="btn-ghost" onClick={() => { if (confirm("Exit quiz? Progress will be lost.")) onExit(); }}>← Exit</button>
        <div className="mode-title">Quiz · {idx + 1} of {quizQuestions.length}</div>
        <div className="mode-progress">
          <span>{answeredCount}/{quizQuestions.length} answered</span>
        </div>
      </div>

      <QuestionCard
        q={q}
        topics={topics}
        mode="quiz"
        userAnswer={answers[q.n]}
        onAnswer={(choice) => setAnswers(a => ({ ...a, [q.n]: choice }))}
        flagged={isFlagged}
        onToggleFlag={onToggleFlag}
        total={quizQuestions.length}
      />

      <div className="nav-buttons">
        <button
          className="btn-ghost"
          onClick={() => setIdx(i => Math.max(0, i - 1))}
          disabled={idx === 0}
        >← Previous</button>
        {idx < quizQuestions.length - 1 ? (
          <button className="btn-primary" onClick={() => setIdx(i => i + 1)}>Next →</button>
        ) : (
          <button className="btn-primary submit-btn" onClick={submit}>Submit quiz</button>
        )}
      </div>
    </div>
  );
}

// ─── Simulator: full timed exam ─────────────────────────────────
function SimulatorMode({ exam, topics, state, setState, onExit }) {
  const [phase, setPhase] = useState("intro"); // intro | active | complete
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState([]);
  const [idx, setIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(exam.timeLimit * 60);
  const timerRef = useRef(null);

  // Timer
  useEffect(() => {
    if (phase !== "active") return;
    timerRef.current = setInterval(() => {
      setSecondsLeft(s => {
        if (s <= 1) {
          clearInterval(timerRef.current);
          setPhase("complete");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  const start = () => {
    setAnswers({});
    setFlagged([]);
    setIdx(0);
    setSecondsLeft(exam.timeLimit * 60);
    setPhase("active");
  };

  const submit = () => {
    clearInterval(timerRef.current);
    // Persist to state
    const next = { ...state };
    next.answered = { ...next.answered, ...answers };
    exam.questions.forEach(q => {
      const ans = answers[q.n];
      if (ans !== undefined && ans !== q.correct && !next.wrong.includes(q.n)) {
        next.wrong.push(q.n);
      } else if (ans === q.correct) {
        next.wrong = next.wrong.filter(n => n !== q.n);
      }
    });
    setState(next);
    setPhase("complete");
  };

  // Intro
  if (phase === "intro") {
    return (
      <div className="sim-intro">
        <div className="mode-bar">
          <button className="btn-ghost" onClick={onExit}>← Back to overview</button>
          <div className="mode-title">Exam Simulator</div>
          <div></div>
        </div>

        <div className="setup-card">
          <h2>{exam.title}</h2>
          <p className="setup-desc">{exam.subtitle}</p>

          <div className="sim-details">
            <div className="sim-detail">
              <div className="sim-detail-label">Questions</div>
              <div className="sim-detail-val">{exam.questions.length}</div>
            </div>
            <div className="sim-detail">
              <div className="sim-detail-label">Time limit</div>
              <div className="sim-detail-val">{exam.timeLimit} min</div>
            </div>
            <div className="sim-detail">
              <div className="sim-detail-label">Passing score</div>
              <div className="sim-detail-val">{exam.passingScore}%</div>
            </div>
          </div>

          <div className="sim-rules">
            <strong>Simulator rules</strong>
            <ul>
              <li>Once started, the timer cannot be paused.</li>
              <li>You may navigate between questions freely and flag questions for review.</li>
              <li>No feedback is shown during the exam. Grading happens at submission.</li>
              <li>The exam auto-submits when time runs out.</li>
              <li>Your progress is saved on this device.</li>
            </ul>
          </div>

          <button className="btn-primary btn-lg" onClick={start}>Begin exam</button>
        </div>
      </div>
    );
  }

  // Complete
  if (phase === "complete") {
    const correct = exam.questions.filter(q => answers[q.n] === q.correct).length;
    const incorrect = exam.questions.filter(q => answers[q.n] !== undefined && answers[q.n] !== q.correct);
    const skipped = exam.questions.filter(q => answers[q.n] === undefined);
    const score = Math.round((correct / exam.questions.length) * 100);
    const passed = score >= exam.passingScore;

    // Topic breakdown
    const byTopic = {};
    exam.questions.forEach(q => {
      if (!byTopic[q.topic]) byTopic[q.topic] = { correct: 0, total: 0 };
      byTopic[q.topic].total += 1;
      if (answers[q.n] === q.correct) byTopic[q.topic].correct += 1;
    });

    return (
      <div className="sim-complete">
        <div className="mode-bar">
          <button className="btn-ghost" onClick={onExit}>← Back to overview</button>
          <div className="mode-title">Exam Complete</div>
          <div></div>
        </div>

        <div className="results-summary">
          <div className="score-display">
            <div className={`score-num ${passed ? "passed" : "failed"}`}>{score}<small>%</small></div>
            <div className="score-label">
              {passed ? "Passing score" : `Below ${exam.passingScore}% passing`} · {correct} of {exam.questions.length} correct
            </div>
          </div>
          <div className="result-stats">
            <div className="stat"><div className="stat-val correct-color">{correct}</div><div className="stat-lbl">Correct</div></div>
            <div className="stat"><div className="stat-val incorrect-color">{incorrect.length}</div><div className="stat-lbl">Incorrect</div></div>
            <div className="stat"><div className="stat-val muted">{skipped.length}</div><div className="stat-lbl">Skipped</div></div>
          </div>
        </div>

        <div className="topic-breakdown">
          <h3>Performance by topic</h3>
          {Object.entries(byTopic).sort((a,b) => (a[1].correct/a[1].total) - (b[1].correct/b[1].total)).map(([topicId, stats]) => {
            const pct = Math.round((stats.correct / stats.total) * 100);
            return (
              <div key={topicId} className="topic-row">
                <div className="topic-name">{topics[topicId]?.label || topicId}</div>
                <div className="topic-bar"><div className="topic-fill" style={{ width: pct + "%" }}></div></div>
                <div className="topic-stat">{stats.correct}/{stats.total} <span className="muted">({pct}%)</span></div>
              </div>
            );
          })}
        </div>

        {incorrect.length > 0 && (
          <div className="results-review">
            <h3>Review incorrect answers ({incorrect.length})</h3>
            {incorrect.map(q => (
              <div key={q.n} className="review-card">
                <div className="review-num">Q{q.n}</div>
                <div className="review-body">
                  <div className="review-stem">{q.stem}</div>
                  <div className="review-answers">
                    <div className="review-answer wrong">
                      <span className="answer-label">Your answer:</span> {q.options[answers[q.n]]}
                    </div>
                    <div className="review-answer right">
                      <span className="answer-label">Correct:</span> {q.options[q.correct]}
                    </div>
                  </div>
                  <div className="review-rationale">{q.rationale}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="results-actions">
          <button className="btn-primary" onClick={() => setPhase("intro")}>Retake exam</button>
          <button className="btn-ghost" onClick={onExit}>Back to overview</button>
        </div>
      </div>
    );
  }

  // Active
  const q = exam.questions[idx];
  const isFlagged = flagged.includes(q.n);
  const onToggleFlag = () => setFlagged(f => isFlagged ? f.filter(n => n !== q.n) : [...f, q.n]);
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const answeredCount = Object.keys(answers).length;
  const timerLow = secondsLeft < 300; // 5 minutes

  return (
    <div className="sim-active">
      <div className="sim-topbar">
        <div className="sim-topbar-left">
          <button
            className="btn-ghost"
            onClick={() => { if (confirm("Exit the exam? All progress will be lost.")) onExit(); }}
          >Exit</button>
          <div className="sim-counter">
            Question {idx + 1} of {exam.questions.length}
            <span className="muted"> · {answeredCount} answered · {flagged.length} flagged</span>
          </div>
        </div>
        <div className={`sim-timer ${timerLow ? "low" : ""}`}>
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </div>
      </div>

      <QuestionCard
        q={q}
        topics={topics}
        mode="simulator"
        userAnswer={answers[q.n]}
        onAnswer={(choice) => setAnswers(a => ({ ...a, [q.n]: choice }))}
        flagged={isFlagged}
        onToggleFlag={onToggleFlag}
        total={exam.questions.length}
      />

      <div className="nav-buttons">
        <button
          className="btn-ghost"
          onClick={() => setIdx(i => Math.max(0, i - 1))}
          disabled={idx === 0}
        >← Previous</button>
        {idx < exam.questions.length - 1 ? (
          <button className="btn-primary" onClick={() => setIdx(i => i + 1)}>Next →</button>
        ) : (
          <button className="btn-primary submit-btn" onClick={submit}>Submit exam</button>
        )}
      </div>

      {/* Quick jump grid */}
      <div className="jump-grid">
        <div className="jump-label">Jump to question:</div>
        <div className="jump-buttons">
          {exam.questions.map(qq => {
            const answered = answers[qq.n] !== undefined;
            const fl = flagged.includes(qq.n);
            const current = qq.n === q.n;
            let cls = "jump-btn";
            if (current) cls += " current";
            if (answered) cls += " answered";
            if (fl) cls += " flagged";
            return (
              <button
                key={qq.n}
                className={cls}
                onClick={() => setIdx(exam.questions.findIndex(x => x.n === qq.n))}
              >{qq.n}</button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Coming soon placeholder for final exam ──────────────────────
function ComingSoonExam({ exam, onBack }) {
  return (
    <div className="coming-soon">
      <div className="mode-bar">
        <button className="btn-ghost" onClick={onBack}>← Back</button>
        <div className="mode-title">{exam.title}</div>
        <div></div>
      </div>

      <div className="coming-soon-card">
        <div className="coming-soon-tag">Coming Soon</div>
        <h2>{exam.title}</h2>
        <p>{exam.subtitle}</p>
        <div className="coming-soon-note">
          {exam.comingSoonNote}
        </div>
      </div>
    </div>
  );
}

// ─── Exam overview / dashboard ──────────────────────────────────
function ExamOverview({ examData, currentExam, onSelectExam, onSelectMode, state }) {
  const exam = examData.exams[currentExam];
  if (!exam) return null;

  const stats = {
    answered: Object.keys(state.answered).length,
    total: exam.questions.length,
    wrong: state.wrong.length,
    flagged: state.flagged.length,
  };
  const correctCount = stats.answered - stats.wrong;
  const accuracy = stats.answered > 0 ? Math.round((correctCount / stats.answered) * 100) : 0;

  return (
    <div className="exam-overview">
      <header className="exam-cover">
        <div className="cover-eyebrow">{examData.meta.course}</div>
        <h1>Exam <em>Practice.</em></h1>
        <div className="cover-sub">Active learning for board-style examination.</div>
      </header>

      {/* Exam selector tabs */}
      <div className="exam-tabs">
        {Object.entries(examData.exams).map(([id, e]) => (
          <button
            key={id}
            className={`exam-tab ${currentExam === id ? "active" : ""} ${!e.available ? "disabled" : ""}`}
            onClick={() => onSelectExam(id)}
          >
            <span className="exam-tab-title">{e.title}</span>
            <span className="exam-tab-meta">
              {e.available ? `${e.questions.length} questions` : "Coming soon"}
            </span>
          </button>
        ))}
      </div>

      {exam.available ? (
        <>
          {/* Stats card */}
          <div className="stats-card">
            <div className="stats-grid">
              <div className="stat-block">
                <div className="stat-val">{stats.answered}<span className="stat-of">/{stats.total}</span></div>
                <div className="stat-lbl">Questions answered</div>
              </div>
              <div className="stat-block">
                <div className="stat-val">{accuracy}<small>%</small></div>
                <div className="stat-lbl">Accuracy on attempted</div>
              </div>
              <div className="stat-block">
                <div className="stat-val">{stats.wrong}</div>
                <div className="stat-lbl">In review queue</div>
              </div>
              <div className="stat-block">
                <div className="stat-val">{stats.flagged}</div>
                <div className="stat-lbl">Flagged</div>
              </div>
            </div>
          </div>

          {/* Mode cards */}
          <div className="mode-grid">
            <div className="mode-card practice-card" onClick={() => onSelectMode("practice")}>
              <div className="mode-card-num">01</div>
              <h3>Practice</h3>
              <p>One question at a time. Reveal the answer and rationale immediately. Best for learning.</p>
              <div className="mode-card-meta">
                Filter by topic · Wrong-answer review · No timer
              </div>
              <button className="btn-primary">Start practice →</button>
            </div>

            <div className="mode-card quiz-card" onClick={() => onSelectMode("quiz")}>
              <div className="mode-card-num">02</div>
              <h3>Quiz</h3>
              <p>A short batch — 10, 25, or 50 questions. Grade at the end, review wrong answers. Best for self-assessment.</p>
              <div className="mode-card-meta">
                Randomized · Topic focus · Auto-grading
              </div>
              <button className="btn-primary">Start quiz →</button>
            </div>

            <div className="mode-card sim-card" onClick={() => onSelectMode("simulator")}>
              <div className="mode-card-num">03</div>
              <h3>Simulator</h3>
              <p>Full {exam.questions.length}-question exam with a {exam.timeLimit}-minute timer. Performance breakdown by topic. Best for board prep.</p>
              <div className="mode-card-meta">
                {exam.timeLimit} min · {exam.passingScore}% passing · No feedback during exam
              </div>
              <button className="btn-primary">Begin simulator →</button>
            </div>
          </div>

          {/* Reset link */}
          {stats.answered > 0 && (
            <div className="reset-link">
              <button
                className="btn-ghost btn-sm"
                onClick={() => {
                  if (confirm("Reset all progress for this exam? This cannot be undone.")) {
                    // Caller will handle reset via setState in parent
                    onSelectMode("__reset__");
                  }
                }}
              >Reset all progress</button>
            </div>
          )}
        </>
      ) : (
        <div className="coming-soon-card">
          <div className="coming-soon-tag">Coming Soon</div>
          <p>{exam.comingSoonNote}</p>
        </div>
      )}
    </div>
  );
}

// ─── Main App ───────────────────────────────────────────────────
function ExamApp() {
  const data = window.EXAM_DATA;
  const [currentExam, setCurrentExam] = useState("midterm");
  const [mode, setMode] = useState("overview");
  const [state, setStateFor] = useState(() => loadState(currentExam));

  // Persist state on change
  useEffect(() => { saveState(currentExam, state); }, [currentExam, state]);

  // Load fresh state when switching exams
  useEffect(() => {
    setStateFor(loadState(currentExam));
    setMode("overview");
  }, [currentExam]);

  const exam = data.exams[currentExam];
  const topics = data.topics;

  const handleModeSelect = (m) => {
    if (m === "__reset__") {
      const fresh = { answered: {}, wrong: [], flagged: [], completed: false };
      setStateFor(fresh);
      return;
    }
    setMode(m);
  };

  const onExit = () => setMode("overview");

  return (
    <div className="exam-app">
      {/* Top nav back to portfolio */}
      <nav className="top-nav">
        <a href="index.html" className="top-nav-link">← Portfolio home</a>
        <a href="NURS-6630 Study Guide.html" className="top-nav-link">📖 Study Guide</a>
        <div className="top-nav-spacer"></div>
        <div className="top-nav-brand">
          <strong>NURS-6630C</strong><span className="muted"> · Pearl Graham</span>
        </div>
      </nav>

      {/* Privacy banner — always visible */}
      <div className="privacy-banner">
        <strong>Personal study tool.</strong> This module reproduces course-specific exam content for the author's review only. Not for distribution.
      </div>

      <main className="exam-main">
        {mode === "overview" && (
          <ExamOverview
            examData={data}
            currentExam={currentExam}
            onSelectExam={setCurrentExam}
            onSelectMode={handleModeSelect}
            state={state}
          />
        )}

        {mode !== "overview" && !exam.available && (
          <ComingSoonExam exam={exam} onBack={onExit} />
        )}

        {mode === "practice" && exam.available && (
          <PracticeMode
            exam={exam}
            topics={topics}
            state={state}
            setState={setStateFor}
            onExit={onExit}
          />
        )}

        {mode === "quiz" && exam.available && (
          <QuizMode
            exam={exam}
            topics={topics}
            state={state}
            setState={setStateFor}
            onExit={onExit}
          />
        )}

        {mode === "simulator" && exam.available && (
          <SimulatorMode
            exam={exam}
            topics={topics}
            state={state}
            setState={setStateFor}
            onExit={onExit}
          />
        )}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ExamApp />);
