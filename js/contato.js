document.getElementById("formShow").addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const contato = {
        nome: formData.get('nome') || this.querySelector('input[type="text"]').value,
        email: formData.get('email') || this.querySelector('input[type="email"]').value,
        data: this.querySelector('input[type="date"]').value,
        local: this.querySelector('input[placeholder="Local do evento"]').value,
        tipo: this.querySelector('select').value,
        detalhes: this.querySelector('textarea').value
    };

    database.contatos.push(contato);

    const feedback = document.getElementById("feedback");
    feedback.innerHTML = "Solicitação enviada com sucesso! (simulação)";
    feedback.style.color = "green";

    this.reset();
});