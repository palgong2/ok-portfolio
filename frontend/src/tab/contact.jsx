import githubIcon from "../assets/깃허브.png";
import mailIcon from "../assets/메일.png";
import instagramIcon from "../assets/인스타.png";
import "./css/contact.css";

function ContactTab() {
  return (
    <section className="panel panel-contact">
      <div className="contact-header">
        <p className="eyebrow">Contact</p>
        <h2>연락하기</h2>
        <p className="panel-copy">
          메일, GitHub, Instagram으로 바로 연결할 수 있습니다.
        </p>
      </div>

      <div className="contact-links">
        <a
          className="contact-card"
          href="mailto:wnstj020517@naver.com"
          aria-label="이메일 보내기"
        >
          <img src={mailIcon} alt="" />
          <div>
            <strong>Mail</strong>
            <p>wnstj020517@naver.com</p>
          </div>
        </a>

        <a
          className="contact-card"
          href="https://github.com/palgong2"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub 열기"
        >
          <img src={githubIcon} alt="" />
          <div>
            <strong>GitHub</strong>
            <p>github.com/palgong2</p>
          </div>
        </a>

        <div className="contact-card contact-card-static" aria-label="인스타그램 아이디">
          <img src={instagramIcon} alt="" />
          <div>
            <strong>Instagram</strong>
            <p>0.o3o.k</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactTab;
