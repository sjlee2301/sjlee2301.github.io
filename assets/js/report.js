/* 저서 페이지 공통: 오류 신고 메일 버튼, 양식 복사, 책 안 메뉴(탭) 표시
   신고 메일 버튼(#mail-btn)의 data-book 속성이 메일 제목의 [책 이름]이 됩니다. */
var REPORT_EMAIL = "sjl@cbnu.ac.kr";

(function () {
  var btn = document.getElementById("mail-btn");
  var tpl = document.getElementById("report-template");
  if (btn && tpl) {
    var template = tpl.textContent;
    btn.href = "mailto:" + REPORT_EMAIL +
      "?subject=" + encodeURIComponent("[" + (btn.dataset.book || "저서") + "] 오류 신고") +
      "&body=" + encodeURIComponent(template + "\n");
    var status = document.getElementById("mail-status");
    document.getElementById("copy-btn").addEventListener("click", function () {
      if (!navigator.clipboard) { status.textContent = "양식을 직접 선택해 복사해 주세요."; return; }
      navigator.clipboard.writeText(template).then(
        function () { status.textContent = "양식을 복사했습니다."; },
        function () { status.textContent = "복사하지 못했습니다. 양식을 직접 선택해 복사해 주세요."; });
    });
  }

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
