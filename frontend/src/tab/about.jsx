import "./css/about.css";

const schoolActivities = [
  {
    period: "2023.03 ~ 2026.02",
    title: "연암공과대학교 전문학사",
  },
  {
    period: "2023.12",
    title: "전공동아리 경진대회 참여",
    details: ["은상 수상"],
  },
  {
    period: "2025.01 ~ 2025.02",
    title: "빅스스프링트리 실습형 인턴",
    details: ["현장 실무 중심 인턴 과정 참여"],
  },
  {
    period: "2025.03 ~ 2026.02",
    title: "ERPRO 동아리장",
    details: ["연암공대 최초 SAP 전공 동아리장"],
  },
  {
    period: "2025.03 ~ Present",
    title: "러닝메이트",
    details: ["공부 및 기술 학습을 돕는 러닝메이트", "현재 러닝메이트장 역임"],
  },
  {
    period: "2025.05",
    title: "연암공대 해커톤 운영진 참여",
  },
  {
    period: "2025.07",
    title: "K해커톤 참여",
    details: ["본선 진출"],
  },
  {
    period: "2025.12",
    title: "전공동아리 경진대회 참여",
    details: ["은상 수상"],
  },
  {
    period: "2026.01.11",
    title: "구름해커톤 참여",
    details: ["최우수상 수상"],
  },
  {
    period: "2026.03 ~ 현재",
    title: "연암공과대학교 전공심화과정",
  },
];

const techStacks = {
  sap: ["ABAP", "Cloud ABAP", "ABAP SQL"],
  sw: ["Java", "JS", "NodeJs", "C#"],
};

function AboutTab() {
  return (
    <section className="panel panel-about">
      <div className="about-header">
        <p className="eyebrow">Profile</p>
        <h2>학교활동 / 기술스택</h2>
        <p className="panel-copy">
          학교활동은 시간순으로 정리했고, 전공과 연결되는 SAP / SW 역량은 별도로
          구분했습니다.
        </p>
      </div>

      <div className="about-grid">
        <section className="retro-box">
          <div className="retro-box-title">학교활동</div>
          <ul className="about-list">
            {schoolActivities.map((activity) => (
              <li key={`${activity.period}-${activity.title}`}>
                <strong>{activity.period}</strong>
                <p>{activity.title}</p>
                {activity.details?.length ? (
                  <span>{activity.details.join(" / ")}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="retro-box">
          <div className="retro-box-title">기술스택</div>
          <div className="stack-groups">
            <div className="stack-row">
              <strong className="focus-sap">SAP</strong>
              <p>{techStacks.sap.join(" / ")}</p>
            </div>
            <div className="stack-row">
              <strong className="focus-sw">SW</strong>
              <p>{techStacks.sw.join(" / ")}</p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export default AboutTab;
