
/* ========================================
   LOVATOR - LOVE CALCULATOR
======================================== */


/* ========================================
   1. QUESTION BANK

   Each answer has a score:
   0 = lowest
   1 = low
   2 = medium
   3 = highest

   These questions measure playful
   compatibility, not actual feelings.
======================================== */

const questions = [

    {
        question: "How often do you two talk?",
        answers: [
            { text: "Almost never", score: 0 },
            { text: "Occasionally", score: 1 },
            { text: "Pretty regularly", score: 2 },
            { text: "Almost every day", score: 3 }
        ]
    },

    {
        question: "How comfortable are your conversations?",
        answers: [
            { text: "We barely know what to say", score: 0 },
            { text: "A little awkward sometimes", score: 1 },
            { text: "Usually comfortable", score: 2 },
            { text: "We can talk about almost anything", score: 3 }
        ]
    },

    {
        question: "How many interests do you think you share?",
        answers: [
            { text: "Almost none that I know of", score: 0 },
            { text: "Maybe one or two", score: 1 },
            { text: "Quite a few", score: 2 },
            { text: "A lot of them!", score: 3 }
        ]
    },

    {
        question: "When you talk, how well do you listen to each other?",
        answers: [
            { text: "We don't really have conversations", score: 0 },
            { text: "Sometimes we listen", score: 1 },
            { text: "We usually pay attention", score: 2 },
            { text: "We genuinely listen and respond", score: 3 }
        ]
    },

    {
        question: "How easy is it to make each other laugh?",
        answers: [
            { text: "We haven't really laughed together", score: 0 },
            { text: "It happens sometimes", score: 1 },
            { text: "We laugh quite often", score: 2 },
            { text: "Our humour matches perfectly!", score: 3 }
        ]
    },

    {
        question: "How much do your personalities seem to match?",
        answers: [
            { text: "Very different", score: 0 },
            { text: "A few similarities", score: 1 },
            { text: "Quite similar in some ways", score: 2 },
            { text: "We seem to understand each other well", score: 3 }
        ]
    },

    {
        question: "How comfortable are you being yourself around them?",
        answers: [
            { text: "Not comfortable yet", score: 0 },
            { text: "A little comfortable", score: 1 },
            { text: "Mostly comfortable", score: 2 },
            { text: "Completely myself!", score: 3 }
        ]
    },

    {
        question: "How do you usually feel after a conversation?",
        answers: [
            { text: "Still unsure what to think", score: 0 },
            { text: "A little happier", score: 1 },
            { text: "Pretty good!", score: 2 },
            { text: "Happy and understood", score: 3 }
        ]
    },

    {
        question: "How well do you respect each other's personal space?",
        answers: [
            { text: "We haven't really figured that out", score: 0 },
            { text: "It can be a little unclear", score: 1 },
            { text: "Usually quite well", score: 2 },
            { text: "We respect each other's boundaries", score: 3 }
        ]
    },

    {
        question: "How would you describe your overall connection?",
        answers: [
            { text: "We're still strangers", score: 0 },
            { text: "We're getting to know each other", score: 1 },
            { text: "There's a nice connection", score: 2 },
            { text: "We get along really well!", score: 3 }
        ]
    }

];


/* ========================================
   2. ELEMENTS
======================================== */

const introSection = document.getElementById("intro");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");

const yourNameInput = document.getElementById("yourName");
const theirNameInput = document.getElementById("theirName");
const nameError = document.getElementById("name-error");

const startButton = document.getElementById("start-button");

const questionCount = document.getElementById("question-count");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const answerError = document.getElementById("answer-error");

const progressBar = document.getElementById("quiz-progress-bar");

const previousButton = document.getElementById("previous-button");
const skipButton = document.getElementById("skip-button");
const nextButton = document.getElementById("next-button");
const submitButton = document.getElementById("submit-button");

const giftBox = document.getElementById("gift-box");
const giftMessage = document.getElementById("gift-message");
const revealButton = document.getElementById("reveal-button");

const resultCard = document.getElementById("result-card");
const resultNames = document.getElementById("result-names");
const resultPercentage = document.getElementById("result-percentage");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const answeredCount = document.getElementById("answered-count");

const replayButton = document.getElementById("replay-button");


/* ========================================
   3. QUIZ STATE
======================================== */

let currentQuestion = 0;

let yourName = "";
let theirName = "";

/*
   null means unanswered or skipped.
   A number means the selected answer's score.
*/

let answers = Array(questions.length).fill(null);

let revealStarted = false;


/* ========================================
   4. START QUIZ
======================================== */

startButton.addEventListener("click", function () {

    yourName = yourNameInput.value.trim();
    theirName = theirNameInput.value.trim();

    if (!yourName || !theirName) {

        nameError.textContent =
            "Please enter both names before continuing.";

        return;

    }

    nameError.textContent = "";

    answers = Array(questions.length).fill(null);

    currentQuestion = 0;

    introSection.hidden = true;
    quizSection.hidden = false;
    resultSection.hidden = true;

    loadQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ========================================
   5. LOAD QUESTION
======================================== */

function loadQuestion() {

    const question = questions[currentQuestion];

    questionCount.textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    questionText.textContent = question.question;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answerOptions.innerHTML = "";

    answerError.textContent = "";

    previousButton.disabled = currentQuestion === 0;

    /*
       Change Next to Submit on the last question.
    */

    const isLastQuestion =
        currentQuestion === questions.length - 1;

    nextButton.hidden = isLastQuestion;
    submitButton.hidden = !isLastQuestion;

    skipButton.textContent =
        isLastQuestion ? "Skip & Submit" : "Skip";

    /*
       Create answer buttons.
    */

    question.answers.forEach(function (answer, index) {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        const letter = document.createElement("span");

        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const text = document.createElement("span");

        text.textContent = answer.text;

        button.appendChild(letter);
        button.appendChild(text);

        /*
           Restore previously selected answer.
        */

        if (answers[currentQuestion] === answer.score) {

            button.classList.add("selected");

        }

        button.addEventListener("click", function () {

            selectAnswer(answer.score, button);

        });

        answerOptions.appendChild(button);

    });

}


/* ========================================
   6. SELECT ANSWER
======================================== */

function selectAnswer(score, selectedButton) {

    answers[currentQuestion] = score;

    const allButtons =
        answerOptions.querySelectorAll(".answer-option");

    allButtons.forEach(function (button) {

        button.classList.remove("selected");

    });

    selectedButton.classList.add("selected");

    answerError.textContent = "";

}


/* ========================================
   7. NEXT QUESTION
======================================== */

nextButton.addEventListener("click", function () {

    if (answers[currentQuestion] === null) {

        answerError.textContent =
            "Choose an answer or skip this question.";

        return;

    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    }

});


/* ========================================
   8. PREVIOUS QUESTION
======================================== */

previousButton.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();

    }

});


/* ========================================
   9. SKIP QUESTION
======================================== */

skipButton.addEventListener("click", function () {

    /*
       Skipping removes any previous answer
       for the current question.
    */

    answers[currentQuestion] = null;

    if (currentQuestion === questions.length - 1) {

        showResult();

        return;

    }

    currentQuestion++;

    loadQuestion();

});


/* ========================================
   10. SUBMIT QUIZ
======================================== */

submitButton.addEventListener("click", function () {

    if (answers[currentQuestion] === null) {

        answerError.textContent =
            "Choose an answer or use Skip & Submit.";

        return;

    }

    showResult();

});


/* ========================================
   11. CALCULATE RESULT
======================================== */

function calculateScore() {

    const answeredQuestions =
        answers.filter(answer => answer !== null);

    const totalAnswered = answeredQuestions.length;

    if (totalAnswered === 0) {

        return null;

    }

    const totalScore = answeredQuestions.reduce(
        (sum, score) => sum + score,
        0
    );

    const maximumScore = totalAnswered * 3;

    const percentage = Math.round(
        (totalScore / maximumScore) * 100
    );

    return {
        percentage,
        totalAnswered
    };

}


/* ========================================
   12. RESULT MESSAGES
======================================== */

function getResultDetails(score) {

    if (score <= 30) {

        return {
            title: "Just getting started 🌱",

            message:
                "Every connection has its own pace. You may still be getting to know each other, and that's completely okay."
        };

    }

    if (score <= 50) {

        return {
            title: "A little spark ✨",

            message:
                "There are a few things you seem to have in common. Give yourself time to understand the connection better."
        };

    }

    if (score <= 70) {

        return {
            title: "Something interesting 💗",

            message:
                "Your answers suggest some shared interests and comfortable moments. That's a nice place to start!"
        };

    }

    if (score <= 85) {

        return {
            title: "Promising connection 💞",

            message:
                "Your answers point towards several similarities and positive interactions. Keep enjoying the connection naturally."
        };

    }

    return {
        title: "The stars are vibing! 🌟",

        message:
            "Your answers suggest plenty of similarities and comfortable interactions. What a fun result!"
    };

}


/* ========================================
   13. SHOW RESULT SCREEN
======================================== */

function showResult() {

    const result = calculateScore();

    if (!result) {

        answerError.textContent =
            "Please answer at least one question to calculate a score.";

        return;

    }

    quizSection.hidden = true;
    resultSection.hidden = false;

    resultCard.hidden = true;

    revealStarted = false;

    giftBox.classList.remove("wiggling", "opening");

    giftMessage.textContent =
        "A little suspense never hurt... 💗";

    revealButton.hidden = false;

    resultNames.textContent =
        `${yourName} ❤️ ${theirName}`;

    resultPercentage.textContent =
        `${result.percentage}%`;

    const details = getResultDetails(result.percentage);

    resultTitle.textContent = details.title;

    resultMessage.textContent = details.message;

    answeredCount.textContent =
        `Based on ${result.totalAnswered} of ${questions.length} answered questions.`;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ========================================
   14. GIFT BOX REVEAL
======================================== */

revealButton.addEventListener("click", function () {

    if (revealStarted) return;

    revealStarted = true;

    revealButton.disabled = true;

    giftMessage.textContent =
        "Wait for it... 💗";

    giftBox.classList.add("wiggling");

    /*
       Build suspense before opening the gift.
    */

    setTimeout(function () {

        giftBox.classList.remove("wiggling");

        giftBox.classList.add("opening");

        giftMessage.textContent =
            "Here comes your result! ✨";

    }, 1700);


    /*
       Reveal result card.
    */

    setTimeout(function () {

        giftBox.style.display = "none";

        giftMessage.textContent =
            "Your result is here! 💕";

        resultCard.hidden = false;

        revealButton.hidden = true;

        resultCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 2500);

});


/* ========================================
   15. REPLAY
======================================== */

replayButton.addEventListener("click", function () {

    currentQuestion = 0;

    answers = Array(questions.length).fill(null);

    resultCard.hidden = true;

    giftBox.style.display = "block";

    giftBox.classList.remove("wiggling", "opening");

    revealButton.hidden = false;
    revealButton.disabled = false;

    revealStarted = false;

    resultSection.hidden = true;
    introSection.hidden = false;

    yourNameInput.value = yourName;
    theirNameInput.value = theirName;

    nameError.textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

