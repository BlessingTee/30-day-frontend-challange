//Addition
console.log(15+10)

//Subtraction
console.log(15-10)

//Remainder
console.log(15%10)

//Division
console.log(15/10)

//Multiplication
console.log(15*10)

// Arithemetic shortcuts
let number = 15;
number +=10;
console.log(number);

number ++;
console.log(number);

//Comparison operators
console.log(15>10)
console.log(15<10)
console.log(15>=100)
console.log(10<=15)
console.log(15===10)
console.log(15!==10)

//Voting center
const age = Number(prompt("Enter your age"));

if (age >=18) {
    console.log("you can vote.");
} else {
    console.log("You are too young to vote.");
}

//Grade program
const score = Number(prompt("Enter your score"));

if (score >=70) {
console.log("Grade A");2522
} else if (score>=60) {
    console.log("Grade B");
}  else if (score>=50) {
    console.log("Grade C");
  }  else if (score>=45) {
    console.log("Grade D");
   } else{
        console.log("Grade F")
    }

    // And operator
    const username = "Blessing";
    const password = "08022";

    console.log(username === "Blessing" && password === "08022");

    // Or operator
    const day = "Saturday";
    console.log(day === "Saturday" || day === "Sunday");

    //Not operator
    const isStudent = true;
    console.log(!isStudent);