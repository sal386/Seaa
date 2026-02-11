const subject = localStorage.getItem("selectedSubject");
document.getElementById("subjectTitle").textContent = `Selected Subject: ${subject}`;

document.getElementById("startTest").addEventListener("click", () => {
  const questionCount = parseInt(document.getElementById("questionCount").value);
  const timer = parseInt(document.getElementById("timer").value);

  localStorage.setItem("questionCount", questionCount);
  localStorage.setItem("TestTimer", timer);

  window.location.href = "testv2.html";
});
