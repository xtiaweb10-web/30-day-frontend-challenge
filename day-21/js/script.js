//print welcome message
console.log("Welcome to Day 21: Operators and Conditions");
// Arithmetic shortcuts
let practiceMinutes = 20;
console.log(practiceMinutes);

practiceMinutes += 10;
console.log(practiceMinutes);

practiceMinutes++;
console.log(practiceMinutes);
//comparison operators
const score = 70;
console.log(score > 50);
console.log(score < 60);
console.log(score >= 70);
console.log(score === 70);
console.log(score !== 70);
//If and else statements
let voterAge = 18;
if (voterAge >= 18) {
    console.log("You are eligible to vote");
} else {
    console.log("You are not eligible to vote");
}
if (voterAge <= 17) {
    console.log("You are not eligible to vote");
} else {
    console.log("You are eligible to vote");
}
// Getting input with prompt()
const ageInput = prompt("Enter your age");
 voterAge = Number(ageInput);
console.log(voterAge);
//empty or invalid input
if (ageInput === null) {
    console.log("You cancelled the prompt");
} else if (ageInput.trim() === "") {
    console.log("You entered an empty value");
} else if (Number.isNaN(voterAge)) {
    console.log("Please enter a valid number");
} else if (voterAge >= 18) {
    console.log("You are eligible to vote");
} else { 
    console.log("You are not eligible to vote");
}
// 4. Grade program
const scoreInput = prompt("Enter your score from 0 to 100:");
const examScore = Number(scoreInput);

if (scoreInput === null) {
    console.log("You cancelled.");
} else if (scoreInput.trim() === "") {
    console.log("Please enter your score.");
} else if (Number.isNaN(examScore)) {
    console.log("Please enter a valid number.");
} else if (examScore < 0 || examScore > 100) {
    console.log("Your score must be between 0 and 100.");
} else if (examScore >= 70) {
    console.log("Grade A");
} else if (examScore >= 60) {
    console.log("Grade B");
} else if (examScore >= 50) {
    console.log("Grade C");
} else if (examScore >= 40) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}


// 5. AND operator: both conditions must be true
// Practice only: this is not secure authentication.
const username = prompt("Enter your practice username:");
const password = prompt("Enter your practice password:");

if (username === "student" && password === "learn123") {
    console.log("Login successful.");
} else {
    console.log("Incorrect username or password.");
}


// 6. OR operator: at least one condition must be true
const day = "Saturday";

if (day === "Saturday" || day === "Sunday") {
    console.log("It is the weekend.");
} else {
    console.log("It is a weekday.");
}


// 7. NOT operator: reverses a boolean
const isLearning = true;

console.log("Original value:", isLearning);
console.log("Opposite value:", !isLearning);
 
 
