const variables = require("./variables.js");

console.log(
  `My name is ${variables.firstName} ${variables.lastName} and I am ${variables.age} years old. I am a student: ${variables.isStudent}.`,
);

console.log(`The value of pi is approximately ${variables.pi}.`);

console.log();

console.log(variables.firstName, variables.age);
