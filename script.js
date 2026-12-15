const chiffres = document.querySelectorAll(".chiffre");
const text = document.getElementById("text");
const xdelete = document.getElementById("x-delete");
const operator = document.querySelectorAll(".operator");
const reinitialize = document.getElementById("reinitialize");
const equal = document.getElementById("equal");
const decimal = document.getElementById("decimal");
const sqrt = document.getElementById("sqrt");
const root = document.getElementById("root");
const cube = document.getElementById("cube");
const percent = document.getElementById("percent");
const inverse = document.getElementById("inverse");
const pi = document.getElementById("pi");
const factorial = document.getElementById("factorial");
let resultat = 0;
let textInput = 0;

let firstNumber = null;
let secondNumber = null;
let theOperator = null;
chiffres.forEach((chiffre) => {
  chiffre.addEventListener("click", () => {
    if (resultat != 0 || text.value == "Erreur") {
      text.value = "";
      resultat = 0;
    }
    if (text.value == 0) {
      text.value = "";
    }
    text.value += chiffre.value;
    if (firstNumber !== null) {
      secondNumber = text.value;
    }
  });
});
decimal.addEventListener("click", function () {
  if (text.value.includes(".")) {
    return;
  }
  text.value += decimal.value;
});
operator.forEach((op) => {
  op.addEventListener("click", () => {
    textInput = text.value;
    theOperator = op.value;
    if (textInput.includes(op.value)) {
      return;
    }
    text.value += op.value;
    firstNumber = text.value.slice(0, -1);
    text.value = "";
  });
});
//Pour supprimer un caractère
xdelete.addEventListener("click", function () {
  text.value = text.value.slice(0, -1);
  if (text.value == "".trim()) {
    text.value = 0;
  }
});

//Quand on clique sur =
equal.addEventListener("click", function () {
  let number1 = parseFloat(firstNumber);
  let number2 = parseFloat(secondNumber);
  if (theOperator == "+") {
    resultat = number1 + number2;
    text.value = resultat;
  } else if (theOperator == "-") {
    resultat = number1 - number2;
    text.value = resultat;
  } else if (theOperator == "*") {
    resultat = number1 * number2;
    text.value = resultat;
  } else if (theOperator == "/") {
    if (number2 === 0) {
      text.value = "Erreur";
      return;
    }
    resultat = number1 / number2;
    text.value = resultat;
  }

  secondNumber = null;
  firstNumber = null;
  theOperator = null;
});
//Pour calculer le carré
sqrt.addEventListener("click", function () {
  firstNumber = text.value;
  resultat = firstNumber * firstNumber;
  text.value = resultat;
});
//Pour calculer le cube
cube.addEventListener("click", function () {
  firstNumber = text.value;
  resultat = firstNumber * firstNumber * firstNumber;
  text.value = resultat;
});
//Pour calculer la racine carrée
root.addEventListener("click", () => {
  firstNumber = text.value;
  resultat = Math.pow(firstNumber, 0.5);
  text.value = resultat;
});
//Pour calculer le pourcentage
percent.addEventListener("click", () => {
  firstNumber = text.value;
  resultat = firstNumber * 100;
  text.value = resultat;
});
//Pour calculer l'inverse
inverse.addEventListener("click", () => {
  firstNumber = text.value;
  resultat = 1 / firstNumber;
  text.value = resultat;
});
//Pour calculer le factoriel
factorial.addEventListener("click", () => {
  firstNumber = text.value;
  resultat = factorielle(firstNumber);
  text.value = resultat;
});
//Pour réinitialiser à 0
reinitialize.addEventListener("click", () => {
  text.value = 0;
  secondNumber = null;
  firstNumber = null;
});
pi.addEventListener("click", function () {
  text.value = Math.PI;
});

function factorielle(n) {
  let result = 1;
  if (n === 1 || n === 0) {
    return result;
  } else if (n < 0) {
    return "Erreur";
  }
  for (let i = 2; i <= n; i++) {
    result *= i;
    if (n === i) {
      return result;
    }
  }
  return result;
}
