import { useState } from "react";
import "./tab/css/composition.css";
import HomeTab from "./tab/home.jsx";
import AboutTab from "./tab/about.jsx";
import ProjectsTab from "./tab/project.jsx";
import CertiTab from "./tab/certi.jsx";
import ContactTab from "./tab/contact.jsx";

const PROJECT_COUNT = 6;
const CERTI_SECTION_COUNT = 2;

function Composition() {
  const [activeTab, setActiveTab] = useState("home");
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeCertiSectionIndex, setActiveCertiSectionIndex] = useState(0);

  const tabs = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "certi", label: "Certi" },
    { id: "contact", label: "Contact" },
  ];

  const renderContent = () => {
    if (activeTab === "home") {
      return <HomeTab />;
    }

    if (activeTab === "projects") {
      return (
        <ProjectsTab
          activeProjectIndex={activeProjectIndex}
          onPreviousProject={() =>
            setActiveProjectIndex(
              (current) => (current - 1 + PROJECT_COUNT) % PROJECT_COUNT,
            )
          }
          onNextProject={() =>
            setActiveProjectIndex((current) => (current + 1) % PROJECT_COUNT)
          }
        />
      );
    }

    if (activeTab === "about") {
      return <AboutTab />;
    }

    if (activeTab === "certi") {
      return (
        <CertiTab
          activeSectionIndex={activeCertiSectionIndex}
          onPreviousSection={() =>
            setActiveCertiSectionIndex(
              (current) =>
                (current - 1 + CERTI_SECTION_COUNT) % CERTI_SECTION_COUNT,
            )
          }
          onNextSection={() =>
            setActiveCertiSectionIndex(
              (current) => (current + 1) % CERTI_SECTION_COUNT,
            )
          }
        />
      );
    }

    return <ContactTab />;
  };

  const activeTabLabel =
    tabs.find((tab) => tab.id === activeTab)?.label ?? "Home";

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <div className="portfolio-shell">
      <section className="window-frame">
        <header className="topbar">
          <div className="titlebar">
            <div className="window-brand">
              <span className="window-icon" aria-hidden="true" />
              <div>
                <p className="window-title">JUNSEO_PORTFOLIO.EXE</p>
                <p className="window-subtitle"></p>
              </div>
            </div>

            <div className="window-controls" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="menubar" aria-label="메뉴">
            <button type="button">File</button>
            <button type="button">Edit</button>
            <button type="button">View</button>
            <button type="button">Favorites</button>
            <button type="button">Help</button>
          </div>

          <div className="toolbar" aria-label="도구">
            <span className="toolbar-chip">Portfolio</span>
            <span className="toolbar-chip">SAP / SW Highlight</span>
            <span className="toolbar-chip">Resume Mode</span>
          </div>

          <nav className="tabs" aria-label="포트폴리오 탭">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`tab ${activeTab === tab.id ? "is-active" : ""}`}
                onClick={() => handleTabClick(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </header>

        <main key={activeTab} className="page page-enter">
          {renderContent()}
        </main>

        <footer className="statusbar">
          <span>Ready</span>
          <span>{activeTabLabel}</span>
        </footer>
      </section>
    </div>
  );
}

export default Composition;
