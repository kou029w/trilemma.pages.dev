import { useState } from "react";

const DOMAINS = [
  { id: "all", label: "すべて" },
  { id: "philosophy", label: "哲学・論理" },
  { id: "economics", label: "経済・金融" },
  { id: "tech", label: "技術・IT" },
  { id: "society", label: "社会・政治" },
  { id: "business", label: "経営・品質" },
  { id: "environment", label: "環境・科学" },
];

const TRILEMMAS = [
  {
    id: "munchausen", domain: "philosophy",
    name: "ミュンヒハウゼントリレンマ", nameEn: "Münchhausen Trilemma",
    author: "Hans Albert, 1968", color: "oklch(55% 0.15 300)",
    elements: ["無限後退", "循環論法", "独断的停止"],
    subelements: ["Infinite Regress", "Circular Reasoning", "Dogmatic Axiom"],
    desc: "あらゆる命題の証明は3つの不完全な方法のどれかに陥る",
  },
  {
    id: "epicurus", domain: "philosophy",
    name: "悪の問題（エピクロス）", nameEn: "Problem of Evil",
    author: "Epicurus, 〜300 BC", color: "oklch(52% 0.15 278)",
    elements: ["神の全能", "神の全善", "悪の存在"],
    subelements: ["Omnipotence", "Omnibenevolence", "Evil Exists"],
    desc: "全能で全善の神が存在するなら悪はなぜ存在するか",
  },
  {
    id: "cslewis", domain: "philosophy",
    name: "C.S.ルイスのトリレンマ", nameEn: "Lewis's Trilemma",
    author: "C.S. Lewis, 1952", color: "oklch(60% 0.11 285)",
    elements: ["主（Lord）", "狂人（Lunatic）", "詐欺師（Liar）"],
    subelements: ["Divine", "Deluded", "Deceiver"],
    desc: "イエスは神か、狂人か、嘘つきか――3つ以外の選択肢はない",
  },
  {
    id: "nagarjuna", domain: "philosophy",
    name: "ナーガールジュナのトリレンマ", nameEn: "Nāgārjuna's Trilemma",
    author: "Nāgārjuna, 〜150 AD", color: "oklch(45% 0.17 295)",
    elements: ["自己生起", "他者生起", "両者から生起"],
    subelements: ["Self-caused", "Other-caused", "Both"],
    desc: "中観派：いかなるものも固有の実体から生じない（空）",
  },
  {
    id: "free_will", domain: "philosophy",
    name: "自由意志のトリレンマ", nameEn: "Free Will Trilemma",
    author: "Peter van Inwagen（定式化）, 1983", color: "oklch(53% 0.16 292)",
    elements: ["自由意志の存在", "決定論", "両立不可能性"],
    subelements: ["Free Will", "Determinism", "Incompatibilism"],
    desc: "3命題は各々もっともらしいが同時には成立しない。どれを捨てるかでリバタリアニズム・強硬決定論・両立論に分岐する",
  },
  {
    id: "criterion", domain: "philosophy",
    name: "基準の問題", nameEn: "Problem of the Criterion",
    author: "Sextus Empiricus / R. Chisholm, 1973", color: "oklch(57% 0.15 308)",
    elements: ["個別主義", "方法主義", "懐疑主義"],
    subelements: ["Particularism", "Methodism", "Skepticism"],
    desc: "知識の「基準」と「実例」のどちらが先か――正当化の試みは3つの立場のいずれかに行き着く",
  },
  {
    id: "skepticism", domain: "philosophy",
    name: "懐疑論の非整合三つ組", nameEn: "Skeptical Inconsistent Triad",
    author: "Keith DeRose 等, 1995", color: "oklch(50% 0.15 272)",
    elements: ["日常的知識", "閉包原理", "懐疑仮説は排除不能"],
    subelements: ["Ordinary Knowledge", "Epistemic Closure", "Skeptical Hypothesis"],
    desc: "「手があると知っている」「知識は含意で閉じる」「水槽の脳でないとは知り得ない」は同時に成立しない",
  },
  {
    id: "godel", domain: "philosophy",
    name: "不完全性定理のトリレンマ", nameEn: "Gödel's Incompleteness",
    author: "Kurt Gödel, 1931", color: "oklch(46% 0.16 275)",
    elements: ["無矛盾性", "完全性", "帰納的公理化"],
    subelements: ["Consistency", "Completeness", "Recursive Axiomatization"],
    desc: "算術を含む形式体系は無矛盾性・完全性・帰納的公理化可能性の3つを同時に満たせない",
  },
  {
    id: "mental_causation", domain: "philosophy",
    name: "心的因果の排除問題", nameEn: "Causal Exclusion Problem",
    author: "Jaegwon Kim, 1989", color: "oklch(63% 0.1 290)",
    elements: ["心的因果", "因果的閉包", "非還元主義"],
    subelements: ["Mental Causation", "Causal Closure", "Non-reductionism"],
    desc: "心は物理世界に働きかけるか――排除論法により3つの前提は同時に維持できない",
  },
  {
    id: "population_ethics", domain: "philosophy",
    name: "人口倫理のトリレンマ", nameEn: "Mere Addition Paradox",
    author: "Derek Parfit, 1984", color: "oklch(49% 0.17 305)",
    elements: ["いとわしい結論の回避", "単純追加原理", "推移性"],
    subelements: ["Avoid Repugnant Conclusion", "Mere Addition", "Transitivity"],
    desc: "人口倫理：3つの直観的原理を同時に保持すると「いとわしい結論」が導かれる",
  },
  {
    id: "impossible_trinity", domain: "economics",
    name: "国際金融のトリレンマ", nameEn: "Impossible Trinity",
    author: "Mundell & Fleming, 1962", color: "oklch(56% 0.12 160)",
    elements: ["為替安定", "金融政策の独立性", "資本移動の自由"],
    subelements: ["Fixed Exchange Rate", "Monetary Autonomy", "Free Capital Flow"],
    desc: "開放経済で3つの金融政策目標を同時に達成することは不可能",
  },
  {
    id: "rodrik", domain: "economics",
    name: "政治経済のトリレンマ", nameEn: "Rodrik's Trilemma",
    author: "Dani Rodrik, 2000", color: "oklch(62% 0.1 165)",
    elements: ["民主主義", "国家主権", "グローバリゼーション"],
    subelements: ["Democracy", "National Sovereignty", "Globalization"],
    desc: "民主主義・国家主権・経済統合の3つは同時に完全実現できない",
  },
  {
    id: "service_economy", domain: "economics",
    name: "サービス経済のトリレンマ", nameEn: "Baumol's Service Trilemma",
    author: "Iversen & Wren, 1998", color: "oklch(52% 0.13 158)",
    elements: ["所得平等", "雇用拡大", "均衡財政"],
    subelements: ["Income Equality", "Job Growth", "Fiscal Balance"],
    desc: "脱工業化社会で3つの経済目標を同時に実現することはできない",
  },
  {
    id: "holmstrom", domain: "economics",
    name: "Holmströmの定理", nameEn: "Holmström's Theorem",
    author: "Bengt Holmström, 1982", color: "oklch(47% 0.12 162)",
    elements: ["パレート最適", "均衡予算", "ナッシュ均衡"],
    subelements: ["Pareto Optimal", "Budget Balance", "Nash Equilibrium"],
    desc: "エージェント問題：3条件を同時に満たすインセンティブ設計は存在しない",
  },
  {
    id: "uneasy", domain: "economics",
    name: "不安の三角形", nameEn: "Uneasy Triangle",
    author: "The Economist, 1952", color: "oklch(42% 0.11 168)",
    elements: ["物価安定", "完全雇用", "労働組合の自由"],
    subelements: ["Price Stability", "Full Employment", "Free Bargaining"],
    desc: "ケインズが予見した労働・物価・雇用の三すくみ",
  },
  {
    id: "cap", domain: "tech",
    name: "CAP定理", nameEn: "CAP Theorem",
    author: "Eric Brewer, 2000", color: "oklch(60% 0.12 85)",
    elements: ["可用性", "整合性", "分断耐性"],
    subelements: ["Availability", "Consistency", "Partition Tolerance"],
    desc: "分散システムはCAP3要素の全てを同時に保証できない",
  },
  {
    id: "zooko", domain: "tech",
    name: "ズーコの三角形", nameEn: "Zooko's Triangle",
    author: "Zooko Wilcox, 2001", color: "oklch(56% 0.13 75)",
    elements: ["Human-meaningful", "Secure", "Decentralized"],
    subelements: ["人間可読", "安全", "分散"],
    desc: "ネットワーク識別子は3つの性質を同時に持てない",
  },
  {
    id: "blockchain", domain: "tech",
    name: "ブロックチェーントリレンマ", nameEn: "Blockchain Trilemma",
    author: "Vitalik Buterin, 2015", color: "oklch(52% 0.13 65)",
    elements: ["セキュリティ", "スケーラビリティ", "分散性"],
    subelements: ["Security", "Scalability", "Decentralization"],
    desc: "ブロックチェーンは3つの特性を同時に最大化できない",
  },
  {
    id: "privacy_trilemma", domain: "tech",
    name: "プライバシートリレンマ", nameEn: "Privacy-Security-Usability",
    author: "Security Research, 2000s", color: "oklch(47% 0.12 60)",
    elements: ["利便性", "セキュリティ", "プライバシー"],
    subelements: ["Usability", "Security", "Privacy"],
    desc: "システム設計でプライバシー・安全・使いやすさは相互に競合する",
  },
  {
    id: "community", domain: "society",
    name: "オンラインコミュニティ", nameEn: "Online Community Trilemma",
    author: "TeBlunthuis et al. (B.M.Hill), 2022", color: "oklch(56% 0.15 22)",
    elements: ["気の合う仲間", "特定の情報", "大きなオーディエンス"],
    subelements: ["Similar Others", "Specific Information", "Large Audience"],
    desc: "オンラインコミュニティは「気の合う仲間との交流」「特定の情報と議論」「可能な限り大きなオーディエンスからの注目」の3つを同時には提供できない",
  },
  {
    id: "zionism", domain: "society",
    name: "シオニズムのトリレンマ", nameEn: "Zionist Trilemma",
    author: "Aryeh Naor / T.Friedman, 1989", color: "oklch(50% 0.17 27)",
    elements: ["ユダヤ人国家", "民主主義国家", "大イスラエル"],
    subelements: ["Jewish State", "Democratic State", "Greater Israel"],
    desc: "イスラエルは3つの国家目標を同時に完全実現できない",
  },
  {
    id: "zizek", domain: "society",
    name: "ジジェクのトリレンマ", nameEn: "Žižek's Trilemma",
    author: "Slavoj Žižek (引用), ~2000", color: "oklch(44% 0.16 30)",
    elements: ["誠実さ", "知性", "体制への忠誠"],
    subelements: ["Honesty", "Intelligence", "Party Loyalty"],
    desc: "共産主義体制下では3つの美徳のうち2つしか同時に持てない",
  },
  {
    id: "liberal_paradox", domain: "society",
    name: "リベラル・パラドックス", nameEn: "Liberal Paradox",
    author: "Amartya Sen, 1970", color: "oklch(60% 0.14 15)",
    elements: ["最小限の自由", "パレート原理", "定義域の非限定"],
    subelements: ["Minimal Liberty", "Pareto Principle", "Unrestricted Domain"],
    desc: "パレート派リベラルの不可能性：個人の自由の尊重とパレート原理は両立できない",
  },
  {
    id: "deliberative_democracy", domain: "society",
    name: "熟議民主主義のトリレンマ", nameEn: "Fishkin's Trilemma",
    author: "James Fishkin, 2009", color: "oklch(48% 0.17 12)",
    elements: ["熟議", "大衆参加", "政治的平等"],
    subelements: ["Deliberation", "Mass Participation", "Political Equality"],
    desc: "民主的改革は熟議の質・大衆の参加・政治的平等の3つを同時に実現できない",
  },
  {
    id: "radbruch", domain: "society",
    name: "法理念のアンチノミー", nameEn: "Radbruch's Antinomy",
    author: "Gustav Radbruch, 1932", color: "oklch(53% 0.18 8)",
    elements: ["正義", "法的安定性", "合目的性"],
    subelements: ["Justice", "Legal Certainty", "Purposiveness"],
    desc: "法の理念たる3価値は相互に緊張関係にあり、同時には完全に満たせない",
  },
  {
    id: "social_theory", domain: "society",
    name: "社会科学理論のトリレンマ", nameEn: "Thorngate's Trade-off",
    author: "Warren Thorngate, 1976", color: "oklch(65% 0.1 18)",
    elements: ["正確性", "単純性", "一般性"],
    subelements: ["Accuracy", "Simplicity", "Generality"],
    desc: "社会行動の理論は一般性・正確性・単純性の3つを同時に備えることができない",
  },
  {
    id: "iron_triangle", domain: "business",
    name: "プロジェクト管理の鉄の三角形", nameEn: "Iron Triangle",
    author: "Martin Barnes, 1969", color: "oklch(58% 0.15 50)",
    elements: ["品質", "コスト", "スケジュール"],
    subelements: ["Scope/Quality", "Cost", "Time"],
    desc: "早く・安く・良いものは同時に実現できない。プロジェクト管理の根本的制約",
  },
  {
    id: "environment", domain: "environment",
    name: "環境問題のトリレンマ", nameEn: "Environmental Trilemma",
    author: "環境経済学", color: "oklch(56% 0.13 150)",
    elements: ["環境保全", "エネルギー確保", "経済発展"],
    subelements: ["Environmental Protection", "Energy Security", "Economic Growth"],
    desc: "経済成長・エネルギー・環境の3つを同時に最大化することはできない",
  },
  {
    id: "energy_trilemma", domain: "environment",
    name: "エネルギートリレンマ", nameEn: "Energy Trilemma",
    author: "世界エネルギー会議（WEC）, 2010", color: "oklch(63% 0.1 152)",
    elements: ["エネルギー安全保障", "エネルギー公平性", "環境持続可能性"],
    subelements: ["Energy Security", "Energy Equity", "Environmental Sustainability"],
    desc: "各国のエネルギー政策は安全保障・公平なアクセス・環境保護を同時に最大化できない",
  },
  {
    id: "healthcare_iron_triangle", domain: "society",
    name: "医療の鉄の三角形", nameEn: "Healthcare Iron Triangle",
    author: "William Kissick, 1994", color: "oklch(58% 0.14 356)",
    elements: ["医療の質", "アクセス", "コスト"],
    subelements: ["Quality", "Access", "Cost"],
    desc: "医療制度は高品質・広いアクセス・低コストを同時に達成できない",
  },
  {
    id: "ai_alignment", domain: "tech",
    name: "AIアライメントのトリレンマ", nameEn: "AI Alignment Trilemma",
    author: "AI安全研究コミュニティ, 2020s", color: "oklch(55% 0.14 255)",
    elements: ["能力", "安全性", "解釈可能性"],
    subelements: ["Capability", "Safety", "Interpretability"],
    desc: "高度なAIシステムは高い能力・安全性・透明性（解釈可能性）を同時に最大化できない",
  },
  {
    id: "electoral_trilemma", domain: "society",
    name: "選挙制度のトリレンマ", nameEn: "Electoral Systems Trilemma",
    author: "比較政治学（Arend Lijphart等）", color: "oklch(55% 0.13 292)",
    elements: ["比例代表性", "地域代表性", "政府安定性"],
    subelements: ["Proportionality", "Geographic Representation", "Government Stability"],
    desc: "選挙制度は比例代表性・地域代表性・政府安定性の3つを同時に最大化できない",
  },
];

// --- Triangle geometry ---
const W = 560, H = 500;
const CX = W / 2, CY = H * 0.58;
const R = 160;
const toRad = (d) => (d * Math.PI) / 180;
// 上→左→右の順（反時計回り）
const vertices = [0, 1, 2].map((i) => ({
  x: CX + R * Math.cos(toRad(-90 - 120 * i)),
  y: CY + R * Math.sin(toRad(-90 - 120 * i)),
}));
const centroid = {
  x: vertices.reduce((s, v) => s + v.x, 0) / 3,
  y: vertices.reduce((s, v) => s + v.y, 0) / 3,
};
const outDir = vertices.map((v) => {
  const dx = v.x - centroid.x, dy = v.y - centroid.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  return { dx: dx / len, dy: dy / len };
});

const DOT_R = 6, DOT_SPACING = 16, COLS = 5;
const DOT_HIT_R = DOT_R + 5;

function getDotPos(vi, idx) {
  const col = idx % COLS;
  const row = Math.floor(idx / COLS);
  const v = vertices[vi];
  const { dx, dy } = outDir[vi];
  const px = -dy, py = dx;
  const rowDist = 28 + row * (DOT_SPACING + 1);
  const colOffset = (col - (COLS - 1) / 2) * DOT_SPACING;
  return {
    cx: v.x + dx * rowDist + px * colOffset,
    cy: v.y + dy * rowDist + py * colOffset,
  };
}

function HoverChip({ vi, t }) {
  const v = vertices[vi];
  const { dx, dy } = outDir[vi];
  const label = t.elements[vi];
  const sub = t.subelements[vi];
  const chipW = Math.max(label.length * 13 + 28, sub.length * 5.5 + 16, 90);
  const chipH = 38;
  const dist = 65;
  const bx = v.x + dx * dist;
  const by = v.y + dy * dist;
  return (
    <g style={{ pointerEvents: "none" }}>
      <line x1={v.x} y1={v.y} x2={bx} y2={by}
        stroke={t.color} strokeWidth="1.5" strokeDasharray="3,5" opacity={0.5} />
      <rect x={bx - chipW / 2} y={by - chipH / 2}
        width={chipW} height={chipH} rx="6"
        fill="white" stroke={t.color} strokeWidth="1.5" />
      <rect x={bx - chipW / 2} y={by - chipH / 2}
        width="4" height={chipH} rx="4" fill={t.color} />
      <text x={bx + 4} y={by - 3} textAnchor="middle"
        fill={t.color} fontSize={label.length > 9 ? "10" : "12"}
        fontWeight="700">{label}</text>
      <text x={bx + 4} y={by + 11} textAnchor="middle"
        fill="var(--color-text-secondary)" fontSize="9">{sub}</text>
    </g>
  );
}

function TriangleViz({ trilemmas, activeId, selectedId, setHovered, onSelect }) {
  const activeT = trilemmas.find((t) => t.id === activeId) || null;
  return (
    <svg className="viz" viewBox={`0 0 ${W} ${H}`}
      style={{ aspectRatio: `${W} / ${H}` }}>
      <polygon points={vertices.map(v => `${v.x},${v.y}`).join(" ")}
        fill="var(--color-surface)" />
      {[0.33, 0.66].map((t, i) => (
        <polygon key={i}
          points={vertices.map(v => ({
            x: centroid.x + (v.x - centroid.x) * t,
            y: centroid.y + (v.y - centroid.y) * t,
          })).map(p => `${p.x},${p.y}`).join(" ")}
          fill="none" stroke="var(--color-border)" strokeWidth="0.8" opacity={0.7} />
      ))}
      <polygon points={vertices.map(v => `${v.x},${v.y}`).join(" ")}
        fill="none" stroke="var(--color-text-disabled)" strokeWidth="1.5" />

      {[0, 1, 2].map((vi) =>
        trilemmas.map((t, ti) => {
          const { cx, cy } = getDotPos(vi, ti);
          const isActive = activeId === t.id;
          const isSelected = selectedId === t.id;
          const isDim = activeId !== null && !isActive;
          return (
            <g key={`${vi}-${t.id}`}
              role="button"
              tabIndex={0}
              aria-label={t.name}
              aria-pressed={isSelected}
              onMouseEnter={() => setHovered(t.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(t.id)}
              onBlur={() => setHovered(null)}
              onClick={() => onSelect(t.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(t.id);
                }
              }}>
              <circle cx={cx} cy={cy} r={DOT_HIT_R} fill="transparent" />
              {isSelected && !isActive && (
                <circle cx={cx} cy={cy} r={DOT_R + 4}
                  fill="none" stroke={t.color} strokeWidth="1" opacity={0.5}
                  style={{ transition: "all 0.15s" }} />
              )}
              <circle cx={cx} cy={cy}
                r={isActive ? DOT_R + 2.5 : DOT_R}
                fill={t.color}
                opacity={isDim ? 0.15 : isActive ? 1 : 0.8}
                stroke={isActive ? "white" : "none"} strokeWidth="1.5"
                style={{ cursor: "pointer", transition: "all 0.15s" }} />
            </g>
          );
        })
      )}

      {activeT && [0, 1, 2].map((vi) => <HoverChip key={vi} vi={vi} t={activeT} />)}

      {vertices.map((v, i) => (
        <circle key={i} cx={v.x} cy={v.y} r="5"
          fill="white" stroke="var(--color-text-disabled)" strokeWidth="2" />
      ))}

      <text x={centroid.x} y={centroid.y - 7} textAnchor="middle"
        fill="var(--color-text-disabled)" fontSize="11" fontFamily="serif"
        fontStyle="italic">Trilemma</text>
      <text x={centroid.x} y={centroid.y + 9} textAnchor="middle"
        fill="var(--color-text-disabled)" fontSize="9">
        {trilemmas.length} selected
      </text>
    </svg>
  );
}

function Card({ t, activeId, selectedId, setHovered, onSelect }) {
  const isActive = activeId === t.id;
  const isSelected = selectedId === t.id;
  const isDim = activeId !== null && !isActive;
  const className = [
    "card",
    isActive && "is-active",
    isSelected && "is-selected",
    isDim && "is-dim",
  ].filter(Boolean).join(" ");
  return (
    <article
      className={className}
      style={{ "--accent": t.color }}
      role="button"
      tabIndex={0}
      aria-label={t.name}
      aria-pressed={isSelected}
      onMouseEnter={() => setHovered(t.id)}
      onMouseLeave={() => setHovered(null)}
      onFocus={() => setHovered(t.id)}
      onBlur={() => setHovered(null)}
      onClick={() => onSelect(t.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(t.id);
        }
      }}>
      <div className="card-head">
        <h2>{t.name}</h2>
        <small>{t.author}</small>
      </div>
      <ul className="tags">
        {t.elements.map((el, i) => (
          <li key={i}>{el}</li>
        ))}
      </ul>
      {isActive && <p className="desc">{t.desc}</p>}
    </article>
  );
}

export default function App() {
  const [domain, setDomain] = useState("all");
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  const activeId = hovered ?? selected;
  const filteredTrilemmas = domain === "all" ? TRILEMMAS : TRILEMMAS.filter(t => t.domain === domain);

  const handleDomainChange = (id) => {
    setDomain(id);
    setHovered(null);
    setSelected(null);
  };

  const handleSelect = (id) => {
    setSelected(prev => prev === id ? null : id);
  };

  return (
    <>
      <header className="site-header">
        <h1>World Trilemma Atlas</h1>
        <p>世界中のトリレンマ {TRILEMMAS.length}選 ― 3つは同時に達成できない</p>
      </header>

      <nav className="domain-nav" aria-label="分野フィルター">
        {DOMAINS.map((d) => {
          const cnt = d.id === "all" ? TRILEMMAS.length
            : TRILEMMAS.filter(t => t.domain === d.id).length;
          return (
            <button key={d.id}
              aria-pressed={domain === d.id}
              onClick={() => handleDomainChange(d.id)}>
              {d.label}
              <span className="count">{cnt}</span>
            </button>
          );
        })}
      </nav>

      <main>
        <p className="hint">
          ドットまたはカードをホバー・クリック → 詳細表示（クリックで固定）
        </p>

        <div className="layout">
          <TriangleViz
            trilemmas={filteredTrilemmas}
            activeId={activeId}
            selectedId={selected}
            setHovered={setHovered}
            onSelect={handleSelect}
          />

          <section className="cards" aria-label="トリレンマ一覧">
            {filteredTrilemmas.map((t) => (
              <Card key={t.id} t={t}
                activeId={activeId}
                selectedId={selected}
                setHovered={setHovered}
                onSelect={handleSelect}
              />
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
