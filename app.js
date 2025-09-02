const colors = document.querySelectorAll(".color");

const isLightColor = (hex) => {
  hex = hex.replace("#", "");
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 155;
};

const colorHistory = Array.from(colors).map((color) => ({
  history: [color.querySelector(".color_name").innerText],
  currentIndex: 0,
  changeCount: 0,
}));

function changeColor(blockIndex, type) {
  const blockData = colorHistory[blockIndex];
  const block = colors[blockIndex];
  const text = block.querySelector(".color_name");

  if (type === "next") {
    if (blockData.changeCount >= 5) {
      alert("Maximum color changes reached! Please subscribe 😎");
      return;
    }

    const newColor =
      "#" +
      ((Math.random() * 0xffffff) << 0)
        .toString(16)
        .padStart(6, "0")
        .toUpperCase();

    block.style.backgroundColor = newColor;
    text.innerText = newColor;
    text.style.color = isLightColor(newColor) ? "#000" : "#fff";

    blockData.history.push(newColor);
    blockData.currentIndex = blockData.history.length - 1;
    blockData.changeCount++;
  } else if (type === "prev") {
    if (blockData.currentIndex > 0) {
      blockData.currentIndex--;
      const prevColor = blockData.history[blockData.currentIndex];
      block.style.backgroundColor = prevColor;
      text.innerText = prevColor;
      text.style.color = isLightColor(prevColor) ? "#000" : "#fff";
    } else {
      alert("No previous color! 😐");
    }
  }
}

colors.forEach((color, index) => {
  color.addEventListener("click", (e) => {
    if (e.target.classList.contains("color_name")) {
      const copied = e.target.innerText;
      navigator.clipboard
        .writeText(copied)
        .then(() => alert(`color ${copied} Copied!`));
      return;
    }
    changeColor(index, "next");
  });

  color.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    changeColor(index, "prev");
  });
});

window.addEventListener("load", () => {
  alert(
    "Guide:\n- Left click on block: new random color\n- Right click on block: previous color\n- Click on text: copy color\n- Each block can change color only 5 times"
  );
});
