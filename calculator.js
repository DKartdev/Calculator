



// let secondNumber;
// let operator;//this will be on screen

///need to update each variable after
//mouse clicks and they all need to stay on display
//how to get my function to put text content in a variable after next click andd the next one



const button = document.querySelectorAll(".button")
const display = document.querySelector(".display")

const cBtn = document.querySelector("#cBtn")



        let firstNumber =  button.forEach((button) => {
  button.addEventListener('click', function (event) {
    //return alert("hello")

let contentFirst = button.textContent

//alert(content)
//display.textContent = content
return contentFirst
  })
})


//

let secondNumber =  button.forEach((button) => {
  button.addEventListener('click', function (event) {
    //return alert("hello")

let contentSecond = button.textContent

//alert(content)
return contentSecond

  })
})

let operator = button.forEach((button) => {
  button.addEventListener('click', function (event) {
    //return alert("hello")

let contentOperator = button.textContent

//alert(content)
return contentOperator

  })
})

display.textContent = firstNumber, operator, secondNumber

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



