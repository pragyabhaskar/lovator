
// ========================================
// LOVATOR - MAIN JAVASCRIPT
// MOBILE NAVIGATION + SCENARIO ENGINE 2.0
// ========================================


// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

    // Close menu when switching back to desktop width

    window.addEventListener("resize", function () {

        if (window.innerWidth > 850) {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}


// ========================================
// 2. RANDOM SCENARIO ENGINE 2.0
// 20 QUESTIONS | 3 RANDOM QUESTIONS PER ROUND
// ========================================


// OPTION HELPER

function makeOption(text, correct, feedback) {
    return { text, correct, feedback };
}


// ========================================
// 3. QUESTION BANK
// ========================================

const scenarios = [

    {
        title: "The Constant Messages",
        description: "Someone expects you to reply immediately to every message. When you're busy studying, they get upset and say you don't care about them.",
        options: [
            makeOption("Stop studying and reply every time.", false,
                "You are allowed to have responsibilities and personal time. Caring about someone doesn't mean being available every second."),
            makeOption("Explain that you are busy and will reply when you can.", true,
                "Exactly! Healthy communication includes respecting each other's time and responsibilities."),
            makeOption("Ignore them forever without explaining anything.", false,
                "Taking space is okay, but when it feels safe, communicating your boundaries can prevent misunderstandings.")
        ]
    },

    {
        title: "The Uncomfortable Joke",
        description: "A friend makes jokes about something personal you shared. You feel uncomfortable, but they say you're being too sensitive.",
        options: [
            makeOption("Laugh along so nobody gets upset.", false,
                "You don't have to pretend something is funny when it makes you uncomfortable."),
            makeOption("Tell them calmly that the joke bothered you.", true,
                "Good thinking! You can express how someone's actions affect you. A respectful friend should listen."),
            makeOption("Make an even more hurtful joke about them.", false,
                "Retaliation can escalate things. Expressing your feelings is a healthier approach.")
        ]
    },

    {
        title: "The Personal Boundary",
        description: "Someone asks to read your private conversations. You say no, but they insist that people who trust each other should have no secrets.",
        options: [
            makeOption("Hand over your phone to prove your trust.", false,
                "Trust does not mean surrendering all privacy. You are allowed to have private conversations."),
            makeOption("Explain that privacy is important to you.", true,
                "Exactly! Privacy and trust can exist together. Nobody is automatically entitled to access your private messages."),
            makeOption("Let them decide what privacy you're allowed to have.", false,
                "Your privacy is your own. Another person should not control your personal boundaries.")
        ]
    },

    {
        title: "The Forgotten Plans",
        description: "A friend cancels plans with you for the second time. You feel disappointed, but they haven't explained why.",
        options: [
            makeOption("Assume they don't value your friendship.", false,
                "There could be several reasons. Avoid assuming someone's intentions without understanding the situation."),
            makeOption("Tell them how you feel and ask what happened.", true,
                "Well done! Honest communication gives both people an opportunity to understand each other."),
            makeOption("Cancel all future plans without saying anything.", false,
                "You can reconsider your plans, but communicating your feelings may help clarify the situation.")
        ]
    },

    {
        title: "The Friendship Test",
        description: "Someone says that if you are really their friend, you should stop spending time with another friend they dislike.",
        options: [
            makeOption("Stop talking to the other friend.", false,
                "Friendship should not require you to abandon other healthy connections."),
            makeOption("Explain that you can have more than one friendship.", true,
                "Exactly! Healthy friendships allow independence and respect other social connections."),
            makeOption("Start an argument between both friends.", false,
                "Creating conflict won't solve the issue. Clear communication is a better approach.")
        ]
    },

    {
        title: "The One-Sided Apology",
        description: "After an argument, you notice that you're always the one apologising, even when both people contributed to the disagreement.",
        options: [
            makeOption("Keep apologising just to end every argument.", false,
                "Peace should not depend on one person accepting all the blame."),
            makeOption("Discuss how responsibility should be shared.", true,
                "Good choice! Both people should be willing to acknowledge their actions and take responsibility."),
            makeOption("Never apologise again, regardless of what happens.", false,
                "Taking responsibility for your own mistakes matters too. The goal is mutual accountability.")
        ]
    },

    {
        title: "The Social Media Password",
        description: "A person asks for your social media password and says sharing it is the ultimate proof of trust.",
        options: [
            makeOption("Share it because refusing might upset them.", false,
                "You should not have to give up account privacy to prove that you trust someone."),
            makeOption("Politely explain that your account is private.", true,
                "Exactly! Digital privacy is an important personal boundary."),
            makeOption("Ask for all their passwords in return.", false,
                "Making privacy conditional doesn't solve the problem. Both people deserve independent privacy.")
        ]
    },

    {
        title: "The Academic Competition",
        description: "A close friend becomes distant after you score higher than them in an examination.",
        options: [
            makeOption("Feel guilty about your achievement.", false,
                "You don't need to feel guilty for doing well. Your friend's feelings are not your responsibility to fix by hiding your success."),
            makeOption("Give them space and offer encouragement if appropriate.", true,
                "Good thinking! You can be considerate without diminishing your own achievements."),
            makeOption("Make fun of their marks.", false,
                "Comparing or humiliating someone can damage a friendship. Kindness matters, even during competition.")
        ]
    },

    {
        title: "The Group Chat",
        description: "Your friends create a group chat to make fun of someone from school. They expect you to participate.",
        options: [
            makeOption("Join in so you don't become the next target.", false,
                "Peer pressure can be difficult, but you don't have to participate in something that hurts another person."),
            makeOption("Avoid participating and express your discomfort.", true,
                "Exactly! You can make your own choices even when a group expects something different."),
            makeOption("Forward the messages to more people.", false,
                "Sharing hurtful messages can spread the harm further. Respecting people's dignity matters.")
        ]
    },

    {
        title: "The Sudden Silence",
        description: "Someone who usually talks to you regularly suddenly becomes less responsive. You don't know what's happening.",
        options: [
            makeOption("Immediately assume you've done something wrong.", false,
                "There may be many explanations for a change in communication. Don't automatically blame yourself."),
            makeOption("Ask if everything is okay and give them space.", true,
                "Good choice! A simple conversation can provide clarity without putting pressure on someone."),
            makeOption("Send repeated messages demanding an explanation.", false,
                "Repeated demands can create pressure. Give the other person room to respond.")
        ]
    },

    {
        title: "The Different Opinion",
        description: "You disagree with a close friend about an important topic. They say that a real friend would always agree with them.",
        options: [
            makeOption("Change your opinion just to avoid conflict.", false,
                "You can value a friendship while still having independent opinions."),
            makeOption("Respectfully explain your perspective.", true,
                "Exactly! Healthy connections leave room for disagreement and individual thinking."),
            makeOption("Tell them their opinion is stupid.", false,
                "Disagreement doesn't justify disrespect. You can challenge an idea without insulting someone.")
        ]
    },

    {
        title: "The Unwanted Advice",
        description: "You share a problem with a friend because you want someone to listen. Instead, they immediately start telling you what to do.",
        options: [
            makeOption("Pretend their advice helped.", false,
                "Your needs matter too. You can express what kind of support you were looking for."),
            makeOption("Tell them you mainly needed someone to listen.", true,
                "Well done! Communicating your needs helps others understand how to support you."),
            makeOption("Stop sharing anything with anyone.", false,
                "One misunderstanding doesn't mean you should avoid seeking support altogether.")
        ]
    },

    {
        title: "The Changing Interests",
        description: "You start enjoying a new hobby, but someone close to you repeatedly says it's boring and that you should spend your time differently.",
        options: [
            makeOption("Give up the hobby to keep them happy.", false,
                "Your interests and individuality deserve space. You don't have to abandon harmless hobbies for someone else's approval."),
            makeOption("Continue enjoying your hobby and communicate your feelings.", true,
                "Exactly! Healthy relationships support individual interests and personal growth."),
            makeOption("Tell them they aren't allowed to have hobbies either.", false,
                "Responding by controlling them repeats the same problem. Both people deserve independence.")
        ]
    },

    {
        title: "The Repeated Interruption",
        description: "Whenever you try to explain your feelings, the other person interrupts and turns the conversation back to themselves.",
        options: [
            makeOption("Stop expressing your thoughts completely.", false,
                "Your feelings deserve to be heard. You shouldn't have to disappear from every conversation."),
            makeOption("Explain that you would appreciate being heard too.", true,
                "Good thinking! Communication involves listening as well as speaking."),
            makeOption("Interrupt them every time they speak.", false,
                "Mirroring disrespect rarely helps. Try expressing what you need from the conversation.")
        ]
    },

    {
        title: "The Rumour",
        description: "You hear a rumour about a friend from someone else. The story sounds believable, but you haven't heard their side.",
        options: [
            makeOption("Immediately believe and spread the rumour.", false,
                "Unverified information can damage someone's reputation. Avoid spreading things you cannot confirm."),
            makeOption("Avoid jumping to conclusions and speak respectfully if necessary.", true,
                "Exactly! Give people a fair opportunity to explain before making assumptions."),
            makeOption("Publicly confront them based only on the rumour.", false,
                "Public accusations can create unnecessary embarrassment. Consider facts and privacy first.")
        ]
    },

    {
        title: "The Last-Minute Pressure",
        description: "Someone keeps asking you to change your plans at the last minute. When you decline, they say you're selfish.",
        options: [
            makeOption("Cancel your plans every time they ask.", false,
                "Your time and commitments matter too. You are not selfish for having your own plans."),
            makeOption("Politely explain that you cannot change your plans.", true,
                "Exactly! A respectful person should understand that you have your own responsibilities."),
            makeOption("Insult them for asking.", false,
                "You can maintain your boundary without being disrespectful in return.")
        ]
    },

    {
        title: "The Unclear Expectations",
        description: "Someone expects you to understand what is bothering them without ever explaining it. They become upset when you don't guess correctly.",
        options: [
            makeOption("Keep guessing until you find the answer.", false,
                "Constant guessing can create unnecessary stress. You cannot read someone's mind."),
            makeOption("Encourage an honest conversation about expectations.", true,
                "Good choice! Clear communication is more helpful than expecting someone to guess your thoughts."),
            makeOption("Assume they are always angry with you.", false,
                "Avoid making assumptions. Ask questions and listen to what they actually say.")
        ]
    },

    {
        title: "The Boundary After Saying No",
        description: "You tell someone that you're uncomfortable discussing a personal topic. They keep asking because they are curious.",
        options: [
            makeOption("Answer even though you don't want to.", false,
                "You are not obligated to share personal information just because someone is curious."),
            makeOption("Repeat your boundary and change the topic.", true,
                "Exactly! You have the right to decide what personal information you share."),
            makeOption("Reveal someone else's private information instead.", false,
                "Protecting your privacy should not mean violating another person's privacy.")
        ]
    },

    {
        title: "The Difficult Conversation",
        description: "A friend tells you that something you did hurt their feelings. You didn't intend to hurt them, but they seem genuinely upset.",
        options: [
            makeOption("Immediately dismiss their feelings because you had no bad intention.", false,
                "Intentions matter, but so does the impact of our actions. Listening can help you understand their perspective."),
            makeOption("Listen, understand their concern and take responsibility if appropriate.", true,
                "Excellent! Being willing to listen and reflect is an important part of healthy communication."),
            makeOption("Blame them for misunderstanding everything.", false,
                "Blaming someone immediately prevents understanding. Try hearing their perspective first.")
        ]
    },

    {
        title: "The Need for Space",
        description: "Someone tells you they need some time to themselves because they feel overwhelmed. You worry that this means they no longer value your connection.",
        options: [
            makeOption("Demand that they spend time with you anyway.", false,
                "Everyone needs personal space sometimes. Respecting it is part of a healthy connection."),
            makeOption("Respect their space and communicate that you're available when they're ready.", true,
                "Exactly! Giving someone space doesn't mean you don't care. Independence and connection can coexist."),
            makeOption("Assume the friendship is permanently over.", false,
                "Needing space doesn't automatically mean someone wants to end a connection. Avoid jumping to conclusions.")
        ]
    }

];


// ========================================
// 4. SCENARIO ELEMENTS
// ========================================

let currentScenario = 0;
let answered = false;
let selectedScenarios = [];
let previousRound = [];

const scenarioNumber = document.getElementById("scenario-number");
const scenarioTitle = document.getElementById("scenario-title");
const scenarioDescription = document.getElementById("scenario-description");
const scenarioOptions = document.getElementById("scenario-options");
const scenarioFeedback = document.getElementById("scenario-feedback");
const nextScenarioButton = document.getElementById("next-scenario");
const progressBar = document.getElementById("scenario-progress-bar");


// ========================================
// 5. SHUFFLE ARRAY
// Fisher-Yates algorithm
// ========================================

function shuffleArray(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


// ========================================
// 6. SELECT RANDOM 3 SCENARIOS
// ========================================

function startNewRound() {

    let shuffled;

    do {

        shuffled = shuffleArray(scenarios).slice(0, 3);

    } while (
        previousRound.length === 3 &&
        shuffled.every(s => previousRound.includes(s))
    );

    selectedScenarios = shuffled;

    console.log(
        "RANDOM QUESTIONS:",
        selectedScenarios.map(s => s.title)
    );

    previousRound = shuffled.map(s => s);

    currentScenario = 0;

    loadScenario();

}


// ========================================
// 7. LOAD SCENARIO
// ========================================

function loadScenario() {

    if (
        !scenarioOptions ||
        !scenarioTitle ||
        !scenarioNumber ||
        !scenarioDescription ||
        !scenarioFeedback ||
        !nextScenarioButton
    ) {
        return;
    }

    const scenario = selectedScenarios[currentScenario];

    if (!scenario) return;

    answered = false;

    // Scenario number

    scenarioNumber.textContent =
        `SCENARIO ${currentScenario + 1} OF 3`;

    // Scenario content

    scenarioTitle.textContent = scenario.title;

    scenarioDescription.textContent = scenario.description;

    // Progress bar

    if (progressBar) {

        progressBar.style.width =
            `${((currentScenario + 1) / 3) * 100}%`;

    }

    // Reset options and feedback

    scenarioOptions.innerHTML = "";

    scenarioFeedback.innerHTML = "";

    scenarioFeedback.hidden = true;

    scenarioFeedback.className = "scenario-feedback";

    nextScenarioButton.hidden = true;

    // Generate A, B and C options

    scenario.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.className = "scenario-option";

        button.type = "button";

        const letter = String.fromCharCode(65 + index);

        const label = document.createElement("span");

        label.className = "option-letter";

        label.textContent = letter;

        const text = document.createElement("span");

        text.className = "option-text";

        text.textContent = option.text;

        button.appendChild(label);

        button.appendChild(text);

        button.addEventListener("click", function() {

            checkAnswer(option, button);

        });

        scenarioOptions.appendChild(button);

    });

}


// ========================================
// 8. CHECK ANSWER
// ========================================

function checkAnswer(selectedOption, selectedButton) {

    if (answered) return;

    answered = true;

    const allOptions =
        scenarioOptions.querySelectorAll(".scenario-option");

    // Disable all options

    allOptions.forEach(function(button) {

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

    // Feedback text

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

    if (currentScenario === 2) {

        nextScenarioButton.textContent = "Try another 3 ↻";

    } else {

        nextScenarioButton.textContent = "Next scenario →";

    }

}


// ========================================
// 9. NEXT SCENARIO / NEW ROUND
// ========================================

if (nextScenarioButton) {

    nextScenarioButton.addEventListener("click", function() {

        if (currentScenario < 2) {

            currentScenario++;

            loadScenario();

        } else {

            startNewRound();

        }

    });

}


// ========================================
// 10. INITIALIZE SCENARIOS
// ========================================

if (
    scenarioOptions &&
    nextScenarioButton &&
    scenarioTitle
) {

    startNewRound();

}

// ========================================
// 11. FAQ ACCORDION
// ========================================

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(question) {

    question.addEventListener("click", function() {

        const faqItem = question.closest(".faq-item");
        const isOpen = faqItem.classList.toggle("active");

        question.setAttribute("aria-expanded", String(isOpen));

        const icon = question.querySelector("span");

        if (icon) {
            icon.textContent = isOpen ? "−" : "+";
        }

    });

});
