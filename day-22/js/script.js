// Create an array of five hobbies
const hobbies = ["reading", "cooking", "writing", "gaming", "sight-seeing"];

// Print the first hobby
console.log(hobbies[0]);
console.log(hobbies.length);

// Add a new hobby
hobbies.push("swimming");

console.log(hobbies);

//Remove the last hobby
hobbies.pop();

console.log(hobbies);

// Change one hobby
hobbies[1] = "singing";
 console.log(hobbies);

 // Print numbers from 1 to 10
 for (let i = 1; i <= 10; i++) {
    console.log(i);
 }

 //Print the times table of 7
 for (let i = 1; i <= 12; i++) {
    console.log("7 x " + i + " = " + (7*i))
 }

 // Print every hobby
 for(const hobby of hobbies) {
    console.log("I enjoy " + hobby);
 }

 // Countdown from 10 t0 1
 let countdown = 10;

 while(countdown > 0){
    console.log(countdown);
    countdown--;
 }

 console.log("Go!");

 // Create an array of numbers
 const numbers = [5, 10, 15, 20, 25];

 // Start the total at 0
 let total = 0

 // add all the numbers together
 for(const number of numbers) {total += number};

 // Print the total
 console.log("The total is: " + total);
 