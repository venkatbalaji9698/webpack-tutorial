import displayHelloWorld from "./helloWorld";
import addImage from "./addImage";
import Header from "./components/Header";
import Button from "./components/Button";

displayHelloWorld();
addImage();

const header = new Header();
header.render();

const button = new Button();
button.render();

// ES6 to ES5
const multiply = (a, b) => {
  const c = a * b;
  console.log(`Multiplication of ${a} and ${b} is ${c}`);
};

multiply(2, 3);

console.log("ass");
