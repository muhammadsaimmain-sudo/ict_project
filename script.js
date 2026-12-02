
const questions = {
    "Computer Science": {
        Easy: [
            { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], answer: 0 },
            { question: "Which language is used to structure a web page?", options: ["CSS", "HTML", "SQL", "Python"], answer: 1 },
            { question: "Which symbol starts a single-line comment in JavaScript?", options: ["<!--", "#", "//", "**"], answer: 2 },
            { question: "Which device is used to type text?", options: ["Monitor", "Printer", "Speaker", "Keyboard"], answer: 3 },
            { question: "Which one is an operating system?", options: ["Windows", "Google Chrome", "HTML", "USB"], answer: 0 },
            { question: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Rapid Action Machine", "Run All Memory"], answer: 1 },
            { question: "Which HTML tag is used for a paragraph?", options: ["<h1>", "<br>", "<p>", "<img>"], answer: 2 },
            { question: "Which one is a programming language?", options: ["Mouse", "Keyboard", "Monitor", "C"], answer: 3 },
            { question: "Which language is mainly used to style web pages?", options: ["CSS", "HTML", "SQL", "C"], answer: 0 },
            { question: "What is used to store multiple items in a JavaScript variable?", options: ["Button", "Array", "Heading", "Link"], answer: 1 }
        ],
        Hard: [
            { question: "What is the output of 5 % 2 in C?", options: ["1", "2", "2.5", "0"], answer: 0 },
            { question: "Which function allocates memory dynamically in C?", options: ["printf()", "malloc()", "scanf()", "strlen()"], answer: 1 },
            { question: "Which operator accesses a structure member through a pointer in C?", options: [".", "&", "->", "*"], answer: 2 },
            { question: "Which HTML element loads a JavaScript file?", options: ["<style>", "<link>", "<meta>", "<script>"], answer: 3 },
            { question: "What does a function return when it executes 'return 0;' in C?", options: ["The integer zero", "Nothing", "The address zero", "A character"], answer: 0 },
            { question: "Which method converts a JSON string into a JavaScript value?", options: ["JSON.stringify()", "JSON.parse()", "JSON.read()", "JSON.convert()"], answer: 1 },
            { question: "What is the first index of an array in C?", options: ["1", "-1", "0", "2"], answer: 2 },
            { question: "Which CSS property changes the space inside an element's border?", options: ["margin", "display", "width", "padding"], answer: 3 },
            { question: "Which keyword declares a block-scoped variable in JavaScript?", options: ["let", "var", "goto", "print"], answer: 0 },
            { question: "What does the condition i < 5 mean?", options: ["i is equal to 5", "i is less than 5", "i is greater than 5", "i is not a number"], answer: 1 }
        ]
    },
    "General Knowledge": {
        Easy: [
            { question: "What is the capital of Pakistan?", options: ["Islamabad", "Karachi", "Lahore", "Quetta"], answer: 0 },
            { question: "How many days are in a normal year?", options: ["360", "365", "366", "364"], answer: 1 },
            { question: "Which planet is known as the Red Planet?", options: ["Earth", "Venus", "Mars", "Jupiter"], answer: 2 },
            { question: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
            { question: "How many sides does a triangle have?", options: ["3", "4", "5", "6"], answer: 0 },
            { question: "Which gas do humans need to breathe?", options: ["Nitrogen", "Oxygen", "Helium", "Neon"], answer: 1 },
            { question: "Which instrument measures temperature?", options: ["Barometer", "Ruler", "Thermometer", "Compass"], answer: 2 },
            { question: "Which country is famous for the Eiffel Tower?", options: ["Italy", "Spain", "Germany", "France"], answer: 3 },
            { question: "How many minutes are in one hour?", options: ["60", "30", "90", "100"], answer: 0 },
            { question: "Which is the closest star to Earth?", options: ["Sirius", "The Sun", "Polaris", "Vega"], answer: 1 }
        ],
        Hard: [
            { question: "In what year did Pakistan become independent?", options: ["1947", "1956", "1965", "1971"], answer: 0 },
            { question: "What is the chemical symbol for gold?", options: ["Ag", "Au", "Fe", "Pb"], answer: 1 },
            { question: "Who wrote the play Hamlet?", options: ["Charles Dickens", "Jane Austen", "William Shakespeare", "George Orwell"], answer: 2 },
            { question: "Which layer of Earth lies between the crust and the core?", options: ["Atmosphere", "Ocean", "Lithosphere", "Mantle"], answer: 3 },
            { question: "What is the SI unit of electric current?", options: ["Ampere", "Volt", "Ohm", "Watt"], answer: 0 },
            { question: "Which city hosts the headquarters of the United Nations?", options: ["Geneva", "New York City", "Paris", "Rome"], answer: 1 },
            { question: "What is the square root of 144?", options: ["10", "11", "12", "14"], answer: 2 },
            { question: "Which scientist is known for the three laws of motion?", options: ["Albert Einstein", "Marie Curie", "Galileo Galilei", "Isaac Newton"], answer: 3 },
            { question: "Which continent contains the Sahara Desert?", options: ["Africa", "Asia", "Europe", "Australia"], answer: 0 },
            { question: "Which blood type is the universal red-blood-cell donor type?", options: ["AB positive", "O negative", "A positive", "B negative"], answer: 1 }
        ]
    }
};


const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const subjectInput = document.getElementById("subject");
const difficultyInput = document.getElementById("difficulty");
const nameInput = document.getElementById("playerName");

let playerName = "";
let subject = "";
let difficulty = "";
let quizQuestions = [];
let currentQuestion = 0;
let selectedAnswer = -1;
let score = 0;

function startQuiz() {
    playerName = nameInput.value.trim();
    subject = subjectInput.value;
    difficulty = difficultyInput.value;

    if (subject === "" || difficulty === "" || playerName === "") {
        document.getElementById("startError").textContent = "Please fill in all three fields.";
        return;
    }

    document.getElementById("startError").textContent = "";
    quizQuestions = questions[subject][difficulty];
    currentQuestion = 0;
    selectedAnswer = -1;
    score = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    let item = quizQuestions[currentQuestion];
    selectedAnswer = -1;

    document.getElementById("quizInfo").textContent = subject + " - " + difficulty;
    document.getElementById("questionCount").textContent = "Question " + (currentQuestion + 1) + " of 10";
    document.getElementById("progressFill").style.width = ((currentQuestion + 1) * 10) + "%";
    document.getElementById("questionText").textContent = item.question;
    document.getElementById("answerError").textContent = "";

    let optionsBox = document.getElementById("options");
    optionsBox.innerHTML = "";

    for (let i = 0; i < item.options.length; i++) {
        let option = document.createElement("div");
        option.className = "option";
        let letter = document.createElement("span");
        letter.className = "letter";
        letter.textContent = String.fromCharCode(65 + i);
        option.appendChild(letter);

        let answerText = document.createElement("span");
        answerText.textContent = item.options[i];
        option.appendChild(answerText);
        option.addEventListener("click", function () {
            selectedAnswer = i;
            let allOptions = document.querySelectorAll(".option");
            for (let j = 0; j < allOptions.length; j++) {
                allOptions[j].classList.remove("selected");
            }
            option.classList.add("selected");
        });
        optionsBox.appendChild(option);
    }

    document.getElementById("nextBtn").textContent = currentQuestion === 9 ? "Finish Quiz" : "Next Question";
}

function nextQuestion() {
    if (selectedAnswer === -1) {
        document.getElementById("answerError").textContent = "Please choose an option first.";
        return;
    }

    if (selectedAnswer === quizQuestions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;
    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    document.getElementById("resultName").textContent = "Player: " + playerName;
    document.getElementById("resultDetails").textContent = subject + " | " + difficulty;
    document.getElementById("finalScore").textContent = score + " / 10";
    document.getElementById("resultMessage").textContent = "Correct: " + score + "    |    Wrong: " + (10 - score);
}

function playAgain() {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("nextBtn").addEventListener("click", nextQuestion);
document.getElementById("playAgainBtn").addEventListener("click", playAgain);
