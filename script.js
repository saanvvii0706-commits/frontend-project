let questions = [
  ["HTML stands for?", "Hyper Text Markup Language", "High Markup", "Hyperlinks & Text", "Home Tool Markup", 0],
  ["CSS is used for?", "Styling webpages", "Saving data", "Running programs", "Drawing shapes", 0],
  ["JS stands for?", "JavaScript", "JavaSuper", "JustScript", "JumboSource", 0],
  ["What is the full form of CSS?", "Cascading Style Sheets", "Computer Styling System", "Creative Style Script", "Code Styling Sheets", 0],

  ["CSS file extension?", ".css", ".cst", ".style", ".design", 0],
  ["JS comment symbol?", "//", "/**/", "##", "--", 0],
  ["Which styles a webpage?", "CSS", "C++", "SQL", "Python", 0],
  ["HTML is a ___ language.", "Markup", "Programming", "Styling", "Database", 0],

  ["Which attribute is used for inline CSS?", "style=\"\"", "css=\"\"", "font=\"\"", "design=\"\"", 0],

  ["Which stores many values?", "Array", "Variable", "Button", "Class", 0],
  ["Which shows a popup?", "alert()", "popup()", "show()", "msg()", 0],
  ["CSS controls the?", "Style", "Storage", "Speed", "Security", 0],
  ["Which creates a loop?", "for", "loop()", "repeat()", "circle()", 0],
  ["JS runs in?", "Browser", "Compiler", "Speaker", "Camera", 0],

  
  ["What is the full form of JS?", "JavaScript", "JavaSystem", "JustScript", "JumbleScript", 0]
];

let userName = "";
let userRoll = "";

function startQuiz() {
  userName = document.getElementById("name").value;
  userRoll = document.getElementById("roll").value;

  if (userName === "" || userRoll === "") {
    alert("Please fill all details");
    return;
  }

  document.getElementById("details").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  loadQuestions();
}


function loadQuestions() {
  let area = document.getElementById("questionsArea");
  area.innerHTML = "";

  for (let q = 0; q < questions.length; q++) {
    let box = document.createElement("div");
    box.className = "question";

    box.innerHTML = `
      <p><b>${q + 1}. ${questions[q][0]}</b></p>

      <div class="option"><input type="radio" name="q${q}" value="0"> ${questions[q][1]}</div>
      <div class="option"><input type="radio" name="q${q}" value="1"> ${questions[q][2]}</div>
      <div class="option"><input type="radio" name="q${q}" value="2"> ${questions[q][3]}</div>
      <div class="option"><input type="radio" name="q${q}" value="3"> ${questions[q][4]}</div>
    `;

    area.appendChild(box);
  }
}

function submitQuiz() {
  let score = 0;

  for (let q = 0; q < questions.length; q++) {
    let selected = document.querySelector(`input[name="q${q}"]:checked`);
    if (selected && parseInt(selected.value) === questions[q][5]) {
      score++;
    }
  }

  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("info").innerText =
    "Name: " + userName + " | Roll: " + userRoll;

  
  let msg = "";
  if (score >= 0 && score <= 3) {
    msg = "Try Again!";
  } else if (score >= 4 && score <= 7) {
    msg = "Nice Try!";
  } else if (score >= 8) {
    msg = "Well Done!";
  }

  document.getElementById("score").innerHTML =
    score + " / " + questions.length + "<br><br>" + msg;
}
