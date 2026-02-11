window.onload = async function () {
  
  const selectedSubject = localStorage.getItem("selectedSubject") || "Subject";
  const subjectTab = document.getElementById("subjectTab");
  if (subjectTab) subjectTab.textContent = selectedSubject;

  const questionCountSetting = parseInt(localStorage.getItem("questionCount")) || 5;
  const timerMinutes = parseInt(localStorage.getItem("TestTimer")) || 1;

  
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const timerEl = document.getElementById("timer");
  const navGrid = document.getElementById("navGrid");

  
  const rawPath = localStorage.getItem("subjectFile");
  const fallbackGuess = `questions/${(selectedSubject || "").toLowerCase()}.json`;

  async function fetchFirst(paths) {
    for (const p of paths) {
      try {
        const res = await fetch(p);
        if (res.ok) return await res.json();
      } catch (_) {}
    }
    throw new Error("Could not load any of: " + paths.join(", "));
  }

  
  const tryPaths = [];
  if (rawPath) {
    tryPaths.push(rawPath);           
    tryPaths.push("../" + rawPath);  
  }
  tryPaths.push(fallbackGuess);     
  tryPaths.push("../" + fallbackGuess);

  let bank = [];
  try {
    const data = await fetchFirst(tryPaths);
   
    bank = data.filter(q => q && q.question && Array.isArray(q.options) && q.options.length > 0);
    if (bank.length === 0) throw new Error("JSON loaded but contains no usable questions.");
  } catch (err) {
    alert(`Couldn't load questions for "${selectedSubject}".\nCheck your JSON path.\nDetails: ${err.message}`);
    console.error(err);
    return;
  }


  function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }
  const pickCount = Math.min(questionCountSetting, bank.length);
  const questions = shuffle(bank).slice(0, pickCount);

  let index = 0;
  let score = 0;
  const userAnswers = new Array(questions.length).fill(null);


  function buildGrid() {
    navGrid.innerHTML = "";
    questions.forEach((_, i) => {
      const btn = document.createElement("button");
      btn.textContent = i + 1;
      btn.addEventListener("click", () => {
        saveCurrentAnswer();
        index = i;
        loadQuestion();
      });
      navGrid.appendChild(btn);
    });
  }

  function highlightGrid() {
    [...navGrid.children].forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
      if (userAnswers[i] != null) {
       
        btn.dataset.answered = "1";
      } else {
        btn.removeAttribute("data-answered");
      }
    });
  }

  
  function loadQuestion() {
    const q = questions[index];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(opt => {
      const label = document.createElement("label");
      label.innerHTML = `<input type="radio" name="option" value="${opt}"> ${opt}`;
      optionsEl.appendChild(label);
    });

    
    const saved = userAnswers[index];
    if (saved != null) {
      const input = optionsEl.querySelector(`input[name="option"][value="${cssEscape(saved)}"]`);
      if (input) input.checked = true;
    }

    highlightGrid();
  }

  function saveCurrentAnswer() {
    const chosen = document.querySelector('input[name="option"]:checked');
    if (chosen) userAnswers[index] = chosen.value;
  }

  
  document.getElementById("nextBtn").addEventListener("click", () => {
    saveCurrentAnswer();
    if (index < questions.length - 1) {
      index++;
      loadQuestion();
    }
  });

  document.getElementById("prevBtn").addEventListener("click", () => {
    saveCurrentAnswer();
    if (index > 0) {
      index--;
      loadQuestion();
    }
  });

  
  const totalSeconds = timerMinutes * 60;
  let secondsLeft = totalSeconds;

  const timer = setInterval(() => {
    if (secondsLeft <= 0) {
      clearInterval(timer);
      finish();
    } else {
      secondsLeft--;
      const m = Math.floor(secondsLeft / 60);
      const s = secondsLeft % 60;
      timerEl.textContent = `${m}:${s < 10 ? "0" + s : s}`;
    }
  }, 1000);

  
  document.getElementById("submitBtn").addEventListener("click", () => {
    saveCurrentAnswer();
    if (confirm("Submit test?")) {
      clearInterval(timer);
      finish();
    }
  });

  function finish() {
    
    score = questions.reduce((acc, q, i) => {
      if (!q.answer) return acc;
      return normalize(userAnswers[i]) === normalize(q.answer) ? acc + 1 : acc;
    }, 0);

    const timeSpent = totalSeconds - secondsLeft;

    
    localStorage.setItem("selectedSubject", selectedSubject);
    localStorage.setItem("selectedQuestions", JSON.stringify(questions));
    localStorage.setItem("userAnswers", JSON.stringify(userAnswers));
    localStorage.setItem("score", String(score));
    localStorage.setItem("total", String(questions.length));
    localStorage.setItem("timeSpent", String(timeSpent));

    
    window.location.href = "review.html"
   
  }

  function normalize(v) {
    return String(v ?? "").trim().toLowerCase();
  }

  
  function cssEscape(str) {
    
    return String(str).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  }

   
  buildGrid();
  loadQuestion();
};
