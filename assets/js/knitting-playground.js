(() =&gt; {
  const sourceBox = document.getElementById("kp-source");
  if (!sourceBox) return;

  const STARTER = `; Educational knitting-program example
; This is a simplified syntax, not real STOLL Sintral.
CAST_ON 1 8
KNIT FRONT 1 8 CARRIER 1
TUCK BACK 2 6 CARRIER 1
MISS FRONT 8 1 CARRIER 1
TRANSFER FRONT 4 BACK 4
RACK 1
END`;

  const gutter = document.getElementById("kp-gutter");
  const resultBox = document.getElementById("kp-result");
  const lineCount = document.getElementById("kp-line-count");

  function refreshEditorDetails() {
    const count = Math.max(1, sourceBox.value.split("\n").length);
    gutter.innerHTML = `<div class="kp-gutter-inner">${Array.from(
      { length: count }, (_, i) =&gt; `<div>${i + 1}</div>`
    ).join("")}</div>`;
    lineCount.textContent = `${count} line${count === 1 ? "" : "s"}`;
    syncGutter();
  }

  function syncGutter() {
    const inner = gutter.querySelector(".kp-gutter-inner");
    if (inner) inner.style.transform = `translateY(-${sourceBox.scrollTop}px)`;
  }

  function validate(source) {
    const diagnostics = [];
    let validCount = 0;
    let sawEnd = false;
    const integer = "\\d+";
    const bed = "(?:FRONT|BACK)";
    const rules = [
      new RegExp(`^CAST_ON\\s+${integer}\\s+${integer}$`, "i"),
      new RegExp(`^(?:KNIT|TUCK|MISS)\\s+${bed}\\s+${integer}\\s+${integer}\\s+CARRIER\\s+${integer}$`, "i"),
      new RegExp(`^TRANSFER\\s+${bed}\\s+${integer}\\s+${bed}\\s+${integer}$`, "i"),
      new RegExp(`^RACK\\s+-?${integer}$`, "i"),
      /^END$/i,
    ];

    source.split(/\r?\n/).forEach((raw, index) =&gt; {
      const line = raw.trim();
      if (!line || line.startsWith(";") || line.startsWith("#")) return;
      if (sawEnd) {
        diagnostics.push({ line: index + 1, message: "No commands are allowed after END." });
        return;
      }
      if (!rules.some((rule) =&gt; rule.test(line))) {
        diagnostics.push({ line: index + 1, message: "Unrecognized command or incorrect arguments." });
        return;
      }
      validCount += 1;
      if (/^END$/i.test(line)) sawEnd = true;
    });

    return { diagnostics, validCount };
  }

  function showResult(result) {
    resultBox.hidden = false;
    resultBox.className = `kp-result ${result.diagnostics.length ? "kp-bad" : "kp-ok"}`;
    if (result.diagnostics.length === 0) {
      resultBox.innerHTML = `<div class="kp-result-title">Syntax looks good</div><div>Recognized ${result.validCount} command${result.validCount === 1 ? "" : "s"}. This checks only the simplified command format.</div>`;
      return;
    }
    const items = result.diagnostics.map((item) =&gt; `<li>Line ${item.line}: ${item.message}</li>`).join("");
    resultBox.innerHTML = `<div class="kp-result-title">Found ${result.diagnostics.length} issue${result.diagnostics.length === 1 ? "" : "s"}</div><ul class="kp-errors">${items}</ul>`;
  }

  document.getElementById("kp-check").addEventListener("click", () =&gt; showResult(validate(sourceBox.value)));
  document.getElementById("kp-reset").addEventListener("click", () =&gt; {
    sourceBox.value = STARTER;
    resultBox.hidden = true;
    refreshEditorDetails();
    sourceBox.focus();
  });
  document.getElementById("kp-download").addEventListener("click", () =&gt; {
    const file = new Blob([sourceBox.value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "knitting-program.txt";
    link.click();
    setTimeout(() =&gt; URL.revokeObjectURL(url), 0);
  });

  sourceBox.addEventListener("input", () =&gt; {
    resultBox.hidden = true;
    refreshEditorDetails();
  });
  sourceBox.addEventListener("scroll", syncGutter);
  sourceBox.addEventListener("keydown", (event) =&gt; {
    if (event.key !== "Tab") return;
    event.preventDefault();
    const start = sourceBox.selectionStart;
    const end = sourceBox.selectionEnd;
    sourceBox.setRangeText("  ", start, end, "end");
    sourceBox.dispatchEvent(new Event("input", { bubbles: true }));
  });

  sourceBox.value = STARTER;
  refreshEditorDetails();
})();
