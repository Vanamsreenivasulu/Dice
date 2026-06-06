
let img1 = Math.ceil(Math.random() * 6);
let img2 = Math.ceil(Math.random() * 6);




document.getElementById("img1").src = "./images/dice" + img1 + ".png";
document.getElementById("img2").src = "./images/dice" + img2 + ".png";

if (img1 > img2) {
  document.querySelector("h1").innerHTML = "Player 1 wins!";
} else if (img2 > img1) {
  document.querySelector("h1").innerHTML = "Player 2 wins!";
} else {
  document.querySelector("h1").innerHTML = "It's a draw!";
}