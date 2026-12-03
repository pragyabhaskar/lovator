
// LOVATOR - MAIN JAVASCRIPT

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// FAQ ACCORDION

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const faqItem = question.parentElement;

        faqItem.classList.toggle("active");

        const symbol = question.querySelector("span");

        symbol.textContent =
            faqItem.classList.contains("active") ? "−" : "+";

    });

});


// CONSOLE MESSAGE

console.log("Welcome to Lovator! ♡");


// LOVATOR INTERACTIVE SCENARIOS

const scenarios = [
    {
        title: "The Constant Messages",
        description:
            "Someone expects you to reply immediately to every message. When you're busy studying, they get upset and say you don't care about them.",
        options: [
            {
                text: "Stop studying and reply every time.",
                correct: false,
                feedback:
                    "You are allowed to have your own time and responsibilities. A healthy connection respects that you cannot always reply immediately."
            },
            {
                text: "Explain that you may be busy and will reply when you can.",
                correct: true,
                feedback:
                    "Exactly! Communication matters, but so does personal time. People can care about each other without being available every second."
            },
            {
                text: "Ignore them forever without explaining anything.",
                correct: false,
                feedback:
                    "Taking space is okay, but when it feels safe and appropriate, communicating your boundaries can prevent misunderstandings."
            }
        ]
    },

    {
        title: "The Uncomfortable Joke",
        description:
            "A friend makes jokes about something personal you shared. You feel uncomfortable, but they say you're being too sensitive.",
        options: [
            {
                text: "Laugh along so nobody gets upset.",
                correct: false,
                feedback:
                    "You don't have to pretend something is funny when it hurts or embarrasses you."
            },
            {
                text: "Tell them calmly that the joke made you uncomfortable.",
                correct: true,
                feedback:
                    "Good choice! You can express how something affected you. A respectful friend should be willing to listen."
            },
            {
                text: "Make an even more hurtful joke about them.",
                correct: false,
                feedback:
                    "Retaliation can make the situation worse. Expressing your feelings and setting a boundary is a healthier approach."
            }
        ]
    },

    {
        title: "The Personal Boundary",
        description:
            "Someone asks to read your private conversations. You say no, but they insist that people who trust each other should have no secrets.",
        options: [
            {
                text: "Hand over your phone to prove your trust.",
                correct: false,
                feedback:
                    "Trust does not mean giving up all privacy. You are allowed to keep personal conversations private."
            },
            {
                text: "Explain that privacy is important to you.",
                correct: true,
                feedback:
                    "Exactly! Privacy and trust can exist together. A healthy relationship does not require access to everything."
            },
            {
                text: "Let them decide what privacy you're allowed to have.",
                correct: false,
                feedback:
                    "Your personal boundaries matter. Another person should not get to decide that you have no right to privacy."
            }
        ]
    }
];

let currentScenario = 0;

const scenarioNumber = document.getElementById("scenario-number");
const scenarioTitle = document.getElementById("scenario-title");
const scenarioDescription =
    document.getElementById("scenario-description");
const scenarioOptions = document.getElementById("scenario-options");
const scenarioFeedback =
    document.getElementById("scenario-feedback");
const nextScenarioButton =
    document.getElementById("next-scenario");

function loadScenario() {
    const scenario = scenarios[currentScenario];

    scenarioNumber.textContent =
        `SCENARIO ${currentScenario + 1} OF ${scenarios.length}`;

    scenarioTitle.textContent = scenario.title;
    scenarioDescription.textContent = scenario.description;

    scenarioOptions.innerHTML = "";
    scenarioFeedback.hidden = true;
    nextScenarioButton.hidden = true;

    scenario.options.forEach((option) => {
        const button = document.createElement("button");

        button.className = "scenario-option";
        button.type = "button";
        button.textContent = option.text;

        button.addEventListener("click", () => {
            checkAnswer(option, button);
        });

        scenarioOptions.appendChild(button);
    });
}

function checkAnswer(selectedOption, selectedButton) {
    const allOptions =
        scenarioOptions.querySelectorAll(".scenario-option");

    // Prevent choosing multiple answers
    allOptions.forEach((button) => {
        button.disabled = true;
    });

    selectedButton.classList.add("selected");

    const heading = selectedOption.correct
        ? "Good thinking! 💗"
        : "Let's think about this!";

    scenarioFeedback.innerHTML = "";

    const feedbackHeading = document.createElement("strong");
    feedbackHeading.textContent = heading;

    const feedbackText = document.createElement("p");
    feedbackText.textContent = selectedOption.feedback;

    scenarioFeedback.appendChild(feedbackHeading);
    scenarioFeedback.appendChild(feedbackText);

    scenarioFeedback.hidden = false;

    nextScenarioButton.hidden = false;

    if (currentScenario === scenarios.length - 1) {
        nextScenarioButton.textContent = "Start again ↻";
    } else {
        nextScenarioButton.textContent = "Next scenario →";
    }
}

nextScenarioButton.addEventListener("click", () => {
    currentScenario++;

    if (currentScenario >= scenarios.length) {
        currentScenario = 0;
    }

    loadScenario();
});

// Load the first scenario
if (scenarioOptions && nextScenarioButton) {
    loadScenario();
}


