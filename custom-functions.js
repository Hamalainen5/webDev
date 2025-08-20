function cube(x) {
    return x * x * x;
}

function fullName(firstName, lastName) {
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