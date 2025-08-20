const cube = function(x) {
    return x * x * x;
}

const fullName = function(firstName, lastName) {
    return firstName + " " + lastName;
}
function power(base, exponent) {
  if (exponent === 0) {
    return 1;
  }
  return base * power(base, exponent - 1);
}
function sumCubes(numbers) {
  var total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += cube(numbers[i]);
  }
  return total;
}

module.exports = {
  cube,
  fullName,
  power,
  sumCubes
};

// Code restructuring

// Code restructuring

let values = [10, 20, 30];
for (let i = 0; i < values.length; i++) {
  console.log(values[i]);
}

// 2.
// 2.
let lastLogin = '1/1/1970'; // Declare and initialize lastLogin before calling welcome
console.log(welcome('Charlie', 'Munger'));

function welcome(first, last) {
  return `Welcome, ${first} ${last}! You last logged in on ${lastLogin}.`;
}

