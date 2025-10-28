// mathExpressions.js

function add(a, b) {
  var totalSuma = a+b;
  return totalSuma;
}

function subtract(a, b) {
  var totalResta = a - b;
  return totalResta;
}

function multiply(a, b) {
var totalMultiplicaion = a * b;
return totalMultiplicaion;
}

function divide(a, b) {
 if (b===0){
 return undefined;
 }
else{
 var totalDivision = a/b;
 return totalDivision;
}
}

function modulus(a, b) {
if (b===0){
 return undefined;
 }
else{
 var modulo = a%b;
 return modulo;
}
}

function exponent(a, b) {
  return (a**b);
}

function squareRoot(a) {
 return (Math.sqrt(a));
}

function cube(a) {
  return (Math.pow(a,3));
}

function absolute(a) {
  return (Math.abs(a));
}

function sine(degrees) {
  return (Math.sin(degrees));
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulus,
  exponent,
  squareRoot,
  cube,
  absolute,
  sine
};
