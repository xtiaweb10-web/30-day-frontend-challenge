//functions
function introduceMyself(){
    console.log("Hello, my name is XTIAWEB and I am learning Javascript.");
}
introduceMyself();

function greetUser(name = "friend") {
    console.log(`Hello, ${name}! Welcome to the world of Javascript.`);
}
greetUser("Anna");
greetUser("John");
greetUser();
//returning a result from a function
const add = (a, b) => a + b;
const answer = add(5, 10);
console.log(answer); // Output: 15
//discount
function calculateDiscount(price, percent){
    return  price - (price * percent)/100;
}
    const discountedPrice = calculateDiscount(5000, 10);
    console.log(discountedPrice); // Output: 4500
//return true or false
function isAdult(age){
    return age >= 18;
}
console.log(isAdult(17));
console.log(isAdult(18));
// understanding local scope
function showSchool(){
    const schoolName = "Greenfield school";
    console.log(schoolName);
}
showSchool();