function sayHello() {
  console.log("Hello, World!");
}
function double(x) {
  return x * 2;
} 
function add(a, b) {
  return a + b;
} 
const person = {
  name: "Alice",
  sayHello: function() {
    return("Hello, " + this.name);
  }
};
const numbers = [1, 2, 3, 4, 5];
const doubled = [];
numbers.forEach(function(num) {
  doubled.push(double(num));
});
console.log(doubled); // Output: [2, 4, 6, 8, 10]