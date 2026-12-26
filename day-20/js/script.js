//print welcome message
console.log("Welcome to Javascript");
//store my firstName
const firstName = "Christianah";
//print my firstName
console.log(firstName);
//using let
let practiceHours = 1;
console.log(practiceHours);
practiceHours = 2;
console.log(practiceHours);
//Data types
const city = "Lagos"; //string
const dayspracticed = 20 ; //number
const isLearningJavascript = true; //boolean
console.log(city, dayspracticed, isLearningJavascript);
console.log(typeof city, typeof dayspracticed, typeof isLearningJavascript);
//introduction using template literals
const introduction = `Hello, my name is ${firstName}. I live in ${city}. I have been practicing Javascript for ${dayspracticed} days.`;
console.log(introduction);
//arthmetic operations
const totalLessons = 30;
const lessonsCompleted = 20;

console.log(totalLessons + lessonsCompleted);
console.log(totalLessons - lessonsCompleted);
console.log(totalLessons / lessonsCompleted);
console.log(totalLessons % lessonsCompleted);
//updating a variable.
practiceHours = 2;
practiceHours = practiceHours + 1;
console.log(practiceHours);
