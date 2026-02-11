window.onload = function () {
    const score = localStorage.getItem("score");
    const total = localStorage.getItem("total");
    const timeSpent = localStorage.getItem("timeSpent");
  
    document.getElementById("score").textContent = `Score: ${score}/${total}`;
    document.getElementById("timeSpent").textContent = `Time: ${formatTime(timeSpent)}`;
  
    const questions = JSON.parse(localStorage.getItem("selectedQuestions")) || [];
    const userAnswers = JSON.parse(localStorage.getItem("userAnswers")) || [];
  
    const reviewList = document.getElementById("reviewList");
  
    questions.forEach((q, i) => {
      const div = document.createElement("div");
      div.className = "review-item";
  
      const isCorrect = normalize(userAnswers[i]) === normalize(q.answer);
  
      div.innerHTML = `
        <h3>Q${i + 1}: ${q.question}</h3>
        <p><strong>Your Answer:</strong> ${userAnswers[i] || "<em>Not answered</em>"}</p>
        <p><strong>Correct Answer:</strong> ${q.answer || "N/A"}</p>
        <p><strong>Explanation:</strong> ${q.explanation || "No explanation provided."}</p>
        <div class="status ${isCorrect ? 'correct' : 'wrong'}">${isCorrect ? 'Correct' : 'Wrong'}</div>
      `;
  
      reviewList.appendChild(div);
    });
  
    function normalize(val) {
      return String(val || "").trim().toLowerCase();
    }
  
    function formatTime(seconds) {
      const s = parseInt(seconds, 10);
      const mins = Math.floor(s / 60);
      const secs = s % 60;
      return `${mins}m ${secs}s`;
    }
  };
  