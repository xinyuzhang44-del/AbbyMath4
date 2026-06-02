// AbbyMath — Grade 4 diagnostic test.
// Builds a multiple-choice quiz, grades it, and reports strengths/weaknesses per strand.
(function () {
  "use strict";

  var STRANDS = {
    B: { name: "Number", color: "#2563eb" },
    C: { name: "Algebra", color: "#7c3aed" },
    D: { name: "Data", color: "#0d9488" },
    E: { name: "Spatial Sense", color: "#ea580c" },
    F: { name: "Financial Literacy", color: "#16a34a" },
  };

  // answer = index of the correct option
  var QUESTIONS = [
    // ---- B · Number (Grade 4) ----
    { strand: "B", q: "Write 3 482 in expanded form.", options: ["3 000 + 400 + 80 + 2", "300 + 40 + 8 + 2", "3 000 + 480 + 2", "34 + 82"], answer: 0 },
    { strand: "B", q: "Round 4 736 to the nearest hundred.", options: ["4 700", "4 800", "4 600", "5 000"], answer: 0 },
    { strand: "B", q: "Which fraction is greater, 1/2 or 1/3?", options: ["1/2", "1/3", "They are equal", "You can't tell"], answer: 0 },
    { strand: "B", q: "What is 6 × 7?", options: ["42", "36", "48", "49"], answer: 0 },

    // ---- C · Algebra (Grade 4) ----
    { strand: "C", q: "A pattern begins 2, 4, 6, 8, … What is the next number?", options: ["10", "9", "12", "11"], answer: 0 },
    { strand: "C", q: "Solve for b:  b + 5 = 12.", options: ["7", "17", "6", "8"], answer: 0 },
    { strand: "C", q: "Which instruction repeats an action 3 times?", options: ["repeat 3 [ forward 10 ]", "forward 30", "turn 3°", "repeat forever [ forward 10 ]"], answer: 0 },
    { strand: "C", q: "A bracelet uses 3 beads for every 1 cm. How many beads fit in 4 cm?", options: ["12", "7", "9", "16"], answer: 0 },

    // ---- D · Data (Grade 4) ----
    { strand: "D", q: "What is the mode of 2, 3, 3, 5, 7?", options: ["3", "5", "2", "7"], answer: 0 },
    { strand: "D", q: "On a pictograph, each ☺ stands for 5 students. How many students do 4 symbols show?", options: ["20", "9", "4", "15"], answer: 0 },
    { strand: "D", q: "When you flip a fair coin, getting heads is ___ getting tails.", options: ["equally likely as", "more likely than", "less likely than", "impossible compared to"], answer: 0 },
    { strand: "D", q: "In a bar graph, the tallest bar shows the category that is the…", options: ["greatest", "least", "middle", "always equal"], answer: 0 },

    // ---- E · Spatial Sense (Grade 4) ----
    { strand: "E", q: "How many degrees are in a right angle?", options: ["90°", "180°", "45°", "360°"], answer: 0 },
    { strand: "E", q: "An angle that is smaller than a right angle is called…", options: ["acute", "obtuse", "straight", "reflex"], answer: 0 },
    { strand: "E", q: "What is the perimeter of a rectangle that is 6 cm by 3 cm?", options: ["18 cm", "9 cm", "36 cm", "12 cm"], answer: 0 },
    { strand: "E", q: "How many centimetres are in 1 metre?", options: ["100", "10", "1 000", "50"], answer: 0 },

    // ---- F · Financial Literacy (Grade 4) ----
    { strand: "F", q: "How many quarters make $1.00?", options: ["4", "2", "10", "5"], answer: 0 },
    { strand: "F", q: "You buy a toy for $6 and pay with $10. How much change?", options: ["$4", "$3", "$5", "$16"], answer: 0 },
    { strand: "F", q: "Three pencils cost $2 each. What is the total cost?", options: ["$6", "$5", "$9", "$23"], answer: 0 },
    { strand: "F", q: "Which of these is a method of payment?", options: ["Cash", "A ruler", "A clock", "A triangle"], answer: 0 },
  ];

  var form = document.getElementById("quiz");
  var submitBtn = document.getElementById("submit-btn");
  var progressEl = document.getElementById("progress");
  var resultsEl = document.getElementById("results");
  var TOTAL = QUESTIONS.length;

  // ---- Build the quiz ----
  QUESTIONS.forEach(function (item, qi) {
    var s = STRANDS[item.strand];
    var card = document.createElement("div");
    card.className = "qcard";
    card.style.setProperty("--accent", s.color);

    var head = document.createElement("div");
    head.className = "qcard-head";
    head.innerHTML =
      '<span class="qnum">Q' + (qi + 1) + '</span>' +
      '<span class="qstrand" style="background:' + s.color + '">' + item.strand + ' · ' + s.name + "</span>";
    card.appendChild(head);

    var qtext = document.createElement("p");
    qtext.className = "qtext";
    qtext.textContent = item.q;
    card.appendChild(qtext);

    var opts = document.createElement("div");
    opts.className = "qopts";
    item.options.forEach(function (opt, oi) {
      var id = "q" + qi + "o" + oi;
      var label = document.createElement("label");
      label.className = "qopt";
      label.setAttribute("for", id);
      label.innerHTML =
        '<input type="radio" id="' + id + '" name="q' + qi + '" value="' + oi + '">' +
        '<span class="qopt-text"></span>';
      label.querySelector(".qopt-text").textContent = opt;
      opts.appendChild(label);
    });
    card.appendChild(opts);
    form.appendChild(card);
  });

  // ---- Progress tracking ----
  function answeredCount() {
    var n = 0;
    for (var i = 0; i < TOTAL; i++) {
      if (form.querySelector('input[name="q' + i + '"]:checked')) n++;
    }
    return n;
  }
  function updateProgress() {
    var n = answeredCount();
    progressEl.textContent = n + " of " + TOTAL + " answered";
  }
  form.addEventListener("change", updateProgress);
  updateProgress();

  // ---- Grade & report ----
  submitBtn.addEventListener("click", function () {
    var n = answeredCount();
    if (n < TOTAL) {
      progressEl.textContent = "Please answer all questions — " + (TOTAL - n) + " left.";
      progressEl.classList.add("progress-warn");
      var firstUnanswered = null;
      for (var i = 0; i < TOTAL; i++) {
        if (!form.querySelector('input[name="q' + i + '"]:checked')) {
          firstUnanswered = form.children[i];
          break;
        }
      }
      if (firstUnanswered) {
        firstUnanswered.classList.add("qcard-missing");
        firstUnanswered.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () { firstUnanswered.classList.remove("qcard-missing"); }, 1800);
      }
      return;
    }
    progressEl.classList.remove("progress-warn");

    var tally = {};
    Object.keys(STRANDS).forEach(function (k) { tally[k] = { correct: 0, total: 0 }; });
    var overall = 0;

    QUESTIONS.forEach(function (item, qi) {
      tally[item.strand].total++;
      var chosen = form.querySelector('input[name="q' + qi + '"]:checked');
      var ok = chosen && parseInt(chosen.value, 10) === item.answer;
      if (ok) { tally[item.strand].correct++; overall++; }
      var card = form.children[qi];
      card.classList.add(ok ? "qcard-correct" : "qcard-wrong");
    });

    renderResults(tally, overall);
  });

  function levelFor(pct) {
    if (pct >= 80) return { label: "Strong", cls: "lvl-strong", color: "#16a34a" };
    if (pct >= 60) return { label: "Developing", cls: "lvl-dev", color: "#d97706" };
    return { label: "Needs focus", cls: "lvl-weak", color: "#dc2626" };
  }

  function renderResults(tally, overall) {
    var overallPct = Math.round((overall / TOTAL) * 100);
    var focus = [];

    var rows = "";
    Object.keys(STRANDS).forEach(function (k) {
      var s = STRANDS[k];
      var t = tally[k];
      var pct = Math.round((t.correct / t.total) * 100);
      var lvl = levelFor(pct);
      if (pct < 60) focus.push(s.name);
      rows +=
        '<div class="res-row">' +
          '<div class="res-label"><span class="badge badge-' + k.toLowerCase() + ' q-badge">' + k + '</span>' +
            '<span>' + s.name + '</span></div>' +
          '<div class="res-bar"><div class="res-fill" style="width:' + pct + '%;background:' + lvl.color + '"></div></div>' +
          '<div class="res-score">' + t.correct + '/' + t.total +
            ' <span class="res-pill ' + lvl.cls + '">' + lvl.label + '</span></div>' +
        "</div>";
    });

    var summary;
    if (focus.length === 0) {
      summary = '<div class="res-summary res-good">🎉 Great work! No weak areas — every strand is at 60% or higher. Keep practising to stay sharp.</div>';
    } else {
      summary = '<div class="res-summary res-focus"><strong>Focus areas:</strong> ' + focus.join(", ") +
        '. These strands scored below 60% — head to the <a href="index.html">Curriculum</a> page to review them.</div>';
    }

    resultsEl.innerHTML =
      '<h2 class="res-title">Your Results</h2>' +
      '<div class="res-overall"><div class="res-overall-num">' + overall + '/' + TOTAL + '</div>' +
        '<div class="res-overall-pct">' + overallPct + '% overall</div></div>' +
      '<div class="res-table">' + rows + "</div>" +
      summary +
      '<div class="res-actions">' +
        '<button type="button" id="retake" class="cta-btn">Retake test</button> ' +
        '<a class="nav-btn" href="index.html">📚 Review the curriculum</a>' +
      "</div>";

    resultsEl.hidden = false;
    resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });

    document.getElementById("retake").addEventListener("click", function () {
      form.reset();
      Array.prototype.forEach.call(form.children, function (c) {
        c.classList.remove("qcard-correct", "qcard-wrong");
      });
      resultsEl.hidden = true;
      resultsEl.innerHTML = "";
      updateProgress();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
