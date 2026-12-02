// DATA PERTANYAAN SCIENCE QUEST
const questions = [
    {
        question: "Planet apa yang dikenal sebagai Planet Merah?",
        answers: ["Venus", "Mars", "Jupiter", "Saturnus"],
        correct: 1
    },
    {
        question: "Apa sumber energi utama bagi kehidupan di Bumi?",
        answers: ["Bulan", "Angin", "Matahari", "Bintang"],
        correct: 2
    },
    {
        question: "Organ tubuh manusia yang digunakan untuk memompa darah adalah ...",
        answers: ["Paru-paru", "Jantung", "Lambung", "Ginjal"],
        correct: 1
    },
    {
        question: "Perubahan air menjadi uap karena panas disebut ...",
        answers: ["Membeku", "Mencair", "Menguap", "Mengembun"],
        correct: 2
    },
    {
        question: "Hewan yang mengalami metamorfosis sempurna adalah ...",
        answers: ["Kucing", "Kupu-kupu", "Ayam", "Kambing"],
        correct: 1
    },
    {
        question: "Gas yang dibutuhkan manusia untuk bernapas adalah ...",
        answers: ["Karbon dioksida", "Nitrogen", "Oksigen", "Helium"],
        correct: 2
    },
    {
        question: "Bagian tumbuhan yang paling utama menyerap air dari tanah adalah ...",
        answers: ["Daun", "Bunga", "Batang", "Akar"],
        correct: 3
    },
    {
        question: "Alat untuk mengukur suhu disebut ...",
        answers: ["Barometer", "Termometer", "Mikroskop", "Kompas"],
        correct: 1
    },
    {
        question: "Benda langit yang menjadi satelit alami Bumi adalah ...",
        answers: ["Mars", "Matahari", "Bulan", "Venus"],
        correct: 2
    },
    {
        question: "Gaya yang membuat benda jatuh ke permukaan Bumi disebut ...",
        answers: ["Gaya gesek", "Gaya magnet", "Gaya pegas", "Gaya gravitasi"],
        correct: 3
    }
];

// MENGAMBIL ELEMEN HTML
const screens = document.querySelectorAll(".screen");
const startBtn = document.getElementById("startBtn");
const instructionBtn = document.getElementById("instructionBtn");
const backBtn = document.getElementById("backBtn");
const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const scoreElement = document.getElementById("score");
const questionNumber = document.getElementById("questionNumber");
const progressText = document.getElementById("progressText");
const progressTrack = document.getElementById("progressTrack");
const progressBar = document.getElementById("progressBar");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const finalScoreElement = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");

// VARIABEL PERMAINAN
let currentQuestion = 0;
let score = 0;
let answered = false;

// MENAMPILKAN HALAMAN
function showScreen(screenId) {
    screens.forEach(function(screen) {
        screen.classList.remove("active");
        screen.hidden = true;
    });

    const selectedScreen = document.getElementById(screenId);
    selectedScreen.hidden = false;
    selectedScreen.classList.add("active");
}

// MEMULAI PERMAINAN DARI AWAL
function startGame() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    scoreElement.textContent = score;
    showScreen("game");
    showQuestion();
}

// MENAMPILKAN PERTANYAAN
function showQuestion() {
    answered = false;
    nextBtn.disabled = true;
    nextBtn.innerHTML = 'Next Question <span aria-hidden="true">→</span>';
    feedbackElement.textContent = "";
    feedbackElement.className = "feedback";
    answersElement.innerHTML = "";

    const item = questions[currentQuestion];
    const number = currentQuestion + 1;
    const progress = (currentQuestion / questions.length) * 100;

    questionNumber.textContent = "QUESTION " + number + " / " + questions.length;
    progressText.textContent = Math.round(progress) + "% completed";
    progressBar.style.width = progress + "%";
    progressTrack.setAttribute("aria-valuenow", currentQuestion);
    questionElement.textContent = item.question;

    const letters = ["A", "B", "C", "D"];

    item.answers.forEach(function(answer, index) {
        const button = document.createElement("button");
        button.className = "answer-option";
        button.type = "button";
        button.innerHTML =
            '<span class="answer-letter">' + letters[index] + '</span>' +
            '<span>' + answer + '</span>';

        button.addEventListener("click", function() {
            checkAnswer(index);
        });

        answersElement.appendChild(button);
    });
}

// MEMERIKSA JAWABAN PEMAIN
function checkAnswer(selectedIndex) {
    if (answered) {
        return;
    }

    answered = true;
    const item = questions[currentQuestion];
    const answerButtons = answersElement.querySelectorAll(".answer-option");

    answerButtons.forEach(function(button, index) {
        button.disabled = true;

        if (index === item.correct) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === item.correct) {
        score += 10;
        scoreElement.textContent = score;
        feedbackElement.textContent = "Correct! Great job. You earned 10 points.";
        feedbackElement.classList.add("success");
    } else {
        answerButtons[selectedIndex].classList.add("wrong");
        feedbackElement.textContent =
            "Not quite! The correct answer is " + item.answers[item.correct] + ".";
        feedbackElement.classList.add("error");
    }

    nextBtn.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "See My Result";
    }
}

// PINDAH KE PERTANYAAN BERIKUTNYA
function nextQuestion() {
    if (!answered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// MENAMPILKAN HASIL AKHIR
function showResult() {
    progressBar.style.width = "100%";
    progressText.textContent = "100% completed";
    progressTrack.setAttribute("aria-valuenow", questions.length);
    finalScoreElement.textContent = score;

    if (score === 100) {
        resultMessage.textContent = "Perfect score! You are a brilliant little scientist.";
    } else if (score >= 70) {
        resultMessage.textContent = "Excellent work! Your science knowledge is wonderful.";
    } else if (score >= 40) {
        resultMessage.textContent = "Good effort! Keep learning and exploring.";
    } else {
        resultMessage.textContent = "Keep practicing. Every question is a new discovery!";
    }

    showScreen("result");
}

// EVENT TOMBOL
startBtn.addEventListener("click", startGame);

instructionBtn.addEventListener("click", function() {
    showScreen("instructions");
});

backBtn.addEventListener("click", function() {
    showScreen("home");
});

playBtn.addEventListener("click", startGame);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", startGame);
