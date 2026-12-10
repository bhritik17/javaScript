// Create a JavaScript function called generateGreeting that takes a 
// name as an argument and returns a personalized greeting message.
// Use this function to greet three different people.

// function generateGreeting(name){
//     return `Good Morning ${name}`;
// }

// console.log(generateGreeting("Ritik"));
// console.log(generateGreeting("Rajdeep"));
// console.log(generateGreeting("Himanshu"));


// Try this without looking at the examples above.

// Task: Create a function called calculateAge that:
// 1. Takes a person's birth year as an argument.
// 2. Calculates their age using the current year (2026).
// 3. Returns the age.
// 4. Displays the age of three different people.
// Use return, not console.log() inside the function.

function calculateAge(year, month){
    let currentYear = 2026;
    let currentMonth = 11;
    return {curryear : currentYear-year, currmonth : currentMonth-month};
}

console.log(calculateAge(2005, 9));

//

