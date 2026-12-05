


let firstNumber;
let secondNumber;
let operator;//this will be on screen





const button = document.querySelectorAll(".button")
const display = document.querySelector(".display")

const cBtn = document.querySelector("#cBtn")
//click on a button show what was clicked on display 




// function buttonClick(){

//  //return display.textContent = cBtn.value

// // return alert("hello")

// }


// button.addEventListener("click", buttonClick)



button.forEach((button) => {
  button.addEventListener('click', function (event) {
    //return alert("hello")

let content = button.textContent

//alert(content)
display.textContent = content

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



