/* 벡터와 행렬 저서 페이지: 수식 표시, 정오표 찾기, 신고 메일, 현재 탭 표시 */
var REPORT_EMAIL = "sjl@cbnu.ac.kr";

(function () {
  function renderMath() {
    if (!window.renderMathInElement) return;
    ["errata", "report"].forEach(function (id) {
      renderMathInElement(document.getElementById(id), {
        delimiters: [{ left: "$", right: "$", display: false }],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
        throwOnError: false,
        macros: { "\\norm": "\\lVert #1 \\rVert", "\\e": "\\mathbf{e}", "\\R": "\\mathbb{R}" }
      });
    });
  }
  if (document.readyState === "complete") renderMath();
  else window.addEventListener("load", renderMath);

  /* 정오표 찾기 */
  var input = document.getElementById("errata-filter");
  var rows = Array.prototype.slice.call(document.querySelectorAll("#errata-body tr"));
  var count = document.getElementById("errata-count");
  var empty = document.getElementById("errata-empty");
  rows.forEach(function (r) { r.dataset.text = r.textContent.toLowerCase(); });
  function filter() {
    var q = (input.value || "").trim().toLowerCase(), shown = 0;
    rows.forEach(function (r) {
      var page = r.firstElementChild.textContent;
      var hit = !q || (/^\d+$/.test(q) ? page.split("∼").indexOf(q) >= 0 || page.indexOf(q) === 0 : r.dataset.text.indexOf(q) >= 0);
      r.hidden = !hit;
      if (hit) shown++;
    });
    count.textContent = q ? shown + " / " + rows.length + "건" : "전체 " + rows.length + "건";
    empty.hidden = shown > 0;
  }
  input.addEventListener("input", filter);
  filter();

  /* 신고 메일 */
  var template = document.getElementById("report-template").textContent;
  document.getElementById("mail-btn").href = "mailto:" + REPORT_EMAIL +
    "?subject=" + encodeURIComponent("[벡터와 행렬] 오류 신고") +
    "&body=" + encodeURIComponent(template + "\n");
  var status = document.getElementById("mail-status");
  document.getElementById("copy-btn").addEventListener("click", function () {
    if (!navigator.clipboard) { status.textContent = "양식을 직접 선택해 복사해 주세요."; return; }
    navigator.clipboard.writeText(template).then(
      function () { status.textContent = "양식을 복사했습니다."; },
      function () { status.textContent = "복사하지 못했습니다. 양식을 직접 선택해 복사해 주세요."; });
  });

  /* 헤더 높이에 맞춰 책 안 메뉴(탭)를 붙임 */
  var hdr = document.querySelector(".site-header");
  function setHdr() { document.documentElement.style.setProperty("--hdr", hdr.offsetHeight + "px"); }
  setHdr(); window.addEventListener("resize", setHdr);

  /* 현재 탭 표시 */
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
