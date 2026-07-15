import { useEffect, useMemo, useState } from "react";
import {
  Area,
  Priority,
  examFacts,
  flashCards,
  focusTopics,
  practiceQuestions,
  scoreTargets,
  sourceLinks,
  weeklyPlan,
} from "./studyData";

type Tab = "home" | "topics" | "cards" | "quiz" | "sources";
type AreaFilter = "all" | Area;

const areaLabels: Record<Area, string> = {
  strategy: "ストラテジ",
  management: "マネジメント",
  technology: "テクノロジ",
};

const areaHints: Record<Area, string> = {
  strategy: "経営・法務・AI/DX",
  management: "開発・運用・監査",
  technology: "セキュリティ・NW・DB",
};

const priorityLabels: Record<Priority, string> = {
  S: "最優先",
  A: "重要",
  B: "余裕があれば",
};

const tabs: { id: Tab; label: string }[] = [
  { id: "home", label: "今日" },
  { id: "topics", label: "頻出" },
  { id: "cards", label: "暗記" },
  { id: "quiz", label: "演習" },
  { id: "sources", label: "根拠" },
];

const loadStringArray = (key: string) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
};

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [areaFilter, setAreaFilter] = useState<AreaFilter>("all");
  const [doneCards, setDoneCards] = useState<string[]>(() => loadStringArray("it-pass-done-cards"));
  const [openCards, setOpenCards] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem("it-pass-done-cards", JSON.stringify(doneCards));
  }, [doneCards]);

  const visibleCards = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();

    return flashCards.filter((card) => {
      const matchesArea = areaFilter === "all" || card.area === areaFilter;
      const matchesQuery =
        lowerQuery.length === 0 ||
        `${card.term} ${card.answer} ${card.memory}`.toLowerCase().includes(lowerQuery);

      return matchesArea && matchesQuery;
    });
  }, [areaFilter, query]);

  const visibleTopics = useMemo(() => {
    return focusTopics.filter((topic) => areaFilter === "all" || topic.area === areaFilter);
  }, [areaFilter]);

  const visibleQuestions = useMemo(() => {
    return practiceQuestions.filter((question) => areaFilter === "all" || question.area === areaFilter);
  }, [areaFilter]);

  useEffect(() => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
  }, [areaFilter]);

  const currentQuestion = visibleQuestions[questionIndex % visibleQuestions.length];
  const completedRate = Math.round((doneCards.length / flashCards.length) * 100);
  const sRankDone = flashCards.filter((card) => card.priority === "S" && doneCards.includes(card.id)).length;
  const sRankTotal = flashCards.filter((card) => card.priority === "S").length;
  const quizRate = answeredCount === 0 ? 0 : Math.round((correctCount / answeredCount) * 100);

  const toggleDone = (cardId: string) => {
    setDoneCards((current) =>
      current.includes(cardId) ? current.filter((id) => id !== cardId) : [...current, cardId],
    );
  };

  const toggleOpen = (cardId: string) => {
    setOpenCards((current) =>
      current.includes(cardId) ? current.filter((id) => id !== cardId) : [...current, cardId],
    );
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || !currentQuestion) return;
    setSelectedAnswer(index);
    setAnsweredCount((count) => count + 1);
    if (index === currentQuestion.answerIndex) {
      setCorrectCount((count) => count + 1);
    }
  };

  const nextQuestion = () => {
    setQuestionIndex((index) => (index + 1) % visibleQuestions.length);
    setSelectedAnswer(null);
  };

  const resetQuiz = () => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
    setAnsweredCount(0);
  };

  const copyPlan = async () => {
    const text = weeklyPlan
      .map((day) => `${day.day} ${day.title}\n- ${day.tasks.join("\n- ")}`)
      .join("\n\n");

    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero__content">
          <p className="eyebrow">2024/2025公開問題 + 最新シラバス対策</p>
          <h1>
            ITパスポートを
            <span>本気で取りにいく。</span>
          </h1>
          <p className="hero__lead">
            モットーは「バカでも覚えられる」。難しい言葉を、点になる一言まで削って覚えるPWAです。
          </p>
          <div className="hero__actions">
            <button className="primary-button" onClick={() => setActiveTab("cards")}>
              暗記を始める
            </button>
            <button className="ghost-button" onClick={() => setActiveTab("quiz")}>
              すぐ演習する
            </button>
          </div>
        </div>

        <section className="score-card" aria-label="学習状況">
          <div>
            <span className="score-card__label">暗記進捗</span>
            <strong>{completedRate}%</strong>
          </div>
          <div className="progress-track">
            <span style={{ width: `${completedRate}%` }} />
          </div>
          <dl>
            <div>
              <dt>Sランク</dt>
              <dd>
                {sRankDone}/{sRankTotal}
              </dd>
            </div>
            <div>
              <dt>演習正答率</dt>
              <dd>{quizRate}%</dd>
            </div>
          </dl>
        </section>
      </header>

      <nav className="tab-bar" aria-label="メインメニュー">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? "is-active" : ""}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main>
        {activeTab !== "home" && (
          <AreaFilters areaFilter={areaFilter} setAreaFilter={setAreaFilter} />
        )}

        {activeTab === "home" && (
          <section className="home-grid">
            <div className="panel today-panel">
              <p className="section-kicker">最短ルート</p>
              <h2>まずはこの順番で潰す</h2>
              <div className="priority-ladder">
                {focusTopics.slice(0, 4).map((topic, index) => (
                  <button key={topic.id} onClick={() => setActiveTab("topics")}>
                    <span>{index + 1}</span>
                    <strong>{topic.title}</strong>
                    <small>{topic.oneLine}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="panel compact-panel">
              <p className="section-kicker">試験の現実</p>
              <h2>ここだけ覚える</h2>
              <ul className="fact-list">
                {examFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <div className="target-list">
                {scoreTargets.map((target) => (
                  <article key={target.label}>
                    <strong>{target.label}</strong>
                    <span>{target.count}</span>
                    <p>{target.note}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="panel plan-panel">
              <div className="panel-title-row">
                <div>
                  <p className="section-kicker">7日間ロードマップ</p>
                  <h2>迷ったらこれを毎週回す</h2>
                </div>
                <button className="tiny-button" onClick={copyPlan}>
                  {copied ? "コピー済み" : "コピー"}
                </button>
              </div>
              <div className="week-list">
                {weeklyPlan.map((day) => (
                  <article key={day.day}>
                    <span>{day.day}</span>
                    <h3>{day.title}</h3>
                    <p>{day.tasks.join(" / ")}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === "topics" && (
          <section className="topic-grid">
            {visibleTopics.map((topic) => (
              <article className="topic-card panel" key={topic.id}>
                <div className="card-meta">
                  <span className={`priority priority-${topic.priority}`}>{priorityLabels[topic.priority]}</span>
                  <span>{areaLabels[topic.area]}</span>
                </div>
                <h2>{topic.title}</h2>
                <p className="one-line">{topic.oneLine}</p>
                <div className="learn-box">
                  <strong>覚え方</strong>
                  <p>{topic.remember}</p>
                </div>
                <p className="why-now">{topic.whyNow}</p>
                <ul className="trap-list">
                  {topic.traps.map((trap) => (
                    <li key={trap}>{trap}</li>
                  ))}
                </ul>
                <div className="action-strip">{topic.action}</div>
              </article>
            ))}
          </section>
        )}

        {activeTab === "cards" && (
          <section className="panel">
            <div className="panel-title-row">
              <div>
                <p className="section-kicker">暗記カード</p>
                <h2>一言で言えたら勝ち</h2>
              </div>
              <input
                className="search-input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="用語を検索"
                aria-label="用語検索"
              />
            </div>

            <div className="card-grid">
              {visibleCards.map((card) => {
                const isOpen = openCards.includes(card.id);
                const isDone = doneCards.includes(card.id);

                return (
                  <article className={`flash-card ${isDone ? "is-done" : ""}`} key={card.id}>
                    <div className="card-meta">
                      <span className={`priority priority-${card.priority}`}>
                        {priorityLabels[card.priority]}
                      </span>
                      <span>{areaLabels[card.area]}</span>
                    </div>
                    <h3>{card.term}</h3>
                    <button className="reveal-button" onClick={() => toggleOpen(card.id)}>
                      {isOpen ? "隠す" : "答えを見る"}
                    </button>
                    {isOpen && (
                      <div className="answer-box">
                        <p>{card.answer}</p>
                        <strong>{card.memory}</strong>
                      </div>
                    )}
                    <button className="done-button" onClick={() => toggleDone(card.id)}>
                      {isDone ? "覚えた済み" : "覚えたにする"}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === "quiz" && currentQuestion && (
          <section className="quiz-layout">
            <article className="panel quiz-panel">
              <div className="quiz-headline">
                <div>
                  <p className="section-kicker">100問演習</p>
                  <h2>本番と同じ問題数で回す</h2>
                </div>
                <button className="tiny-button" onClick={resetQuiz}>
                  スコアリセット
                </button>
              </div>
              <div className="card-meta">
                <span>{areaLabels[currentQuestion.area]}</span>
                <span>
                  {questionIndex + 1}/{visibleQuestions.length}
                </span>
              </div>
              <h2 className="question-title">{currentQuestion.prompt}</h2>
              <div className="option-list">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = selectedAnswer !== null && index === currentQuestion.answerIndex;
                  const isWrong = isSelected && !isCorrect;

                  return (
                    <button
                      key={option}
                      className={`${isCorrect ? "is-correct" : ""} ${isWrong ? "is-wrong" : ""}`}
                      onClick={() => handleAnswer(index)}
                      disabled={selectedAnswer !== null}
                    >
                      <span>{["ア", "イ", "ウ", "エ"][index]}</span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="explanation">
                  <strong>
                    {selectedAnswer === currentQuestion.answerIndex ? "正解。いい感じ。" : "惜しい。ここで覚えればOK。"}
                  </strong>
                  <p>{currentQuestion.explanation}</p>
                  <button className="primary-button" onClick={nextQuestion}>
                    次の問題
                  </button>
                </div>
              )}
            </article>

            <aside className="panel compact-panel">
              <p className="section-kicker">演習スコア</p>
              <h2>{quizRate}%</h2>
              <p>
                {correctCount} / {answeredCount} 正解
              </p>
              <div className="mini-target">
                <strong>{areaFilter === "all" ? "目標: 64問以上 / 100問" : `この分野: ${visibleQuestions.length}問`}</strong>
                <span>本番は100問中92問が評価対象。IRT方式なので、正解数はあくまで目安です。</span>
              </div>
              <p className="muted">
                間違いは才能不足ではなく、まだカード化されていないだけ。解説を1行で言えるまで戻れば取れます。
              </p>
            </aside>
          </section>
        )}

        {activeTab === "sources" && (
          <section className="sources-grid">
            <article className="panel">
              <p className="section-kicker">根拠</p>
              <h2>公式情報を必ず確認</h2>
              <p className="muted">
                このアプリは公開問題の傾向とシラバスに基づく対策ページです。実際の問題文に慣れるため、最後は公式PDFも見てください。
              </p>
              <div className="source-list">
                {sourceLinks.map((source) => (
                  <a href={source.url} key={source.url} target="_blank" rel="noreferrer">
                    {source.label}
                  </a>
                ))}
              </div>
            </article>
            <article className="panel compact-panel">
              <p className="section-kicker">公開問題の使い方</p>
              <h2>丸暗記より論点暗記</h2>
              <p>
                ITパスポートはCBT方式で、同じ問題がそのまま出る前提では危険です。だから「今年も出そうなテーマ」を短い言葉で説明できるようにします。
              </p>
            </article>
          </section>
        )}
      </main>
    </div>
  );
}

function AreaFilters({
  areaFilter,
  setAreaFilter,
}: {
  areaFilter: AreaFilter;
  setAreaFilter: (area: AreaFilter) => void;
}) {
  const filters: { id: AreaFilter; label: string; hint: string }[] = [
    { id: "all", label: "全部", hint: "総復習" },
    { id: "strategy", label: areaLabels.strategy, hint: areaHints.strategy },
    { id: "management", label: areaLabels.management, hint: areaHints.management },
    { id: "technology", label: areaLabels.technology, hint: areaHints.technology },
  ];

  return (
    <div className="area-filters" aria-label="分野フィルター">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={areaFilter === filter.id ? "is-active" : ""}
          onClick={() => setAreaFilter(filter.id)}
        >
          <strong>{filter.label}</strong>
          <span>{filter.hint}</span>
        </button>
      ))}
    </div>
  );
}

export default App;
