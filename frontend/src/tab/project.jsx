import "./css/project.css";

const projects = [
  {
    key: "triplebot",
    name: "TripleBot",
    period: "2023.03 ~ 2023.06",
    focus: "SW",
    tech: "Python / Discord Bot",
    summary: "Discord Bot을 Python으로 구현한 프로젝트",
    details: [{ text: "전공동아리 경진대회 은상 수상", highlight: true }],
  },
  {
    key: "ufo-system",
    name: "UFO System",
    period: "2024.03 ~ 2024.06",
    focus: "SW",
    tech: "React",
    summary: "축제에서 사용하는 간이 주문 시스템",
    details: [],
  },
  {
    key: "forklift-simulator",
    name: "ForkLiftSimulator",
    period: "2025.01 ~ 2025.02",
    focus: "SW",
    tech: "C# / Unity / VR",
    summary: "VR 기반 지게차 시뮬레이터",
    details: [{ text: "두산중공업과 컨택 진행", highlight: true }],
  },
  {
    key: "blockbuster",
    name: "블록버스터",
    period: "2025.06 ~ 2025.08",
    focus: "SW",
    tech: "Android Studio / Yolo v8",
    summary: "도로 사진 기반 AI 파손 분석 및 신고 자동화 앱",
    details: [
      { text: "도로 사진을 AI로 분석해 파손 유형 자동 판별" },
      { text: "분석 결과를 기반으로 신고서 자동 작성 및 제출" },
      { text: "도로 파손 신고 처리 시간 50% 단축", highlight: true },
      { text: "K-해커톤 본선 진출", highlight: true },
    ],
  },
  {
    key: "corp-spot",
    name: "연암콥스팟",
    period: "2025.09 ~ 2025.12",
    focus: "SW",
    summary: "스마트캠퍼스 민원 접수 및 처리 솔루션",
    tech: "Local LLM / Kakao Map API / Nodejs",
    details: [
      {
        text: "카메라로 민원을 등록하면 담당자에게 GPS 정보와 함께 전달",
      },
      { text: "실시간 댓글 기능 제공" },
      { text: "로컬 LLM 기반 민원 처리 보조 기능 제공" },
      { text: "전공동아리 경진대회 은상 수상", highlight: true },
      {
        text: "스마트캠퍼스 민원접수 및 처리 솔루션 방법 특허출원",
        highlight: true,
      },
    ],
  },
  {
    key: "every-mentor",
    name: "에브리멘토",
    period: "2026.01.11",
    focus: "SW",
    summary: "학교 특강을 위한 강사 연결 웹 서비스",
    tech: "Claude API / Node.js",
    details: [
      { text: "학교가 필요한 특강 내용을 공고로 등록" },
      { text: "강사는 이력서와 전공, 경력, 자격증 정보를 기반으로 지원" },
      { text: "학교 담당자는 점수화된 정보를 받아 더 빠르게 의사결정 가능" },
      { text: "구름해커톤 최우수상", highlight: true },
    ],
  },
];

function ProjectsTab({
  activeProjectIndex = 0,
  onPreviousProject,
  onNextProject,
}) {
  const safeProjectIndex =
    activeProjectIndex >= 0 && activeProjectIndex < projects.length
      ? activeProjectIndex
      : 0;
  const currentProject = projects[safeProjectIndex];

  const handlePreviousProject = () => {
    onPreviousProject?.();
  };

  const handleNextProject = () => {
    onNextProject?.();
  };

  return (
    <section className="panel panel-projects">
      <div className="project-header">
        <p className="eyebrow">Projects</p>
        <h2>프로젝트 이력</h2>
        <p className="panel-copy">
          한 섹션에 한 프로젝트씩 표시하고, 주요 성과는 강조해서 보이도록
          구성했습니다.
        </p>
      </div>

      <div className="project-carousel">
        <button
          type="button"
          className="project-arrow project-arrow-left"
          onClick={handlePreviousProject}
          aria-label="이전 프로젝트"
        >
          <span aria-hidden="true">‹</span>
        </button>

        <section className="project-stage">
          <div
            className="project-content section-enter"
            key={currentProject.key}
          >
            <div className="project-section-header">
              <p className="project-period">{currentProject.period}</p>
              <div className="project-section-meta">
                <p className="eyebrow">Project {safeProjectIndex + 1}</p>
                <h3>{currentProject.name}</h3>
                {currentProject.tech ? (
                  <p className="project-tech project-tech-top">
                    기술:{" "}
                    <span className="focus-sw">{currentProject.tech}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <article className="project-card">
              <div className="project-card-titlebar">
                <strong>{currentProject.name}</strong>
                <span
                  className={
                    currentProject.focus === "SAP" ? "focus-sap" : "focus-sw"
                  }
                >
                  {currentProject.focus}
                </span>
              </div>

              <div className="project-card-body">
                <p className="project-summary">{currentProject.summary}</p>

                <ul className="project-detail-list">
                  {currentProject.details.map((detail) => (
                    <li
                      key={detail.text}
                      className={
                        detail.highlight ? "project-detail-highlight" : ""
                      }
                    >
                      {detail.text}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </section>

        <button
          type="button"
          className="project-arrow project-arrow-right"
          onClick={handleNextProject}
          aria-label="다음 프로젝트"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </section>
  );
}

export default ProjectsTab;
