
// ========================================
// LOVATOR - MAIN JAVASCRIPT
// ========================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}


// FAQ ACCORDION

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach(function (item) {
            item.classList.remove("active");

            const button = item.querySelector(".faq-question");

            if (button) {
                button.setAttribute("aria-expanded", "false");

                const symbol = button.querySelector("span");
                if (symbol) symbol.textContent = "+";
            }
        });

        if (!isActive) {
            faqItem.classList.add("active");
            question.setAttribute("aria-expanded", "true");

            const symbol = question.querySelector("span");
            if (symbol) symbol.textContent = "−";
        }
    });
});


// CONSOLE MESSAGE

console.log("Welcome to Lovator! ♡");


// ========================================
// PHASE 2 - INTERACTIVE SCENARIOS
// ========================================

const scenarios = [

    {
        title: "The Constant Messages",
        description: "Someone expects you to reply immediately to every message. When you're busy studying, they get upset and say you don't care about them.",
        question: "What would be the healthiest response?",
        options: [
            {
                text: "Stop studying and reply every time.",
                correct: false,
                feedback: "You are allowed to have your own time and responsibilities. A healthy connection respects that you cannot always reply immediately."
            },
            {
                text: "Explain that you may be busy and will reply when you can.",
                correct: true,
                feedback: "Exactly! Communication matters, but so does personal time. People can care about each other without being available every second."
            },
            {
                text: "Ignore them forever without explaining anything.",
                correct: false,
                feedback: "Taking space is okay, but when it feels safe and appropriate, communicating your boundaries can prevent misunderstandings."
            }
        ]
    },

    {
        title: "The Uncomfortable Joke",
        description: "A friend makes jokes about something personal you shared. You feel uncomfortable, but they say you're being too sensitive.",
        question: "What would be the healthiest response?",
        options: [
            {
                text: "Laugh along so nobody gets upset.",
                correct: false,
                feedback: "You don't have to pretend something is funny when it hurts or embarrasses you."
            },
            {
                text: "Tell them calmly that the joke made you uncomfortable.",
                correct: true,
                feedback: "Good choice! You can express how something affected you. A respectful friend should be willing to listen."
            },
            {
                text: "Make an even more hurtful joke about them.",
                correct: false,
                feedback: "Retaliation can make the situation worse. Expressing your feelings and setting a boundary is a healthier approach."
            }
        ]
    },

    {
        title: "The Personal Boundary",
        description: "Someone asks to read your private conversations. You say no, but they insist that people who trust each other should have no secrets.",
        question: "What would be the healthiest response?",
        options: [
            {
                text: "Hand over your phone to prove your trust.",
                correct: false,
                feedback: "Trust does not mean giving up all privacy. You are allowed to keep personal conversations private."
            },
            {
                text: "Explain that privacy is important to you.",
                correct: true,
                feedback: "Exactly! Privacy and trust can exist together. A healthy relationship does not require access to everything."
            },
            {
                text: "Let them decide what privacy you're allowed to have.",
                correct: false,
                feedback: "Your personal boundaries matter. Another person should not get to decide that you have no right to privacy."
            }
        ]
    }

];


// SCENARIO ELEMENTS

let currentScenario = 0;
let answered = false;

const scenarioNumber = document.getElementById("scenario-number");
const scenarioTitle = document.getElementById("scenario-title");
const scenarioDescription = document.getElementById("scenario-description");
const scenarioQuestion = document.getElementById("scenario-question");
const scenarioOptions = document.getElementById("scenario-options");
const scenarioFeedback = document.getElementById("scenario-feedback");
const nextScenarioButton = document.getElementById("next-scenario");
const progressBar = document.getElementById("scenario-progress-bar");


// LOAD SCENARIO

function loadScenario() {

    if (
        !scenarioNumber ||
        !scenarioTitle ||
        !scenarioDescription ||
        !scenarioOptions ||
        !scenarioFeedback ||
        !nextScenarioButton
    ) {
        return;
    }

    const scenario = scenarios[currentScenario];

    answered = false;

    scenarioNumber.textContent =
        `SCENARIO ${currentScenario + 1} OF ${scenarios.length}`;

    scenarioTitle.textContent = scenario.title;
    scenarioDescription.textContent = scenario.description;

    if (scenarioQuestion) {
        scenarioQuestion.textContent = scenario.question;
    }

    // Progress bar
    if (progressBar) {
        progressBar.style.width =
            `${((currentScenario + 1) / scenarios.length) * 100}%`;
    }

    // Clear old options
    scenarioOptions.replaceChildren();

    // Reset feedback
    scenarioFeedback.replaceChildren();
    scenarioFeedback.hidden = true;
    scenarioFeedback.className = "scenario-feedback";

    // Hide next button
    nextScenarioButton.hidden = true;

    // Create separate answer buttons
    scenario.options.forEach(function (option, index) {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "scenario-option";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const text = document.createElement("span");
        text.className = "option-text";
        text.textContent = option.text;

        button.appendChild(letter);
        button.appendChild(text);

        button.addEventListener("click", function () {
            checkAnswer(index, button);
        });

        scenarioOptions.appendChild(button);
    });

}


// CHECK ANSWER

function checkAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    answered = true;

    const scenario = scenarios[currentScenario];
    const selectedOption = scenario.options[selectedIndex];

    const allOptions =
        scenarioOptions.querySelectorAll(".scenario-option");

    // Disable all options
    allOptions.forEach(function (button) {
        button.disabled = true;
    });

    // Highlight selected answer
    selectedButton.classList.add("selected");

    if (selectedOption.correct) {
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("reflect");
    }

    // Feedback heading
    const heading = document.createElement("strong");

    heading.textContent = selectedOption.correct
        ? "Good thinking! ♡"
        : "Let's think about this!";

    // Feedback paragraph
    const feedbackText = document.createElement("p");
    feedbackText.textContent = selectedOption.feedback;

    scenarioFeedback.replaceChildren(heading, feedbackText);

    scenarioFeedback.className = selectedOption.correct
        ? "scenario-feedback correct"
        : "scenario-feedback reflect";

    scenarioFeedback.hidden = false;

    // Next button
    nextScenarioButton.hidden = false;

    nextScenarioButton.textContent =
        currentScenario === scenarios.length - 1
            ? "Start again ↻"
            : "Next scenario →";
}


// NEXT SCENARIO / RESTART

if (nextScenarioButton) {

    nextScenarioButton.addEventListener("click", function () {

        currentScenario++;

        if (currentScenario >= scenarios.length) {
            currentScenario = 0;
        }

        loadScenario();

    });

}


// INITIALIZE

loadScenario();
