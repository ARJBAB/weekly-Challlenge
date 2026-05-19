console.log("Hello there");

// Question 1
let greatNum = 24;
if (greatNum >= 10) {
  console.log("Big Number");
}

// Question 2

let age = 23;
if (age >= 18) {
  console.log("You can Vote");
} else {
  console.log("Too young to vote");
}

// Question 3

let score = 39;

if (score >= 70) {
  console.log("A");
} else if (score >= 50) {
  console.log("B");
} else {
  console.log("F");
}

// Question 4

let evenOrOdd = 26;
let result = evenOrOdd % 2;

if (result === 1) {
  console.log("It's Odd");
} else {
  console.log("It's Even");
}

console.log(result);

// Question 5

const day = 6;

switch (day) {
  case 1:
    console.log("it's Monday");
    break;

  case 2:
    console.log("it's Tuesday");
    break;
  case 3:
    console.log("it's Wednesday");
    break;
  case 4:
    console.log("it's Thursday");
    break;
  case 5:
    console.log("it's Friday");
    break;
  case 6:
    console.log("it's Saturday");
    break;
  case 7:
    console.log("it's Sunday get some rest");
    break;
  default:
    console.log("Nibo latun Jasi");
}

// Question 6

let weather = "rain";

if ((weather = "rain")) {
  console.log("Carry an Umbrella");
} else {
  console.log("Enjoy the sunshine");
}

// Question 7

let thisNumber = 0;

console.log(thisNumber);

if (thisNumber == 0) {
  console.log("This number is ZERO");
} else if (thisNumber > 0) {
  console.log("This  number is Positive");
} else if (thisNumber < 0) {
  console.log("This  number is Negative");
} else {
  console.log(
    "wetin come pass all this one, naa number dem talk say make you put. ",
  );
}
console.log(thisNumber);

// Question 8
// What will this code output and why?
let x = 5;
if (x > 3) {
  console.log("A");
} else if (x > 4) {
  console.log("B");
} else {
  console.log("C");
}

// it logs A because the if statement is  checkingif the variabe x is less than or equal to 3, while  the variable x = 5. the first statement check if it's greater than 3 to log A which is Correct

// Question 9
let n = 75;

if (n > 100) {
  console.log(`Large`);
} else {
  console.log(`Small`);
}

//  Write a program that uses nested if statements to check if a person is above 18 AND has a valid ID. Only print "Access granted" if both conditions are true.

let age2 = 34;
let validId = true;

if(age2 >= 18){
     if(validId = true){
        console.log(`Access Granted 👍`);

     }
} else {
    console.log(`You dey too young 👶`);

};

// if (age2 >= 18 && validId == true) {
//   console.log(`Access Granted 👍`);
// } else {
//    console.log(`You dey too young 👶`);
// }
