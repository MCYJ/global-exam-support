(() => {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("app");
  const app = raw && /^[a-z0-9-]{1,40}$/.test(raw) ? raw : null;
  if (!app) return;

  const iosListings = {
    "glb-0007": {
      name: "PBA Business Analysis Prep",
      url: "https://apps.apple.com/us/app/pba-business-analysis-prep/id6795573749",
      linkLabel: "View on the US App Store",
    },
    "glb-2463": {
      name: "Finland Hunting Exam Prep",
      url: "https://apps.apple.com/fi/app/finland-hunting-exam-prep/id6801895338",
      linkLabel: "View on the Finnish App Store",
    },
    "glb-2464": {
      name: "GQ ESOL Reading E2",
      url: "https://apps.apple.com/gb/app/gq-esol-reading-e2/id6801917236",
    },
    "glb-2465": {
      name: "NCFE EL 1 Functional Skills",
      url: "https://apps.apple.com/gb/app/ncfe-el-1-functional-skills/id6801920142",
    },
    "glb-2466": {
      name: "ESB Speech Grade 8 Prep",
      url: "https://apps.apple.com/gb/app/esb-speech-grade-8-prep/id6801923388",
    },
    "glb-2487": {
      name: "WSET Level 1 Award in Beer",
      url: "https://apps.apple.com/us/app/wset-level-1-award-in-beer/id6807272310",
      linkLabel: "View on the US App Store",
    },
    "glb-2489": {
      name: "Carta de Caçador Portugal",
      url: "https://apps.apple.com/pt/app/carta-de-ca%C3%A7ador-portugal/id6801904047",
      linkLabel: "Ver na App Store de Portugal",
    },
    "glb-2510": {
      name: "Dance Grade 6 Companion",
      url: "https://apps.apple.com/us/app/dance-grade-6-companion/id6807275950",
      linkLabel: "View on the US App Store",
    },
    "glb-2512": {
      name: "SIAS L2 Nuclear Industry",
      url: "https://apps.apple.com/us/app/sias-l2-nuclear-industry/id6807276557",
      linkLabel: "View on the US App Store",
    },
    "glb-2665": {
      name: "Solo Grade 3 Study",
      url: "https://apps.apple.com/gb/app/solo-grade-3-study/id6829988691",
    },
    "glb-2683": {
      name: "Solo Dance G5 Evidence Study",
      url: "https://apps.apple.com/gb/app/solo-dance-g5-evidence-study/id6829989008",
    },
    "glb-2692": {
      name: "Musical Theatre Entry 3 Study",
      url: "https://apps.apple.com/gb/app/musical-theatre-entry-3-study/id6829991437",
    },
    "glb-3009": {
      name: "ボイラー整備 学習ノート",
      url: "https://apps.apple.com/jp/app/%E3%83%9C%E3%82%A4%E3%83%A9%E3%83%BC%E6%95%B4%E5%82%99-%E5%AD%A6%E7%BF%92%E3%83%8E%E3%83%BC%E3%83%88/id6826655478",
      linkLabel: "View on the Japan App Store",
    },
  };
  const listing = Object.prototype.hasOwnProperty.call(iosListings, app)
    ? iosListings[app]
    : null;

  const reference = document.querySelector("#app-reference");
  if (reference) {
    reference.textContent = app === "kor-0258"
      ? "청소년상담사 1급 필기·면접 (KOR-0258) · app.mcyj.examprep.kor0258"
      : listing ? `${listing.name} (${app.toUpperCase()})` : app;
  }

  const intro = document.querySelector("#support-intro");
  if (intro) intro.textContent = listing
    ? `Help for ${listing.name} by RushLabs.`
    : `Help for RushLabs app ${app}.`;

  const storeEntry = document.querySelector("#app-store-entry");
  const storeLink = document.querySelector("#app-store-link");
  if (listing && storeEntry && storeLink) {
    storeLink.href = listing.url;
    if (listing.linkLabel) storeLink.textContent = listing.linkLabel;
    storeEntry.hidden = false;
  }

  const supportEmail = document.querySelector("#support-email");
  if (supportEmail) {
    supportEmail.href = `mailto:june1012june@gmail.com?subject=${encodeURIComponent(
      `Support request for ${app}`,
    )}`;
  }
})();
