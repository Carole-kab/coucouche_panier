window.addEventListener("load", () => {
  const popup = document.getElementById("popup");
  const bouton = document.getElementById("close-popup");

  popup.style.display = "flex";

  bouton.addEventListener("click", () => {
    popup.style.display = "none";
  });
});