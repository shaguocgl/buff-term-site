(function () {
  var zh = (document.documentElement.lang || "zh").toLowerCase().indexOf("zh") === 0;
  var copyLabel = zh ? "复制" : "Copy";
  var copiedLabel = zh ? "已复制" : "Copied";

  document.querySelectorAll(".code-block").forEach(function (block) {
    var btn = block.querySelector(".copy");
    var code = block.querySelector("pre code");
    if (!btn || !code) return;
    btn.type = "button";
    btn.textContent = copyLabel;
    btn.addEventListener("click", function () {
      var text = code.innerText;
      var done = function () {
        btn.textContent = copiedLabel;
        setTimeout(function () { btn.textContent = copyLabel; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  });

  // 当前文档高亮由页面内联 class 完成；这里只处理键盘可达性与外链标识
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.host === location.host) return;
    a.setAttribute("rel", a.getAttribute("rel") || "noopener");
    if (a.target !== "_blank") a.target = "_blank";
  });
})();
