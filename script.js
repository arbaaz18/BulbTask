let bulbImg = document.querySelector("img");
let buttonTag = document.querySelector("button");

let isBulbOn = false;
buttonTag.addEventListener("click", () => {
  isBulbOn = !isBulbOn;
  if (isBulbOn) {
    bulbImg.src = "http://www.pngall.com/wp-content/uploads/2016/03/Light-Bulb-PNG-File.png";
  } else {
    bulbImg.src = "https://www.pngmart.com/files/6/Light-Bulb-PNG-Transparent-HD-Photo.png";
  }
})