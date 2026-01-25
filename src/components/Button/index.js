import "./index.scss";

class Button {
  render() {
    const button = document.createElement("button");
    button.innerHTML = "Click me";
    button.classList.add("primar-btn");
    document.body.appendChild(button);
  }
}

export default Button;
