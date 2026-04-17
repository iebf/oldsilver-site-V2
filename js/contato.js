document.getElementById("formShow").addEventListener("submit", function(e) {
    e.preventDefault();

    const feedback = document.getElementById("feedback");
    feedback.innerHTML = "Solicitação enviada com sucesso! (simulação)";
    feedback.style.color = "green";

    this.reset();
});