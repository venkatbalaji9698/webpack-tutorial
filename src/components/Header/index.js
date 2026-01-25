import "./index.scss";

class Header {
  render() {
    const header = document.createElement("header");
    header.innerHTML = "My App";
    header.classList.add("header");
    document.body.appendChild(header);
  }
}

export default Header;
