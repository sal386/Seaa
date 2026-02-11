const subjects = [
    { name: "math101", file: "data/math101.json" },
    { name: "Math103", file: "data/math103.json" },
    { name: "gens101", file: "data/gens101.json" },
    { name: "eeng102", file: "data/eeng102.json" },
    { name: "math105", file: "data/math105.json" },
    { name: "gens104", file: "data/gens104.json" },
    { name: "phy122", file: "data/phy122.json" },
    { name: "Phy111", file: "data/phy111.json" }
  ];
  
  const list = document.getElementById("subjectList");
  const search = document.getElementById("search");
  
  function renderSubjects(filter = "") {
    list.innerHTML = "";
    subjects
      .filter(sub => sub.name.toLowerCase().includes(filter.toLowerCase()))
      .forEach(sub => {
        const li = document.createElement("li");
        li.textContent = sub.name;
        li.onclick = () => {
          localStorage.setItem("selectedSubject", sub.name);
          localStorage.setItem("subjectFile", sub.file);
          window.location.href = "setup.html";
        };
        list.appendChild(li);
      });
  }
  
  search.addEventListener("input", (e) => {
    renderSubjects(e.target.value);
  });
  
  renderSubjects();
    