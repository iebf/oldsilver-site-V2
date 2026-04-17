function abrirImagem(img) {
  document.getElementById("modal").classList.remove("hidden");
  document.getElementById("imgModal").src = img.src;
}

document.getElementById("modal").addEventListener("click", () => {
  document.getElementById("modal").classList.add("hidden");
});