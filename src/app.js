import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here

  let newWords = []

  document.getElementById("newWords").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      addWord(event.target.value)
    }
  });

  document.getElementById("submitButton").addEventListener("click", function (event) {
    addWord(event.target.value)
  });


  document.getElementById("newArr").addEventListener("click", function (event) {
    words.push(newWords)
    console.log("Esto es antes de vaciarlo",newWords)
    newWords = []
    document.getElementById("excuse").innerHTML = `${randomizer(words)}`
    console.log(words)
  });

  function addWord(string) {
    newWords.push(string)
  }


  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];


  function getRandomExcuse(arr) {
    let excuse = ""
    for (let i = 0; i < arr.length; i++) {
      excuse += arr[i][Math.floor(Math.random() * arr[i].length)] + " ";
    }

    return excuse.trim()
  }
  const words = [who, action, what, when]

  document.getElementById("excuse").innerHTML = `${getRandomExcuse(words)}`



};
