alert("Hello! Welcome to your personal time machine");

let name = prompt("What's your name time traveler?");
alert("Hi " + name + "! Lets time travel!");
let year = 2026;
let age = Number(prompt("How old are you? (number)"));

let future = Number(prompt("Enter a year in the future you want to time travel to"));
let past = Number(prompt("Enter a year in the past you want to time travel to"));

alert("Lets time travel to " + future + "! You are now " + (future - year + age) + " years old!");
alert("Those years are " + (future - past) + " years apart!");
alert("Lets time travel to " + past + "! We need to travel back by " + (year - past) + " years!");
alert("Your years multiplied equals " + (future * past));
alert(future + " divided by " + past + " = " + (future / past));
alert(future + " modulo by " + past + " = " + (future % past));

alert("Max(" + future + "," + past + ") =" + Math.max(future, past));
alert("Min(" + future + "," + past + ") =" + Math.min(future, past));

let month = Number(prompt("Enter a month in " + (past) + " you would like to travel to (In number form, like 9 for september)"));
alert("That's year " + (past + month / 12) + " in decimal form!");
let x = past + month / 12
alert("That year rounded equals " + Math.round(x));
alert("That year to the 10th power equals " + (x ** 10));

alert("Thanks for time traveling today, " + name + "!");