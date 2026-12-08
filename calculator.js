



// let secondNumber;
// let operator;//this will be on screen



//first click first number then after operator is 
// clicked its second number and after eaqul sign give 
// function related to operator 
const button = document.querySelectorAll(".button")
const display = document.querySelector(".display")

const cBtn = document.querySelector("#cBtn")

let secondNumber = 1 
let operator = "%"
// everytime button is clicked return value clicked



let number = function(){
    button.forEach((button) => {
button.addEventListener('click', function (event) {
//return alert("hello")

 let    numberOne = button.textContent
 
 display.textContent = numberOne



//display.textContent = contentFirst 
//alert(content)
//display.textContent = contentFirst
//return contentFirst
  })
})

}

function startButton(){
    if (document.querySelectorAll(".button").clicked == true){
    firstNumber()
}
}





//

// let secondNumber =  button.forEach((button) => {
//   button.addEventListener('click', function (event) {
//     //return alert("hello")

// let contentSecond = button.textContent
// display.textContent = contentSecond
// //alert(content)
// //return contentSecond

//   })
// })

// let operator = button.forEach((button) => {
//   button.addEventListener('click', function (event) {
//     //return alert("hello")

// let contentOperator = button.textContent
// display.textContent = contentOperator
// //alert(content)
// //return contentOperator

//   })
// })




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



