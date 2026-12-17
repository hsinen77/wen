let cardImg = document.getElementById("cardImg");
let cardText = document.getElementById("cardText");

function drawCard() {
  let num = Math.floor(Math.random() * 7) + 1;

  if (num == 1) {
    cardImg.src = "https://hsinen77.github.io/wen/n.jpg";
    cardText.innerHTML = "【大吉】";
  } else if (num == 2) {
    cardImg.src = "https://hsinen77.github.io/wen/p.jpg";
    cardText.innerHTML = "【吉】";
  } else if (num == 3) {
    cardImg.src = "https://hsinen77.github.io/wen/2.jpg";
    cardText.innerHTML = "【中吉】";
  } else if (num == 4) {
    cardImg.src = "https://hsinen77.github.io/wen/3.jpg";
    cardText.innerHTML = "【小吉】";
  } else if (num == 5) {
    cardImg.src = "https://hsinen77.github.io/wen/5.jpg";
    cardText.innerHTML = "【末吉】";
  } else if (num == 6) {
    cardImg.src = "https://hsinen77.github.io/wen/6.jpg";
    cardText.innerHTML = "【兇】";
  } else if (num == 7) {
    cardImg.src = "https://hsinen77.github.io/wen/7.jpg";
    cardText.innerHTML = "【大兇】";
  }
}