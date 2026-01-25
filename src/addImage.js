import image from "./assets/sachin.jpeg";

function addImage() {
  const img = document.createElement("img");
  img.src = image;
  document.body.appendChild(img);
}

export default addImage;
