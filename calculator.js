



// let secondNumber;
// let operator;//this will be on screen



//first click first number then after operator is 
// clicked its second number and after eaqul sign give 
// function related to operator 
const button = document.querySelectorAll(".button")
const display = document.querySelector(".display")

const cBtn = document.querySelector("#cBtn")
//let firstNumber = 0;
let secondNumber = 1 
let operator = "%"
// everytime button is clicked return value clicked


// document.querySelector('.button')
//   .addEventListener('click', event => {
//     let target = event.target;
//     if (target.matches('button')) {
//       let value = target.innerHTML
  
//       document.querySelector('.display').value += value
//     }
//   });




let firstNumber = button.forEach((button) => {
button.addEventListener('click', function (event) {

  display.textContent += button.textContent//adds clicked value 
    //firstNumber = display.textContent


    console.log(firstNumber)
 })
  })
  














const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const sum = function (array) {
  return array.reduce((total, current) => total + current, 0);
};

const multiply = function (array) {
  return array.reduce((product, current) => product * current)
};



// button on click gives the value it has 
//value needs to go to display 
//first click goes to firstNumber 
// second click is operator
//third click is scond number 



