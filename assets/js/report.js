/* 공통: 교재 오류 신고 링크(Google 설문지), 책 안 메뉴(탭) 표시

   ▶ 설문지를 만든 뒤 아래 REPORT_FORM 을 채우세요.
     Google Apps Script(오류신고-설문지-만들기.gs) 실행 로그의 HOMEPAGE_CONFIG 값을 그대로 붙여 넣으면 됩니다.
     비어 있으면 신고 링크는 메일 쓰기(sjl@cbnu.ac.kr)로 대신 열립니다.

   ▶ 페이지의 신고 링크: <a class="report-btn" data-book="책 이름 (설문지 선택지와 똑같이)">…</a>
     data-book 이 있으면 설문지에서 그 책이 미리 선택된 채로 열립니다. */
var REPORT_FORM = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSfhSaKtW_fTNqF1ftgYFArAHUqr78Wm5mEj083RIeSzyCKyug/viewform",
  bookEntry: "entry.1308443212",
  editionEntries: {   // 책별 '판' 질문 (지금은 판을 미리 고르지 않음)
    "vector-matrix": "entry.757268943", "calculus": "entry.1064473399", "set-theory": "entry.153602328",
    "topology": "entry.651282907", "vector-matrix-ai": "entry.288601128"
  }
};
var REPORT_EMAIL = "sjl@cbnu.ac.kr";

(function () {
  document.querySelectorAll(".report-btn").forEach(function (a) {
    var book = a.dataset.book || "";
    if (REPORT_FORM.url) {
      var u = REPORT_FORM.url;
      if (book && REPORT_FORM.bookEntry) u += (u.indexOf("?") < 0 ? "?" : "&") + "usp=pp_url&" + REPORT_FORM.bookEntry + "=" + encodeURIComponent(book);
      a.href = u;
    } else {
      a.href = "mailto:" + REPORT_EMAIL + "?subject=" + encodeURIComponent("[" + (book || "교재") + "] 오류 신고") +
        "&body=" + encodeURIComponent("책 이름: " + book + "\n판:\n쪽:\n위치:\n현재 내용:\n수정 제안:\n");
    }
    a.target = "_blank"; a.rel = "noopener";
  });

  var hdr = document.querySelector(".site-header");
  function setHdr() { document.documentElement.style.setProperty("--hdr", hdr.offsetHeight + "px"); }
  if (hdr) { setHdr(); window.addEventListener("resize", setHdr); }

  var tabs = document.querySelectorAll(".tabs a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        tabs.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    tabs.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
  }
})();
