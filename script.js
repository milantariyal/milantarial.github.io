const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("click", function () {
  noBtn.style.position = "absolute"; // take it out of layout
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});
