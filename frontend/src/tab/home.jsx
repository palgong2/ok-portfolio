import profileImage from "../assets/준서정장-home.jpg";
import "./css/home.css";

const careers = [
  {
    company: "(주)코렌스",
    period: "2020. 10. 26 ~ 2021. 02. 01",
  },
  {
    company: "육군 5군단 145정보 1중대 병장 전역",
    period: "2021. 02. 22 ~ 2022. 08. 21",
  },
  {
    company: "(주)이레특장",
    period: "2022. 09. 02 ~ 2022. 11. 22",
  },
  {
    company: "디티케이(주)",
    period: "2022. 12. 12 ~ 2023. 01. 21",
  },
  {
    company: "빅스스프링트리",
    period: "인턴 2025. 01. 02 ~ 2025. 02. 05",
    focus: "SW",
  },
];

function HomeTab() {
  return (
    <section className="panel panel-home">
      <figure className="home-profile">
        <div className="home-profile-inner">
          <img src={profileImage} alt="준서 정장 증명사진" />
        </div>
        <figcaption>JUNSEO / ID PHOTO</figcaption>
      </figure>

      <div className="home-copy">
        <p className="eyebrow">Portfolio</p>
        <h1>OK JUNSEO PROFILE</h1>
        <p className="panel-copy">
          옥준서 전공 <span className="focus-sap">SAP</span> /
          <span className="focus-sw">SW</span> 입니다.
        </p>

        <div className="home-stats">
          <div className="home-stat-box">
            <strong>학점</strong>
            <p>4.47</p>
          </div>
          <div className="home-stat-box">
            <strong>전공</strong>
            <p>
              <span className="focus-sap">SAP</span> / &nbsp;
              <span className="focus-sw">SW</span>
            </p>
          </div>
        </div>

        <section className="career-panel">
          <div className="career-title">Career History</div>
          <ul className="career-list">
            {careers.map((career) => (
              <li key={`${career.company}-${career.period}`}>
                <strong>
                  {career.company}{" "}
                  {career.focus ? (
                    <span
                      className={
                        career.focus === "SAP" ? "focus-sap" : "focus-sw"
                      }
                    >
                      [{career.focus}]
                    </span>
                  ) : null}
                </strong>
                <p>{career.period}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

export default HomeTab;
