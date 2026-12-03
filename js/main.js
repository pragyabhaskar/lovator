
/* =========================================
   LOVATOR - MAIN JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}


/* =========================================
   FAQ ACCORDION
========================================= */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
        const answer = question.nextElementSibling;
        const icon = question.querySelector("span");

        if (!answer) return;

        const isOpen = question.getAttribute("aria-expanded") === "true";

        question.setAttribute("aria-expanded", String(!isOpen));
        answer.hidden = isOpen;

        if (icon) {
            icon.textContent = isOpen ? "+" : "−";
        }
    });
});


/* =========================================
   RANDOM SCENARIO QUESTION BANK
========================================= */

const scenarioBank = [

    {
        title: "The Constant Messages",
        description: "A friend expects you to reply to every message immediately. When you are busy studying and reply later, they say you clearly do not care about them.",
        options: [
            "Stop studying and reply every time.",
            "Explain that you cannot always reply immediately and that your time matters too.",
            "Give them your passwords so they can trust you."
        ],
        correct: 1,
        feedback: "You are allowed to have your own schedule. A healthy friendship or relationship makes room for school, rest and personal time."
    },

    {
        title: "The Uncomfortable Joke",
        description: "Someone repeatedly makes jokes about something personal. You tell them it makes you uncomfortable, but they say you are too sensitive.",
        options: [
            "Pretend it is funny so there is no argument.",
            "Explain again that the joke is hurtful and ask them to stop.",
            "Start making equally hurtful jokes about them."
        ],
        correct: 1,
        feedback: "Your discomfort deserves to be taken seriously. A respectful person should be willing to listen when you express a boundary."
    },

    {
        title: "The Personal Boundary",
        description: "Someone asks to read your private messages. You do not feel comfortable sharing them, but they say that privacy means you are hiding something.",
        options: [
            "Share everything to prove your honesty.",
            "Say that privacy is normal and you are not comfortable sharing private messages.",
            "Stop talking to everyone else."
        ],
        correct: 1,
        feedback: "Privacy is not the same as dishonesty. Trust should not require giving up all your personal space."
    },

    {
        title: "The Cancelled Plan",
        description: "A friend cancels plans at the last minute for the third time. You feel disappointed.",
        options: [
            "Never express your disappointment.",
            "Calmly explain how the repeated cancellations affect you.",
            "Cancel all their plans in return."
        ],
        correct: 1,
        feedback: "Honest communication helps. You can express disappointment without attacking the other person."
    },

    {
        title: "The New Friendship",
        description: "Someone you know becomes upset whenever you spend time with other friends.",
        options: [
            "Stop meeting your other friends.",
            "Explain that having multiple friendships is normal and does not mean you value them less.",
            "Ask permission before talking to anyone else."
        ],
        correct: 1,
        feedback: "Healthy relationships allow people to maintain friendships and connections outside of one relationship."
    },

    {
        title: "The Apology",
        description: "Someone apologises after repeatedly ignoring a boundary, but the same behaviour continues.",
        options: [
            "Assume an apology means everything is fixed.",
            "Pay attention to whether their actions change over time.",
            "Ignore your feelings because they said sorry."
        ],
        correct: 1,
        feedback: "An apology can be a good first step, but genuine accountability also involves changed behaviour."
    },

    {
        title: "The Group Chat",
        description: "A group chat starts making fun of someone who is not present. You feel uncomfortable with the conversation.",
        options: [
            "Join in so the group accepts you.",
            "Avoid participating and, if appropriate, say that the jokes are unfair.",
            "Forward the messages to more people."
        ],
        correct: 1,
        feedback: "You do not have to participate in behaviour that goes against your values. You can choose not to contribute."
    },

    {
        title: "The Study Time",
        description: "Someone gets annoyed because you want to focus on an upcoming exam instead of chatting.",
        options: [
            "Give up your study time every time they ask.",
            "Explain that your studies matter and suggest another time to talk.",
            "Stop studying altogether."
        ],
        correct: 1,
        feedback: "Your goals and responsibilities matter. People who respect you should understand that you have priorities beyond chatting."
    },

    {
        title: "The Password Request",
        description: "Someone says that if you really trust them, you should share your account password.",
        options: [
            "Share it to prove your trust.",
            "Explain that account privacy is important, even when you trust someone.",
            "Ask for their password in exchange."
        ],
        correct: 1,
        feedback: "Trust does not require sharing passwords. Keeping accounts private is a sensible digital boundary."
    },

    {
        title: "The Different Opinion",
        description: "You disagree with a friend about something important. They say you should agree if you really value the friendship.",
        options: [
            "Change your opinion to avoid disagreement.",
            "Respectfully explain your perspective while allowing them to have theirs.",
            "Insult them for disagreeing."
        ],
        correct: 1,
        feedback: "People can care about each other and still disagree. Respect does not mean having identical opinions."
    },

    {
        title: "The Repeated Teasing",
        description: "Someone keeps teasing you about your interests even after you ask them to stop.",
        options: [
            "Give up the interests you enjoy.",
            "Make your boundary clear and consider taking space if it continues.",
            "Assume all teasing is harmless."
        ],
        correct: 1,
        feedback: "Your interests deserve respect. Repeatedly ignoring a clearly expressed boundary is worth paying attention to."
    },

    {
        title: "The Unanswered Question",
        description: "You ask someone whether something is wrong. They say everything is fine, but seem distant.",
        options: [
            "Keep guessing until you discover the reason.",
            "Let them know you are available to talk, then give them some space.",
            "Assume you are definitely responsible."
        ],
        correct: 1,
        feedback: "You can invite honest communication, but you cannot force someone to talk. Avoid assuming responsibility without knowing the facts."
    },

    {
        title: "The Unwanted Photo",
        description: "Someone asks you to send a photo that you do not feel comfortable sharing.",
        options: [
            "Send it because they asked repeatedly.",
            "Say no. You do not need to justify a boundary about your privacy.",
            "Send it so they will not be upset."
        ],
        correct: 1,
        feedback: "You never have to share a photo you are uncomfortable sharing. Pressure is not consent. If someone keeps pressuring or threatening you, seek help from a trusted adult."
    },

    {
        title: "The Public Argument",
        description: "A disagreement happens in front of other people. The other person starts making personal comments about you.",
        options: [
            "Respond with personal insults.",
            "Try to keep the conversation respectful and step away if it becomes hurtful.",
            "Accept the comments without saying anything ever again."
        ],
        correct: 1,
        feedback: "Disagreements do not justify humiliation. You can pause a conversation and return to it when both people are calmer."
    },

    {
        title: "The Different Interests",
        description: "Your friend enjoys a hobby you do not enjoy. They say you should stop your own hobbies and join theirs instead.",
        options: [
            "Give up your interests.",
            "Explain that both of you can enjoy different things.",
            "Tell them their hobby is stupid."
        ],
        correct: 1,
        feedback: "Individual interests are healthy. You do not have to share every hobby to have a meaningful connection."
    },

    {
        title: "The Constant Checking",
        description: "Someone keeps asking where you are and who you are with. They become angry when you do not answer immediately.",
        options: [
            "Allow constant checking because it means they care.",
            "Explain what communication feels comfortable and recognise that monitoring is not healthy.",
            "Stop going out completely."
        ],
        correct: 1,
        feedback: "Care and control are not the same thing. You deserve privacy and freedom to go about your day."
    },

    {
        title: "The One-Sided Effort",
        description: "You are usually the one making plans, starting conversations and apologising after disagreements.",
        options: [
            "Keep doing everything because that is your responsibility.",
            "Think about whether the effort feels mutual and communicate how you feel.",
            "Assume the other person can never change."
        ],
        correct: 1,
        feedback: "Relationships need effort from both sides. It is reasonable to talk about how the connection feels to you."
    },

    {
        title: "The Rumour",
        description: "You hear a rumour about someone you care about. You are not sure whether it is true.",
        options: [
            "Immediately spread it to others.",
            "Avoid spreading unverified information and communicate respectfully if clarification is needed.",
            "Assume the worst without asking."
        ],
        correct: 1,
        feedback: "Rumours can cause unnecessary harm. It is better not to treat unverified information as fact."
    },

    {
        title: "The Uncomfortable Request",
        description: "Someone asks you to do something you do not want to do. They keep saying, 'If you cared, you would do it.'",
        options: [
            "Agree because you do not want to disappoint them.",
            "Say no and recognise that care should not be used to pressure you.",
            "Ignore your own comfort."
        ],
        correct: 1,
        feedback: "Your choices should be respected. Emotional pressure does not make an uncomfortable request okay."
    },

    {
        title: "The Need for Space",
        description: "You have had a tiring day and want some time alone. A friend takes it personally.",
        options: [
            "Never ask for space again.",
            "Explain that needing time alone does not mean you do not value the friendship.",
            "Stop responding without any explanation."
        ],
        correct: 1,
        feedback: "Needing rest or personal space is normal. Healthy connections make room for individual needs."
    }

];


/* =========================================
   SCENARIO ELEMENTS
========================================= */

const scenarioBox = document.getElementById("scenario-box");
const scenarioComplete = document.getElementById("scenario-complete");

const scenarioNumber = document.getElementById("scenario-number");
const scenarioTotal = document.getElementById("scenario-total");
const scenarioTitle = document.getElementById("scenario-title");
const scenarioDescription = document.getElementById("scenario-description");
const scenarioOptions = document.getElementById("scenario-options");
const scenarioFeedback = document.getElementById("scenario-feedback");
const nextScenarioButton = document.getElementById("next-scenario");
const restartButton = document.getElementById("restart-scenarios");
const progressBar = document.getElementById("scenario-progress-bar");


/* =========================================
   RANDOM SHUFFLE
========================================= */

function shuffleScenarios(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


/* =========================================
   SCENARIO STATE
========================================= */

let scenarios = [];
let currentScenarioIndex = 0;
let answered = false;


/* =========================================
   START / RESTART
========================================= */

function startScenarios() {
    scenarios = shuffleScenarios(scenarioBank);

    currentScenarioIndex = 0;

    if (scenarioBox) {
        scenarioBox.hidden = false;
    }

    if (scenarioComplete) {
        scenarioComplete.hidden = true;
    }

    loadScenario();
}


/* =========================================
   LOAD SCENARIO
========================================= */

function loadScenario() {
    if (!scenarioTitle || !scenarioDescription || !scenarioOptions) {
        return;
    }

    const scenario = scenarios[currentScenarioIndex];

    if (!scenario) {
        showScenarioComplete();
        return;
    }

    answered = false;

    scenarioNumber.textContent =
        `Scenario ${currentScenarioIndex + 1}`;

    scenarioTotal.textContent =
        `of ${scenarios.length}`;

    scenarioTitle.textContent = scenario.title;
    scenarioDescription.textContent = scenario.description;

    scenarioOptions.innerHTML = "";

    scenarioFeedback.hidden = true;
    scenarioFeedback.textContent = "";

    nextScenarioButton.hidden = true;

    const progress = (currentScenarioIndex / scenarios.length) * 100;

    progressBar.style.width = `${progress}%`;

    scenario.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "scenario-option";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const optionText = document.createElement("span");
        optionText.className = "option-text";
        optionText.textContent = option;

        button.appendChild(letter);
        button.appendChild(optionText);

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        scenarioOptions.appendChild(button);
    });
}


/* =========================================
   CHECK ANSWER
========================================= */

function checkAnswer(selectedIndex, selectedButton) {
    if (answered) return;

    answered = true;

    const scenario = scenarios[currentScenarioIndex];
    const allButtons = scenarioOptions.querySelectorAll(".scenario-option");

    allButtons.forEach(button => {
        button.disabled = true;
    });

    selectedButton.classList.add("selected");

    if (selectedIndex === scenario.correct) {
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("incorrect");

        const correctButton = allButtons[scenario.correct];

        if (correctButton) {
            correctButton.classList.add("correct");
        }
    }

    scenarioFeedback.textContent = scenario.feedback;
    scenarioFeedback.hidden = false;

    nextScenarioButton.hidden = false;

    if (currentScenarioIndex === scenarios.length - 1) {
        nextScenarioButton.textContent = "Finish Scenarios →";
    } else {
        nextScenarioButton.textContent = "Next Scenario →";
    }
}


/* =========================================
   NEXT SCENARIO
========================================= */

if (nextScenarioButton) {
    nextScenarioButton.addEventListener("click", () => {
        if (!answered) return;

        currentScenarioIndex++;

        if (currentScenarioIndex >= scenarios.length) {
            showScenarioComplete();
        } else {
            loadScenario();
        }
    });
}


/* =========================================
   COMPLETION SCREEN
========================================= */

function showScenarioComplete() {
    if (scenarioBox) {
        scenarioBox.hidden = true;
    }

    if (scenarioComplete) {
        scenarioComplete.hidden = false;
    }

    if (progressBar) {
        progressBar.style.width = "100%";
    }
}


/* =========================================
   RESTART WITH A NEW RANDOM ORDER
========================================= */

if (restartButton) {
    restartButton.addEventListener("click", () => {
        startScenarios();
    });
}


/* =========================================
   INITIALISE
   Every page refresh starts a new shuffle.
========================================= */

if (
    scenarioBox &&
    scenarioComplete &&
    scenarioOptions &&
    scenarioTitle &&
    scenarioDescription
) {
    startScenarios();
}
