
const questions = [
    {
        question: "რომელია საქართველოს დედაქალაქი?",
        answers: ["ბათუმი", "თბილისი", "ქუთაისი", "თელავი"],
        correct: 1,
        explanation: "თბილისი საქართველოს დედაქალაქია."
    },
    {
        question: "რომელ რეგიონში მდებარეობს უშბა?",
        answers: ["კახეთი", "გურია", "სვანეთი", "იმერეთი"],
        correct: 2,
        explanation: "უშბა სვანეთში მდებარე ცნობილი მწვერვალია."
    },
    {
        question: "რომელი ქალაქია ცნობილი ზღვისპირა ბულვარით?",
        answers: ["ბათუმი", "გორი", "მცხეთა", "სიღნაღი"],
        correct: 0,
        explanation: "ბათუმი შავი ზღვის სანაპიროზე მდებარეობს."
    },
    {
        question: "რომელი ქართული ტრადიცია უკავშირდება ვაზს?",
        answers: ["მეთუნეობა", "მეღვინეობა", "მეფუტკრეობა", "ქსოვილობა"],
        correct: 1,
        explanation: "საქართველო ღვინის დაყენების უძველესი ტრადიციით არის ცნობილი."
    },
    {
        question: "რომელია საქართველოს ყველაზე მაღალი მწვერვალი?",
        answers: ["ყაზბეგი", "უშბა", "შხარა", "თეთნულდი"],
        correct: 2,
        explanation: "შხარა საქართველოს უმაღლესი მწვერვალია."
    }
];

let currentQuestion = 0;
let totalScore = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("nextBtn");
const feedbackElement = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");

function showQuestion() {
    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    answersElement.innerHTML = "";
    feedbackElement.textContent = "";

    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("score").textContent =
        `Score: ${totalScore}`;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    nextButton.disabled = true;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answersElement.appendChild(button);
    });
}

function selectAnswer(selected) {
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => button.disabled = true);

    if (selected === q.correct) {
        totalScore++;
        buttons[selected].classList.add("correct");
        feedbackElement.textContent = "✓ სწორია! " + q.explanation;
    } else {
        buttons[selected].classList.add("wrong");
        buttons[q.correct].classList.add("correct");
        feedbackElement.textContent = "✗ არასწორია. " + q.explanation;
    }

    document.getElementById("score").textContent =
        `Score: ${totalScore}`;

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById("questionBox").style.display = "none";
    document.getElementById("feedback").style.display = "none";
    nextButton.style.display = "none";

    progressBar.style.width = "100%";

    const resultBox = document.getElementById("resultBox");
    resultBox.style.display = "block";

    document.getElementById("finalScore").textContent =
        `შენ დააგროვე ${totalScore} / ${questions.length} ქულა!`;

    let message = "";

    if (totalScore === 5) {
        message = "შესანიშნავია! საქართველოს ნამდვილი მცოდნე ხარ! 🏆";
    } else if (totalScore >= 3) {
        message = "ძალიან კარგი შედეგია! კიდევ ბევრი საინტერესო რამ გელოდება.";
    } else {
        message = "არაუშავს! განაგრძე საქართველოს აღმოჩენა და სცადე თავიდან.";
    }

    document.getElementById("resultMessage").textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    totalScore = 0;

    document.getElementById("questionBox").style.display = "block";
    document.getElementById("feedback").style.display = "block";
    nextButton.style.display = "inline-block";
    document.getElementById("resultBox").style.display = "none";

    showQuestion();
}

showQuestion();
