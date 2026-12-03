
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

        // Close other FAQ items
        document.querySelectorAll(".faq-item").forEach(function (item) {

            item.classList.remove("active");

            const button = item.querySelector(".faq-question");

            if (button) {
                button.setAttribute("aria-expanded", "false");
                button.querySelector("span").textContent = "+";
            }

        });

        // Toggle selected FAQ
        if (!isActive) {

            faqItem.classList.add("active");

            question.setAttribute("aria-expanded", "true");
            question.querySelector("span").textContent = "−";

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


// ELEMENTS

let currentScenario = 0;
let answered = false;

const scenarioNumber = document.getElementById("scenario-number");
const scenarioTitle = document.getElementById("scenario-title");
const scenarioDescription = document.getElementById("scenario-description");
const scenarioOptions = document.getElementById("scenario-options");
const scenarioFeedback = document.getElementById("scenario-feedback");
const nextScenarioButton = document.getElementById("next-scenario");
const progressBar = document.getElementById("scenario-progress-bar");


// LOAD SCENARIO

function loadScenario() {

    if (!scenarioOptions || !scenarioTitle) return;

    const scenario = scenarios[currentScenario];

    answered = false;

    // Update scenario information
    scenarioNumber.textContent =
        `SCENARIO ${currentScenario + 1} OF ${scenarios.length}`;

    scenarioTitle.textContent = scenario.title;

    scenarioDescription.textContent = scenario.description;

    // Update progress bar
    if (progressBar) {
        progressBar.style.width =
            `${((currentScenario + 1) / scenarios.length) * 100}%`;
    }

    // Clear previous options
    scenarioOptions.innerHTML = "";

    // Hide previous feedback
    scenarioFeedback.hidden = true;
    scenarioFeedback.innerHTML = "";
    scenarioFeedback.className = "scenario-feedback";

    // Hide next button
    nextScenarioButton.hidden = true;

    // Create option buttons
    scenario.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "scenario-option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option.text}`;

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

    // Disable all options
    const allOptions =
        scenarioOptions.querySelectorAll(".scenario-option");

    allOptions.forEach(button => {
        button.disabled = true;
    });

    // Highlight selected option
    selectedButton.classList.add("selected");

    if (selectedOption.correct) {
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("reflect");
    }

    // Feedback
    const heading = document.createElement("strong");

    heading.textContent = selectedOption.correct
        ? "Good thinking! ♡"
        : "Let's think about this!";

    const feedbackText = document.createElement("p");

    feedbackText.textContent = selectedOption.feedback;

    scenarioFeedback.innerHTML = "";

    scenarioFeedback.appendChild(heading);
    scenarioFeedback.appendChild(feedbackText);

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

if (
    scenarioOptions &&
    nextScenarioButton &&
    scenarioTitle &&
    scenarioDescription &&
    scenarioNumber &&
    scenarioFeedback
) {
    loadScenario();
}



// SCENARIO ELEMENTS

let currentScenario = 0;
let answered = false;

const scenarioNumber = document.getElementById("scenario-number");

const scenarioTitle = document.getElementById("scenario-title");

const scenarioDescription =
    document.getElementById("scenario-description");

const scenarioOptions =
    document.getElementById("scenario-options");

const scenarioFeedback =
    document.getElementById("scenario-feedback");

const nextScenarioButton =
    document.getElementById("next-scenario");

const progressBar =
    document.getElementById("scenario-progress-bar");


// LOAD SCENARIO

scenario.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "scenario-option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option.text}`;
    button.type = "button";

    button.addEventListener("click", () => {
        checkAnswer(index);
    });

    optionsContainer.appendChild(button);
});


// CHECK ANSWER

function checkAnswer(selectedOption, selectedButton) {

    if (answered) return;

    answered = true;

    const allOptions =
        scenarioOptions.querySelectorAll(".scenario-option");

    // Disable all options
    allOptions.forEach(function (button) {

        button.disabled = true;

    });

    // Highlight selected option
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


    // Feedback content
    const feedbackText = document.createElement("p");

    feedbackText.textContent = selectedOption.feedback;


    // Display feedback
    scenarioFeedback.innerHTML = "";

    scenarioFeedback.appendChild(heading);

    scenarioFeedback.appendChild(feedbackText);


    scenarioFeedback.className = selectedOption.correct
        ? "scenario-feedback correct"
        : "scenario-feedback reflect";

    scenarioFeedback.hidden = false;


    // Next button
    nextScenarioButton.hidden = false;

    if (currentScenario === scenarios.length - 1) {

        nextScenarioButton.textContent = "Start again ↻";

    } else {

        nextScenarioButton.textContent = "Next scenario →";

    }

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

if (
    scenarioOptions &&
    nextScenarioButton &&
    scenarioTitle
) {

    loadScenario();

}
