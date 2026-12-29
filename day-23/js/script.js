// create a function to greet someone
function greet (name = "Ade") {
return `Hello, ${name}!`;
}
console.log(greet());

// Call the function
greet("Blessing");
greet("Toree");

// Create a function that adds two numbers
const add = (a, b) => a + b;


// Store the result in a variable
const sum = add(20, 30);

//Display the result
console.log(sum);

// Create a discount calculator
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

// Store the discounted price
const discountedPrice = calculateDiscount(2000, 10);

// Display the result
console.log(discountedPrice);

//Check if someone is an adult
function isAdult(age) {
    return age >= 18;
}

// Check the resylt using an if statement
if (isAdult(23)) {
    console.log("You are an adult");
} else {
    console.log("You are not an adult");
}

function myMessage() {
    let message = " Hello, Blessing!";
    console.log(message);
}

myMessage();

console.log(message);