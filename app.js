const MANDATES = {
  rnd: {
    title: "과학기술 정책 총괄 및 국가 R&D 혁신",
    desc: "대한민국의 미래 먹거리를 책임질 12대 국가전략기술을 집중 육성하고, 연구자가 자율적이고 도전적으로 연구할 수 있는 환경을 만듭니다.",
    points: [
      "국가전략기술(반도체·이차전지·첨단바이오·양자 등) 초격차 연구개발 지원",
      "선도형 R&D 시스템 전환: 실패를 용인하는 혁신·도전형 연구 확대",
      "기초연구 생태계 강화 및 출연연(정부출연연구기관) 간 융합 연구 활성화"
    ],
    highlightsTitle: "국민이 체감하는 변화",
    highlights: [
      "미래 신산업 일자리 창출 및 국가 기술주권 확보",
      "기후위기·감염병 등 국민 생활과 직결된 사회문제 해결형 R&D 확대",
      "지역 대학·연구소 중심의 지역 과학기술 혁신 거점 육성"
    ]
  },
  ai: {
    title: "인공지능(AI) 일상화 및 디지털 혁신",
    desc: "누구나 AI의 혜택을 누리는 디지털 모범국가를 목표로, 산업과 공공·일상 전반의 디지털 전환을 이끕니다.",
    points: [
      "전 국민 AI 일상화: 의료·돌봄·교육·안전 등 생활 밀착형 AI 서비스 확산",
      "AI 안전·신뢰 기반 조성: AI 기본법 및 윤리·신뢰성 검증 체계 구축",
      "클라우드·소프트웨어(SW)·데이터 산업 경쟁력 강화 및 디지털 플랫폼 정부 지원"
    ],
    highlightsTitle: "국민이 체감하는 변화",
    highlights: [
      "어르신·장애인 등 취약계층을 위한 AI 돌봄 및 맞춤형 복지 서비스",
      "소상공인·중소기업의 AI 도입을 돕는 바우처 및 컨설팅 지원",
      "공공서비스의 디지털화로 민원 처리 속도 및 편의성 향상"
    ]
  },
  ict: {
    title: "안전한 정보통신·방송 및 사이버보안",
    desc: "국민의 가계 통신비 부담을 낮추고, 5G·6G 차세대 네트워크와 빈틈없는 사이버보안 체계를 구축합니다.",
    points: [
      "알뜰폰 경쟁력 강화 및 중저가 요금제 다양화로 가계 통신비 부담 완화",
      "보이스피싱·스미싱·랜섬웨어 등 민생 침해 사이버 범죄 예방 및 24시간 대응",
      "차세대 네트워크(6G·저궤도 위성통신) 선도 및 방송·미디어 산업 진흥"
    ],
    highlightsTitle: "국민이 체감하는 변화",
    highlights: [
      "합리적인 가격의 5G·LTE 요금제 선택권 확대",
      "문자·전화 기반 금융사기(스미싱·보이스피싱) 사전 차단 강화",
      "농어촌·도서벽지 초고속 인터넷 및 공공 와이파이 접근성 개선"
    ]
  },
  talent: {
    title: "미래 과학기술 인재 양성 및 우주·원자력",
    desc: "대한민국의 미래를 이끌 이공계 핵심 인재를 키우고, 우주항공과 차세대 원자력 등 거대과학 분야의 도약을 준비합니다.",
    points: [
      "이공계 대학원생 연구생활장려금(스타이펜드) 등 안정적 연구 환경 지원",
      "AI·SW·사이버보안 분야 실무형 핵심 인재 집중 양성",
      "우주항공청(KASA)과 연계한 우주수송·위성·달 탐사 및 소형모듈원자로(SMR) 기술 개발"
    ],
    highlightsTitle: "국민이 체감하는 변화",
    highlights: [
      "청년 연구자들이 경제적 걱정 없이 연구에 몰입할 수 있는 기반 마련",
      "초·중·고 SW·AI 교육 및 디지털 새싹 캠프 등 미래세대 역량 강화",
      "우주산업·차세대 에너지 분야의 새로운 글로벌 시장 개척"
    ]
  }
};

const POLICIES = [
  {
    id: "p1",
    category: "digital",
    badge: "AI·디지털",
    title: "디지털 배움터 (전 국민 디지털 역량 교육)",
    summary: "키오스크, 스마트폰 활용, 모바일 금융 등 일상 속 디지털 기기 사용법을 무료로 배울 수 있습니다.",
    details: [
      "대상: 디지털 활용에 어려움을 겪는 국민 누구나 (고령층·취약계층 우선 지원)",
      "내용: 집 근처 주민센터·도서관 등에서 1:1 맞춤형 교육 및 체험존 운영",
      "문의: 디지털 배움터 콜센터(1800-0096) 또는 공식 누리집"
    ]
  },
  {
    id: "p2",
    category: "telecom",
    badge: "통신·보안",
    title: "가계 통신비 부담 완화 및 알뜰폰 지원",
    summary: "데이터 사용량에 맞는 합리적인 요금제 선택과 알뜰폰 이용 활성화를 지원합니다.",
    details: [
      "내용: 5G 중저가 요금제 확대, 청년·어르신 맞춤형 요금제 제공",
      "혜택: 알뜰폰 도매대가 인하를 통한 저렴한 요금제 공급 확대",
      "참고: 스마트초이스(smartchoice.or.kr)에서 내게 맞는 요금제 비교 가능"
    ]
  },
  {
    id: "p3",
    category: "science",
    badge: "과학기술",
    title: "12대 국가전략기술 집중 육성",
    summary: "반도체, 이차전지, 첨단바이오, 인공지능 등 국가 안보와 미래 산업을 좌우할 핵심 기술을 지원합니다.",
    details: [
      "목표: 글로벌 기술 패권 경쟁 속에서 초격차 기술력 확보",
      "방식: 민관 합동 대형 R&D 프로젝트 및 산·학·연 협력 강화",
      "기대효과: 미래 신성장동력 창출 및 양질의 기술 일자리 확대"
    ]
  },
  {
    id: "p4",
    category: "telecom",
    badge: "통신·보안",
    title: "보이스피싱·스미싱 민생 사이버보안 강화",
    summary: "문자·전화를 악용한 금융사기를 사전에 탐지·차단해 국민의 재산을 보호합니다.",
    details: [
      "내용: 악성 URL·미끼문자 발송 차단 및 발신번호 변작 방지 시스템 운영",
      "대응: 한국인터넷진흥원(KISA) 118 상담센터를 통한 24시간 피해 신고·조치",
      "예방: 스미싱 확인 서비스(카카오톡 '보호나라' 채널) 제공"
    ]
  },
  {
    id: "p5",
    category: "talent",
    badge: "인재·우주",
    title: "이공계 연구생활장려금 지원",
    summary: "이공계 대학원생이 안정적으로 학업과 연구에 전념할 수 있도록 기본적인 연구비를 보장합니다.",
    details: [
      "대상: 참여 대학의 이공계 석·박사 과정 대학원생",
      "내용: 과제 참여 여부와 관계없이 매월 일정 수준의 연구생활장려금 지급",
      "목표: 우수 인재의 이공계 유입 촉진 및 연구 몰입 환경 조성"
    ]
  },
  {
    id: "p6",
    category: "digital",
    badge: "AI·디지털",
    title: "AI 바우처 및 중소기업 디지털 전환 지원",
    summary: "중소·벤처기업과 소상공인이 AI 솔루션을 도입해 생산성을 높일 수 있도록 지원합니다.",
    details: [
      "내용: AI 기술이 필요한 수요기업에 바우처를 지급해 맞춤형 AI 솔루션 도입 지원",
      "분야: 제조, 의료, 농축수산, 서비스업 등 전 산업 분야",
      "기대효과: 지역·중소기업의 디지털 격차 해소 및 경쟁력 강화"
    ]
  }
];

const NEWS = [
  { date: "2026.12.01", tag: "보도자료", title: "전 국민 AI 일상화 확산을 위한 2027년 신규 과제 공모 안내" },
  { date: "2026.11.27", tag: "정책알림", title: "연말연시 스미싱·보이스피싱 주의보 발령 및 예방 수칙 안내" },
  { date: "2026.11.20", tag: "과학기술", title: "국가전략기술 연구개발 우수성과 100선 선정 및 국민 공개" },
  { date: "2026.11.14", tag: "통신·방송", title: "알뜰폰 이용자 보호 및 요금제 비교 서비스 개편 안내" }
];

const FAQS = [
  {
    q: "과학기술정보통신부는 어떤 일을 하는 부처인가요?",
    a: "국가 과학기술 정책 수립과 R&D 예산 배분·조정, 인공지능(AI)·소프트웨어·데이터 등 디지털 혁신, 그리고 통신·방송·전파 및 사이버보안 업무를 총괄하는 중앙행정기관입니다."
  },
  {
    q: "디지털 배움터 교육은 어디서 신청할 수 있나요?",
    a: "디지털 배움터 공식 누리집 또는 대표전화(1800-0096)를 통해 거주지 근처의 교육장을 확인하고 무료로 신청하실 수 있습니다."
  },
  {
    q: "스미싱 의심 문자를 받았을 때는 어떻게 해야 하나요?",
    a: "문자 내 인터넷 주소(URL)를 절대 누르지 마시고, 카카오톡에서 '보호나라' 채널을 추가해 스미싱 여부를 확인하거나 118 상담센터로 신고해 주세요."
  }
];

function renderMandate(key) {
  const data = MANDATES[key];
  const panel = document.getElementById("mandate-panel");
  panel.innerHTML = `
    <div class="mandate-grid">
      <div>
        <h3 class="mandate-title">${data.title}</h3>
        <p class="mandate-desc">${data.desc}</p>
        <ul class="mandate-points">
          ${data.points.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
      <div class="mandate-box">
        <h4>${data.highlightsTitle}</h4>
        <ul>
          ${data.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

function renderPolicies(filter = "all", keyword = "") {
  const grid = document.getElementById("policy-grid");
  const normalized = keyword.trim().toLowerCase();
  const filtered = POLICIES.filter((item) => {
    const matchCategory = filter === "all" || item.category === filter;
    const matchKeyword =
      !normalized ||
      item.title.toLowerCase().includes(normalized) ||
      item.summary.toLowerCase().includes(normalized) ||
      item.badge.toLowerCase().includes(normalized);
    return matchCategory && matchKeyword;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; color: var(--text-muted);">검색 조건에 맞는 정책이 없습니다. 다른 키워드로 검색해 보세요.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="policy-card" tabindex="0" data-id="${item.id}">
        <span class="policy-badge">${item.badge}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <span class="policy-more">자세히 보기 &rarr;</span>
      </article>
    `
    )
    .join("");
}

function renderNews() {
  const list = document.getElementById("news-list");
  list.innerHTML = NEWS.map(
    (n) => `
    <li class="news-item">
      <div class="news-meta">
        <span class="news-tag">${n.tag}</span>
        <span>${n.date}</span>
      </div>
      <strong>${n.title}</strong>
    </li>
  `
  ).join("");
}

function renderFaqs() {
  const container = document.getElementById("faq-list");
  container.innerHTML = FAQS.map(
    (f, idx) => `
    <details class="faq-item" ${idx === 0 ? "open" : ""}>
      <summary>${f.q}</summary>
      <p>${f.a}</p>
    </details>
  `
  ).join("");
}

function openPolicyModal(id) {
  const item = POLICIES.find((p) => p.id === id);
  if (!item) return;

  document.getElementById("modal-badge").textContent = item.badge;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-summary").textContent = item.summary;
  document.getElementById("modal-details").innerHTML = `
    <ul>${item.details.map((d) => `<li>${d}</li>`).join("")}</ul>
  `;
  document.getElementById("policy-modal").hidden = false;
}

function closePolicyModal() {
  document.getElementById("policy-modal").hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  renderMandate("rnd");
  renderPolicies("all");
  renderNews();
  renderFaqs();

  // Mandate tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderMandate(btn.dataset.tab);
    });
  });

  // Policy filters
  let currentFilter = "all";
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderPolicies(currentFilter, document.getElementById("portal-search").value);
    });
  });

  // Policy card click / keyboard
  const policyGrid = document.getElementById("policy-grid");
  policyGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".policy-card");
    if (card) openPolicyModal(card.dataset.id);
  });
  policyGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".policy-card");
      if (card) {
        e.preventDefault();
        openPolicyModal(card.dataset.id);
      }
    }
  });

  // Modal close
  document.getElementById("modal-close").addEventListener("click", closePolicyModal);
  document.getElementById("modal-confirm").addEventListener("click", closePolicyModal);
  document.getElementById("policy-modal").addEventListener("click", (e) => {
    if (e.target.id === "policy-modal") closePolicyModal();
  });

  // Search drawer
  const searchDrawer = document.getElementById("search-drawer");
  const searchInput = document.getElementById("portal-search");
  document.getElementById("search-toggle").addEventListener("click", () => {
    searchDrawer.hidden = !searchDrawer.hidden;
    if (!searchDrawer.hidden) searchInput.focus();
  });
  document.getElementById("search-close").addEventListener("click", () => {
    searchDrawer.hidden = true;
  });
  document.getElementById("search-submit").addEventListener("click", () => {
    renderPolicies(currentFilter, searchInput.value);
    document.getElementById("policies").scrollIntoView({ behavior: "smooth" });
  });
  searchInput.addEventListener("input", () => {
    renderPolicies(currentFilter, searchInput.value);
  });

  // Mobile menu
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
});

function initSwipeCarousel() {
  const track = document.getElementById("swipe-track");
  const dotsContainer = document.getElementById("swipe-dots");
  const viewport = document.getElementById("swipe-viewport");
  const prevBtn = document.getElementById("swipe-prev");
  const nextBtn = document.getElementById("swipe-next");
  if (!track || !dotsContainer || !viewport) return;

  const slides = POLICIES.slice(0, 4);
  let currentIndex = 0;

  track.innerHTML = slides
    .map(
      (item) => `
      <div class="swipe-slide" data-id="${item.id}">
        <span class="policy-badge">${item.badge}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <span class="policy-more">자세히 보기 &rarr;</span>
      </div>
    `
    )
    .join("");

  dotsContainer.innerHTML = slides
    .map(
      (_, idx) =>
        `<button type="button" class="swipe-dot ${idx === 0 ? "active" : ""}" aria-label="${idx + 1}번 정책" data-index="${idx}"></button>`
    )
    .join("");

  function goTo(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dotsContainer.querySelectorAll(".swipe-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
  nextBtn.addEventListener("click", () => goTo(currentIndex + 1));
  dotsContainer.addEventListener("click", (e) => {
    const dot = e.target.closest(".swipe-dot");
    if (dot) goTo(Number(dot.dataset.index));
  });

  // Pointer/Touch swipe support
  let startX = 0;
  let isDragging = false;
  let moved = false;

  viewport.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    isDragging = true;
    moved = false;
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    if (Math.abs(e.clientX - startX) > 10) moved = true;
  });

  viewport.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 40) {
      goTo(diff < 0 ? currentIndex + 1 : currentIndex - 1);
    } else if (!moved) {
      const slide = e.target.closest(".swipe-slide");
      if (slide) openPolicyModal(slide.dataset.id);
    }
  });

  viewport.addEventListener("pointercancel", () => {
    isDragging = false;
  });
}

function initFab() {
  const fabToggle = document.getElementById("fab-toggle");
  const fabMenu = document.getElementById("fab-menu");
  const fabTop = document.getElementById("fab-top");
  const fabSearch = document.getElementById("fab-search");
  const fabFaq = document.getElementById("fab-faq");
  if (!fabToggle || !fabMenu) return;

  function setOpen(open) {
    fabMenu.hidden = !open;
    fabToggle.setAttribute("aria-expanded", String(open));
  }

  fabToggle.addEventListener("click", () => {
    setOpen(fabMenu.hidden);
  });

  fabTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpen(false);
  });

  fabSearch.addEventListener("click", () => {
    const drawer = document.getElementById("search-drawer");
    const input = document.getElementById("portal-search");
    drawer.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => input.focus(), 200);
    setOpen(false);
  });

  fabFaq.addEventListener("click", () => setOpen(false));
}

document.addEventListener("DOMContentLoaded", () => {
  initSwipeCarousel();
  initFab();
});
