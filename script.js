const alertButton = document.getElementById("btn-alert");

alertButton.addEventListener("click", function () {
  alert("Button Clicked Successfully");
});

const changeTextButton = document.getElementById("btn-change-text");
const changeTextParagraph = document.getElementById("change-text-para");

changeTextButton.addEventListener("click", function () {
  changeTextParagraph.textContent = "Text Updated Successfully";
  changeTextParagraph.classList.add("updated");
});

const backgroundColors = [
 "#ef4444",
 "#ea580c",
 "#14b8a6",
 "#fb923c",
 "#ec4899",
 "#f43f5e",
 "#facc15",
 "#8b5cf6",
 "#d946ef",
 "#86efac",
];

let currentColorIndex = 0;

const bgButton = document.getElementById("btn-bg-color");

bgButton.addEventListener("click", function () {
  currentColorIndex = (currentColorIndex + 1) % backgroundColors.length;
  document.body.style.backgroundColor = backgroundColors[currentColorIndex];
});

const liveInput = document.getElementById("live-input");
const liveOutput = document.getElementById("live-output");

liveInput.addEventListener("input", function () {
  const typedText = liveInput.value;

  if (typedText.trim() === "") {
    liveOutput.textContent = "Your text will appear here.";
  } else {
    liveOutput.textContent = typedText;
  }
});

const hoverBox = document.getElementById("hover-box");

hoverBox.addEventListener("mouseenter", function () {
  hoverBox.textContent = "Mouse is inside! 🎉";
  hoverBox.classList.add("hovered");
});

hoverBox.addEventListener("mouseleave", function () {
  hoverBox.textContent = "Hover over me!";
  hoverBox.classList.remove("hovered");
});

const doubleClickButton = document.getElementById("btn-dblclick");

doubleClickButton.addEventListener("dblclick", function () {
  alert("Double Click Detected");
});