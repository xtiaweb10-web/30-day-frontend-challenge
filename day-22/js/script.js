//arrays
const hobbies = ["reading", "coding", "gaming", "traveling", "cooking"];
console.log(hobbies[0]); // Output: reading
console.log(hobbies.length); // Output: 5
hobbies.push("singing");
console.log(hobbies); // Output: ["reading", "coding", "gaming", "traveling", "cooking", "singing"]
hobbies.pop();
console.log(hobbies); // Output: ["reading", "coding", "gaming", "traveling", "cooking"]
hobbies[2] = "designing";
console.log(hobbies); // Output: ["reading", "coding", "designing", "traveling", "cooking"]
//loop
for (let i = 1; i <=10; i++) {
    console.log(i);
}
//print a multiplication table for 10
const tableNumber = 10;
for (let i = 1; i <= 12; i++) {
    console.log(`${tableNumber} x ${i} = ${tableNumber * i}`);
}
//for...of loop
for (const hobby of hobbies) {
    console.log(`I enjoy ${hobby}.`);
}
//countdown using a while loop
let countDown = 5;
while(countDown > 0) {
    console.log(countDown);
    countDown--;
}
console.log("Go!");
//add numbers from an array
const numbers = [1, 2, 3, 4, 5];
let total = 0;
for(const number of numbers) {
    total += number;
}
console.log(total); // Output: 15

