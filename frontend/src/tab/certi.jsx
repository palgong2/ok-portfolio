import { useEffect, useRef, useState } from "react";
import majorImage from "../assets/정처산기.jpg";
import functionImage from "../assets/정보처리기능사.jpg";
import sqlDImage from "../assets/SQLD.jpg";
import millingImage from "../assets/밀링.jpg";
import latheImage from "../assets/선반.jpg";
import maintenanceImage from "../assets/설비보전.jpg";
import automationImage from "../assets/자동화설비.jpg";
import electricianImage from "../assets/전기기능사.jpg";
import electronicsImage from "../assets/전자기능사.jpg";
import "./css/certi.css";

const ROTATE_RESET = "perspective(350px) rotateY(0deg) rotateX(0deg)";
const MODAL_TRANSITION_MS = 340;

const sections = [
  {
    key: "major",
    eyebrow: "Major",
    title: "전공자격증",
    sectionKey: "전공",
    description: "SAP / SW 관련 자격증을 확인할 수 있습니다.",
    cards: [
      {
        id: "major-1",
        title: "정보처리산업기사",
        summary: "전공 자격증",
        image: majorImage,
        focus: "SW",
      },
      {
        id: "major-2",
        title: "정보처리기능사",
        summary: "전공 자격증",
        image: functionImage,
        focus: "SW",
      },
      {
        id: "major-3",
        title: "SQLD",
        summary: "전공 자격증",
        image: sqlDImage,
        focus: "SW",
      },
      {
        id: "major-4",
        title: "정보처리기사",
        summary: "예정",
        isPlanned: true,
        focus: "SW",
      },
      {
        id: "major-5",
        title: "Cloud ABAPD",
        summary: "예정",
        isPlanned: true,
        focus: "SAP",
      },
      {
        id: "major-6",
        title: "PP자격증",
        summary: "예정",
        isPlanned: true,
        focus: "SAP",
      },
    ],
  },
  {
    key: "non-major",
    eyebrow: "Non-major",
    title: "비전공자격증",
    sectionKey: "비전공",
    description: "비전공 자격증도 확인할 수 있습니다.",
    cards: [
      {
        id: "non-major-1",
        title: "컴퓨터응용밀링기능사",
        summary: "비전공 자격증",
        image: millingImage,
      },
      {
        id: "non-major-2",
        title: "컴퓨터응용선반기능사",
        summary: "비전공 자격증",
        image: latheImage,
      },
      {
        id: "non-major-3",
        title: "설비보전기능사",
        summary: "비전공 자격증",
        image: maintenanceImage,
      },
      {
        id: "non-major-4",
        title: "자동화설비기능사",
        summary: "비전공 자격증",
        image: automationImage,
      },
      {
        id: "non-major-5",
        title: "전기기능사",
        summary: "비전공 자격증",
        image: electricianImage,
      },
      {
        id: "non-major-6",
        title: "전자기능사",
        summary: "비전공 자격증",
        image: electronicsImage,
      },
    ],
  },
];

function CertiTab({
  activeSectionIndex = 0,
  onPreviousSection,
  onNextSection,
}) {
  const cardRefs = useRef({});
  const overlayRefs = useRef({});
  const modalCardRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lastFocusedCardRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [previewRect, setPreviewRect] = useState(null);
  const [activeCard, setActiveCard] = useState(null);
  const safeSectionIndex =
    activeSectionIndex >= 0 && activeSectionIndex < sections.length
      ? activeSectionIndex
      : 0;
  const currentSection = sections[safeSectionIndex];
  const useCompactGrid = currentSection.cards.length > 3;

  const closePreview = () => {
    setIsExpanded(false);

    if (modalCardRef.current) {
      modalCardRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }

    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = window.setTimeout(() => {
      setActiveCard(null);
      setPreviewRect(null);
      lastFocusedCardRef.current?.focus();
      closeTimerRef.current = null;
    }, MODAL_TRANSITION_MS);
  };

  useEffect(() => {
    if (!activeCard) {
      document.body.style.overflow = "";
      return undefined;
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closePreview();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeCard]);

  useEffect(
    () => () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );

  const resetCardTransform = (cardId) => {
    const container = cardRefs.current[cardId];
    const overlay = overlayRefs.current[cardId];

    if (container) {
      container.style.transform = ROTATE_RESET;
    }

    if (overlay) {
      overlay.style.opacity = "0";
    }
  };

  const handleMouseMove = (cardId) => (event) => {
    if (isExpanded && activeCard?.id === cardId) {
      return;
    }

    const container = cardRefs.current[cardId];
    const overlay = overlayRefs.current[cardId];

    if (!container || !overlay) {
      return;
    }

    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = (-1 / 5) * x + 20;
    const rotateX = (4 / 30) * y - 20;
    const backgroundOffset = `${x / 5 + y / 5}px ${x / 5 + y / 5}px`;

    overlay.style.backgroundPosition = backgroundOffset;
    overlay.style.opacity = "1";
    container.style.transform = `perspective(350px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
  };

  const handleMouseLeave = (cardId) => () => {
    if (isExpanded && activeCard?.id === cardId) {
      return;
    }

    resetCardTransform(cardId);
  };

  const openPreview = (card) => () => {
    const container = cardRefs.current[card.id];

    if (!container) {
      return;
    }

    lastFocusedCardRef.current = container;
    resetCardTransform(card.id);

    window.requestAnimationFrame(() => {
      const rect = container.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const targetWidth =
        viewportWidth <= 860 ? Math.min(viewportWidth * 0.86, 380) : 460;
      const targetHeight = targetWidth * (310 / 220);

      setActiveCard(card);
      setPreviewRect({
        startLeft: rect.left,
        startTop: rect.top,
        startWidth: rect.width,
        startHeight: rect.height,
        endLeft: (viewportWidth - targetWidth) / 2,
        endTop: (viewportHeight - targetHeight) / 2,
        endWidth: targetWidth,
        endHeight: targetHeight,
      });
      setIsExpanded(false);

      window.requestAnimationFrame(() => {
        setIsExpanded(true);
      });
    });
  };

  const handleExpandedMouseMove = (event) => {
    const card = modalCardRef.current;

    if (!card || !isExpanded) {
      return;
    }

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = (x / rect.width - 0.5) * 18;
    const rotateX = -((y / rect.height - 0.5) * 18);

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleExpandedMouseLeave = () => {
    if (modalCardRef.current) {
      modalCardRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  };

  const handlePreviousSection = () => {
    onPreviousSection?.();
  };

  const handleNextSection = () => {
    onNextSection?.();
  };

  const renderCertificateCard = (certificate, sectionKey) =>
    certificate.image ? (
      <button
        key={certificate.id}
        type="button"
        className="certificate-card"
        ref={(element) => {
          if (element) {
            cardRefs.current[certificate.id] = element;
            return;
          }

          delete cardRefs.current[certificate.id];
        }}
        onMouseMove={handleMouseMove(certificate.id)}
        onMouseLeave={handleMouseLeave(certificate.id)}
        onClick={openPreview(certificate)}
        aria-label={`${certificate.title} 상세 보기`}
      >
        <div
          className="certificate-card-overlay"
          ref={(element) => {
            if (element) {
              overlayRefs.current[certificate.id] = element;
              return;
            }

            delete overlayRefs.current[certificate.id];
          }}
        />
        <img
          className="certificate-card-image"
          src={certificate.image}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="certificate-card-meta">
          <p className="certificate-card-section">{sectionKey}</p>
          {certificate.focus ? (
            <strong
              className={`certificate-card-focus ${
                certificate.focus === "SAP" ? "focus-sap" : "focus-sw"
              }`}
            >
              {certificate.focus}
            </strong>
          ) : null}
          <h3>{certificate.title}</h3>
          <p>{certificate.summary}</p>
        </div>
      </button>
    ) : (
      <article
        key={certificate.id}
        className="certificate-card certificate-card-planned"
        aria-label={`${certificate.title} ${certificate.summary}`}
      >
        <div className="certificate-card-planned-body">
          <p className="certificate-card-section">{sectionKey}</p>
          {certificate.focus ? (
            <strong
              className={`certificate-card-focus ${
                certificate.focus === "SAP" ? "focus-sap" : "focus-sw"
              }`}
            >
              {certificate.focus}
            </strong>
          ) : null}
          <strong className="certificate-card-planned-badge">
            {certificate.summary}
          </strong>
          <h3>{certificate.title}</h3>
          <p>취득 예정 자격증</p>
        </div>
      </article>
    );

  const renderSectionContent = () => {
    return (
      <div
        className={`certificate-grid section-enter ${
          useCompactGrid ? "certificate-grid--compact" : ""
        }`}
      >
        {currentSection.cards.map((certificate) =>
          renderCertificateCard(certificate, currentSection.sectionKey),
        )}
      </div>
    );
  };

  return (
    <>
      <section className="panel panel-certi">
        <div className="panel-copy-wrap">
          <p className="eyebrow">Certificate</p>
          <h2>자격증</h2>
          <p className="panel-copy">
            자격증 선택 시 중앙 라이트박스에서 상세 이미지를 확인할 수 있습니다.
          </p>
        </div>

        <div className="certi-carousel">
          <button
            type="button"
            className="certi-arrow certi-arrow-left"
            onClick={handlePreviousSection}
            aria-label="이전 자격증 섹션"
          >
            <span aria-hidden="true">‹</span>
          </button>

          <section className="certi-stage" key={currentSection.key}>
            <div className="certi-group-header">
              <p className="eyebrow">{currentSection.eyebrow}</p>
              <h3>{currentSection.title}</h3>
              <p className="certi-group-copy">{currentSection.description}</p>
            </div>
            {renderSectionContent()}
          </section>

          <button
            type="button"
            className="certi-arrow certi-arrow-right"
            onClick={handleNextSection}
            aria-label="다음 자격증 섹션"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </section>

      {previewRect ? (
        <div
          className={`certi-modal ${isExpanded ? "is-open" : ""}`}
          onClick={closePreview}
          role="dialog"
          aria-modal="true"
          aria-label={
            activeCard
              ? `${activeCard.title} 상세 이미지`
              : "자격증 상세 이미지"
          }
        >
          <div
            className="certi-modal-card"
            ref={modalCardRef}
            style={{
              "--start-left": `${previewRect.startLeft}px`,
              "--start-top": `${previewRect.startTop}px`,
              "--start-width": `${previewRect.startWidth}px`,
              "--start-height": `${previewRect.startHeight}px`,
              "--end-left": `${previewRect.endLeft}px`,
              "--end-top": `${previewRect.endTop}px`,
              "--end-width": `${previewRect.endWidth}px`,
              "--end-height": `${previewRect.endHeight}px`,
            }}
            onMouseMove={handleExpandedMouseMove}
            onMouseLeave={handleExpandedMouseLeave}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="certi-modal-close"
              onClick={closePreview}
              ref={closeButtonRef}
              aria-label="상세 이미지 닫기"
            >
              ×
            </button>
            <img
              className="certi-modal-image"
              src={activeCard?.image ?? majorImage}
              alt={
                activeCard
                  ? `${activeCard.title} 자격증 이미지`
                  : "자격증 이미지"
              }
              decoding="async"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

export default CertiTab;
