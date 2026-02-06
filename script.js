function hideAll() {
  document.querySelectorAll(".container > div")
    .forEach(div => div.classList.add("hidden"));
}

function yesClicked() {
  hideAll();
  document.getElementById("yesPage").classList.remove("hidden");
}

function noClicked() {
  hideAll();
  document.getElementById("noPage").classList.remove("hidden");
}

function favClicked() {
  hideAll();
  document.getElementById("countPage").classList.remove("hidden");
}

function goToRoses() {
  hideAll();
  document.getElementById("rosePage").classList.remove("hidden");
  createRoses();
}

function createRoses() {
  const rosesDiv = document.getElementById("roses");
  rosesDiv.innerHTML = "";

  const winningRose = Math.floor(Math.random() * 100);

  for (let i = 0; i < 100; i++) {
    const rose = document.createElement("span");
    rose.textContent = "🌹";
    rose.style.cursor = "pointer";

    rose.onclick = () => {
      if (i === winningRose) {
        hideAll();
        document.getElementById("final").classList.remove("hidden");
      }
    };

    rosesDiv.appendChild(rose);
  }
}
