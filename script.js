
"use strict";

// ======================================
// 1. CUSTOM NOTIFICATION
// ======================================

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

let toastTimer;

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


// ======================================
// 2. INTERACTIVE SUCCESS ANIMATION
// ======================================

const alertButton = document.getElementById("alertButton");
const successRing = document.getElementById("successRing");
const successTitle = document.getElementById("successTitle");
const successDescription = document.getElementById("successDescription");
const eagle = document.getElementById("eagle");
const successCheck = document.getElementById("successCheck");

let animationRunning = false;

alertButton.addEventListener("click", () => {

    if (animationRunning) return;

    animationRunning = true;

    successRing.classList.remove("completed");
    successRing.classList.add("loading");

    successCheck.style.opacity = "0";
    eagle.textContent = "🦅";

    successTitle.textContent = "TESTING IN PROGRESS...";
    successDescription.textContent = "JavaScript is processing your interaction.";

    alertButton.disabled = true;
    alertButton.textContent = "Testing...";

    setTimeout(() => {

        successRing.classList.remove("loading");
        successRing.classList.add("completed");

        successCheck.style.opacity = "1";

        successTitle.textContent = "SUCCESSFULLY WORKING!";
        successDescription.textContent =
            "Your JavaScript interaction is working perfectly.";

        alertButton.disabled = false;
        alertButton.innerHTML = 'Test Again <span>→</span>';

        showToast("JavaScript interaction completed successfully!");

        animationRunning = false;

    }, 1800);

});


// ======================================
// 3. SMART GREETING
// ======================================

const greetingButton = document.getElementById("greetingButton");
const greeting = document.getElementById("greeting");
const greetingDescription = document.getElementById("greetingDescription");

const greetings = [
    {
        title: "Good things are coming your way!",
        description: "Keep believing in your ideas and take one step forward."
    },
    {
        title: "Today is full of possibilities!",
        description: "Make the most of every opportunity that comes your way."
    },
    {
        title: "You have got this!",
        description: "Stay curious, keep learning and trust your progress."
    },
    {
        title: "Make today meaningful!",
        description: "Every small effort can lead to something wonderful."
    },
    {
        title: "Your next chapter starts now!",
        description: "Explore something new and let your creativity grow."
    },
    {
        title: "Keep your curiosity alive!",
        description: "There is always something interesting waiting to be discovered."
    },
    {
        title: "A fresh start begins here!",
        description: "Leave room for new ideas, new experiences and new possibilities."
    },
    {
        title: "Let your creativity shine!",
        description: "Turn your imagination into something worth sharing."
    },
    {
        title: "You are making progress!",
        description: "Every new thing you learn adds to your journey."
    },
    {
        title: "Have a wonderful day!",
        description: "Fill your day with positive thoughts and meaningful moments."
    }
];

let previousGreetingIndex = -1;

greetingButton.addEventListener("click", () => {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * greetings.length);
    } while (randomIndex === previousGreetingIndex);

    previousGreetingIndex = randomIndex;

    const selectedGreeting = greetings[randomIndex];

    greeting.classList.add("changing");

    setTimeout(() => {

        greeting.textContent = selectedGreeting.title;
        greetingDescription.textContent = selectedGreeting.description;

        greeting.classList.remove("changing");

    }, 250);

    showToast("A fresh greeting is ready for you!");
});


// ======================================
// 4. SMART CALCULATOR
// ======================================

const firstNumber = document.getElementById("num1");
const secondNumber = document.getElementById("num2");
const result = document.getElementById("result");

const calculatorButtons = document.querySelectorAll(
    ".calculator-buttons button"
);

function calculate(operation) {

    const firstValue = firstNumber.value.trim();
    const secondValue = secondNumber.value.trim();

    if (firstValue === "" || secondValue === "") {
        result.textContent = "Enter both numbers";
        showToast("Please enter both numbers.");
        return;
    }

    const num1 = Number(firstValue);
    const num2 = Number(secondValue);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        result.textContent = "Invalid numbers";
        showToast("Please enter valid numbers.");
        return;
    }

    let answer;

    switch (operation) {

        case "add":
            answer = num1 + num2;
            break;

        case "subtract":
            answer = num1 - num2;
            break;

        case "multiply":
            answer = num1 * num2;
            break;

        case "divide":

            if (num2 === 0) {
                result.textContent = "Cannot divide by zero";
                showToast("Division by zero is not allowed.");
                return;
            }

            answer = num1 / num2;
            break;

        default:
            result.textContent = "Invalid operation";
            return;
    }

    const formattedAnswer = Number(answer.toPrecision(12));

    result.textContent = formattedAnswer.toLocaleString("en-US", {
        maximumFractionDigits: 10
    });

    showToast("Calculation completed successfully!");
}


// Connect calculator buttons

calculatorButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const operation = button.dataset.operation;

        calculate(operation);

    });

});


// ======================================
// 5. KEYBOARD SUPPORT
// ======================================

[firstNumber, secondNumber].forEach((input) => {

    input.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {
            calculate("add");
        }

    });

});


// ======================================
// 6. INITIAL PAGE STATE
// ======================================

successTitle.textContent = "READY TO TEST?";
successDescription.textContent = "Click the button to begin.";

greeting.textContent = "A little positivity goes a long way.";
greetingDescription.textContent =
    "Click below to discover a fresh greeting every time.";

result.textContent = "0";
