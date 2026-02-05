let firstName = "Shadipto";
let lastName = "Pranto";
let fullName = firstName + " " + lastName;
let isMarried = false;
let country = "Bangladesh";
let age = 22;

console.log(fullName);

console.log();

// Declaring variables in a single line
let fname = "Lary",
  lname = "Anderson",
  maritalStatus = true,
  countryOfResidence = "Denmark",
  ageOfPerson = 30;

// let cannot be modified after declaration, but it can be reassigned a new value
firstName = "John"; // valid syntax but it will not change the value of fullName because fullName was assigned the value before the update
console.log("Updated First Name:", firstName);
console.log("Full Name after updating first name:", fullName); // fullName will still be "Shadipto Pranto" because it was assigned the value before the update

let isStudent = true;

console.log("Age:", age);
console.log("Is Student:", isStudent);

console.log(
  `My name is ${fullName} and I am ${age} years old. Student status: ${isStudent}`,
);

let x = null; // x is declared but not assigned a value, so it is null
console.log("Value of x:", x);

console.log(`Firstname datatype: ${typeof firstName}`); // using template literals ` ` to print the datatype of firstName
console.log(`Age datatype: ${typeof age}`);
console.log(`Is Student datatype: ${typeof isStudent}`);

// Integer

let a = 10;
console.log("Value of a:", a);
console.log("Datatype of a:", typeof a);

// Float

let b = 3.14;
console.log("Value of b:", b);
console.log("Datatype of b:", typeof b);

// boolean

let isHappy = true;
console.log("Value of isHappy:", isHappy);
console.log("Datatype of isHappy:", typeof isHappy);
