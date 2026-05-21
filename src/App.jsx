import { useState } from "react";

// ── color palette ──
const BLUE = {
  50:  "#EFF6FF",
  100: "#DBEAFE",
  200: "#BFDBFE",
  400: "#60A5FA",
  600: "#2563EB",
  700: "#1D4ED8",
  800: "#1E40AF",
  900: "#1E3A8A",
};

// ── initial study plan data ──
const initialPlan = [
  { id: 1, subject: "수학", topic: "미분·적분 기초", date: "2025-06-02", duration: "2시간", status: "완료" },
  { id: 2, subject: "영어", topic: "독해 & 어휘",   date: "2025-06-03", duration: "1시간 30분", status: "진행중" },
  { id: 3, subject: "물리",  topic: "역학 법칙 복습", date: "2025-06-04", duration: "2시간 30분", status: "예정" },
  { id: 4, subject: "한국사", topic: "근현대사 정리", date: "2025-06-05", duration: "1시간", status: "예정" },
  { id: 5, subject: "화학",  topic: "원소 주기율표",  date: "2025-06-06", duration: "2시간", status: "예정" },
];

const STATUS_STYLE = {
  완료:   { bg: "#DCFCE7", color: "#166534", label: "✓ 완료" },
  진행중: { bg: "#FEF9C3", color: "#854D0E", label: "⏳ 진행중" },
  예정:   { bg: BLUE[100],  color: BLUE[800], label: "○ 예정" },
};

// ── feature cards ──
const FEATURES = [
  {
    icon: "📅",
    title: "스마트 일정 관리",
    desc: "AI가 과목별 난이도와 시험 일정을 분석해 최적의 공부 일정을 자동으로 생성해 드립니다.",
  },
  {
    icon: "📊",
    title: "진도 시각화",
    desc: "과목별 학습 진도를 한눈에 확인할 수 있는 차트와 통계를 제공합니다.",
  },
  {
    icon: "🎯",
    title: "목표 설정",
    desc: "단기·장기 학습 목표를 설정하고 달성률을 실시간으로 추적할 수 있습니다.",
  },
  {
    icon: "🔔",
    title: "스마트 알림",
    desc: "학습 시작 전 미리 알림을 보내고, 집중 시간을 기록해 학습 효율을 높여 드립니다.",
  },
];

// ── sub-components ──

function Navbar() {
  return (
    <nav style={{
      background: BLUE[900],
      padding: "0 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "64px",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "24px" }}>📚</span>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: "20px", letterSpacing: "-0.5px" }}>
          AI Study Planner
        </span>
      </div>
      <div style={{ display: "flex", gap: "24px" }}>
        {["홈", "기능", "플랜", "문의"].map((item) => (
          <a
            key={item}
            href="#"
            style={{
              color: BLUE[200],
              textDecoration: "none",
              fontSize: "15px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#fff")}
            onMouseLeave={(e) => (e.target.style.color = BLUE[200])}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{
      background: `linear-gradient(135deg, ${BLUE[900]} 0%, ${BLUE[700]} 60%, ${BLUE[600]} 100%)`,
      color: "#fff",
      padding: "80px 2rem 90px",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* decorative circles */}
      <div style={{
        position: "absolute", top: "-60px", right: "-60px",
        width: "280px", height: "280px", borderRadius: "50%",
        background: "rgba(255,255,255,0.05)",
      }} />
      <div style={{
        position: "absolute", bottom: "-80px", left: "-40px",
        width: "200px", height: "200px", borderRadius: "50%",
        background: "rgba(255,255,255,0.06)",
      }} />

      <div style={{ position: "relative", maxWidth: "680px", margin: "0 auto" }}>
        <div style={{
          display: "inline-block",
          background: "rgba(255,255,255,0.15)",
          border: `1px solid rgba(255,255,255,0.3)`,
          borderRadius: "999px",
          padding: "6px 18px",
          fontSize: "13px",
          marginBottom: "24px",
          letterSpacing: "0.5px",
        }}>
          🎓 대학 과제 관리의 새로운 기준
        </div>

        <h1 style={{
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: 800,
          lineHeight: 1.2,
          marginBottom: "20px",
          letterSpacing: "-1px",
        }}>
          AI로 더 스마트하게<br />공부하세요
        </h1>

        <p style={{
          fontSize: "17px",
          color: BLUE[200],
          lineHeight: 1.7,
          marginBottom: "36px",
        }}>
          인공지능이 당신의 학습 패턴을 분석하고 최적의 공부 계획을 세워 드립니다.<br />
          과제 마감일을 절대 놓치지 마세요.
        </p>

        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <button style={{
            background: "#fff",
            color: BLUE[800],
            border: "none",
            borderRadius: "10px",
            padding: "14px 32px",
            fontSize: "15px",
            fontWeight: 700,
            cursor: "pointer",
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(0,0,0,0.18)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "none"; e.target.style.boxShadow = "none"; }}
          >
            지금 시작하기 →
          </button>
          <button style={{
            background: "transparent",
            color: "#fff",
            border: "2px solid rgba(255,255,255,0.4)",
            borderRadius: "10px",
            padding: "14px 28px",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
          }}>
            데모 보기
          </button>
        </div>

        {/* stats row */}
        <div style={{
          display: "flex",
          gap: "40px",
          justifyContent: "center",
          marginTop: "56px",
          flexWrap: "wrap",
        }}>
          {[["98%", "과제 제출률"], ["2,400+", "활성 사용자"], ["4.9★", "평균 평점"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "28px", fontWeight: 800 }}>{num}</div>
              <div style={{ fontSize: "13px", color: BLUE[300] ?? BLUE[200], marginTop: "4px" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCards() {
  return (
    <section style={{ padding: "72px 2rem", background: "#F8FAFF" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "30px", fontWeight: 800, color: BLUE[900], marginBottom: "12px" }}>
            주요 기능
          </h2>
          <p style={{ color: "#64748B", fontSize: "16px" }}>
            AI Study Planner가 제공하는 핵심 기능들을 살펴보세요
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}>
          {FEATURES.map((f) => (
            <div
              key={f.title}
              style={{
                background: "#fff",
                borderRadius: "16px",
                border: `1px solid ${BLUE[100]}`,
                padding: "28px 24px",
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 12px 32px ${BLUE[100]}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{
                width: "52px", height: "52px",
                background: BLUE[50],
                borderRadius: "14px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "26px",
                marginBottom: "16px",
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: BLUE[900], marginBottom: "8px" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "14px", color: "#64748B", lineHeight: 1.65 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudyPlanTable() {
  const [plan, setPlan] = useState(initialPlan);
  const [filter, setFilter] = useState("전체");

  const filtered = filter === "전체" ? plan : plan.filter((r) => r.status === filter);

  function cycleStatus(id) {
    const order = ["예정", "진행중", "완료"];
    setPlan((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: order[(order.indexOf(r.status) + 1) % 3] }
          : r
      )
    );
  }

  return (
    <section style={{ padding: "72px 2rem", background: "#fff" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "28px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: 800, color: BLUE[900], marginBottom: "6px" }}>
              📋 이번 주 학습 계획
            </h2>
            <p style={{ color: "#64748B", fontSize: "14px" }}>상태 셀을 클릭하면 상태가 변경됩니다</p>
          </div>

          {/* filter buttons */}
          <div style={{ display: "flex", gap: "8px" }}>
            {["전체", "예정", "진행중", "완료"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: `1px solid ${filter === f ? BLUE[600] : BLUE[200]}`,
                  background: filter === f ? BLUE[600] : "#fff",
                  color: filter === f ? "#fff" : BLUE[700],
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: "auto", borderRadius: "16px", border: `1px solid ${BLUE[100]}` }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "560px" }}>
            <thead>
              <tr style={{ background: BLUE[900] }}>
                {["과목", "학습 주제", "날짜", "학습 시간", "상태"].map((h) => (
                  <th key={h} style={{
                    padding: "14px 18px",
                    textAlign: "left",
                    color: BLUE[200],
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => {
                const s = STATUS_STYLE[row.status];
                return (
                  <tr
                    key={row.id}
                    style={{
                      background: i % 2 === 0 ? "#fff" : BLUE[50],
                      borderBottom: `1px solid ${BLUE[100]}`,
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = BLUE[100])}
                    onMouseLeave={(e) => (e.currentTarget.style.background = i % 2 === 0 ? "#fff" : BLUE[50])}
                  >
                    <td style={{ padding: "14px 18px", fontWeight: 700, color: BLUE[900], fontSize: "14px" }}>
                      {row.subject}
                    </td>
                    <td style={{ padding: "14px 18px", color: "#334155", fontSize: "14px" }}>{row.topic}</td>
                    <td style={{ padding: "14px 18px", color: "#64748B", fontSize: "14px" }}>{row.date}</td>
                    <td style={{ padding: "14px 18px", color: "#334155", fontSize: "14px", fontWeight: 600 }}>
                      ⏱ {row.duration}
                    </td>
                    <td style={{ padding: "14px 18px" }}>
                      <span
                        onClick={() => cycleStatus(row.id)}
                        style={{
                          display: "inline-block",
                          background: s.bg,
                          color: s.color,
                          borderRadius: "8px",
                          padding: "5px 12px",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                          userSelect: "none",
                          transition: "opacity 0.15s",
                          whiteSpace: "nowrap",
                        }}
                        title="클릭해서 상태 변경"
                      >
                        {s.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: "32px", textAlign: "center", color: "#94A3B8" }}>
                    해당 상태의 항목이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* progress summary */}
        <div style={{ display: "flex", gap: "16px", marginTop: "24px", flexWrap: "wrap" }}>
          {["완료", "진행중", "예정"].map((status) => {
            const count = plan.filter((r) => r.status === status).length;
            const s = STATUS_STYLE[status];
            return (
              <div key={status} style={{
                flex: "1 1 130px",
                background: s.bg,
                borderRadius: "12px",
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
                <span style={{ fontSize: "13px", color: s.color, fontWeight: 600 }}>{status}</span>
                <span style={{ fontSize: "28px", fontWeight: 800, color: s.color }}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: BLUE[900], color: BLUE[200], padding: "48px 2rem 32px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "32px", marginBottom: "40px" }}>
          <div style={{ maxWidth: "280px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
              <span style={{ fontSize: "22px" }}>📚</span>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: "18px" }}>AI Study Planner</span>
            </div>
            <p style={{ fontSize: "14px", lineHeight: 1.7, color: BLUE[300] ?? BLUE[200] }}>
              인공지능 기반 학습 계획 도우미로 더 스마트하게 공부하고 목표를 달성하세요.
            </p>
          </div>

          {[
            { title: "서비스", links: ["기능 소개", "요금제", "공개 API", "업데이트"] },
            { title: "지원", links: ["자주 묻는 질문", "사용 가이드", "문의하기", "커뮤니티"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 style={{ color: "#fff", fontWeight: 700, marginBottom: "14px", fontSize: "15px" }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" style={{ color: BLUE[300] ?? BLUE[200], textDecoration: "none", fontSize: "14px" }}
                      onMouseEnter={(e) => (e.target.style.color = "#fff")}
                      onMouseLeave={(e) => (e.target.style.color = BLUE[200])}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: `1px solid rgba(255,255,255,0.1)`,
          paddingTop: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <p style={{ fontSize: "13px", color: BLUE[400] ?? BLUE[200] }}>
            © 2025 AI Study Planner. 소프트웨어공학과 20210001 홍길동
          </p>
          <p style={{ fontSize: "13px", color: BLUE[400] ?? BLUE[200] }}>
            개인정보처리방침 · 이용약관
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── main export ──
export default function App() {
  return (
    <div style={{ fontFamily: "'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif", margin: 0 }}>
      <Navbar />
      <Hero />
      <FeatureCards />
      <StudyPlanTable />
      <Footer />
    </div>
  );
}
