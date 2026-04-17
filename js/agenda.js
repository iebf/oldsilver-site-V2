const eventos = [
  { data: "20/04/2026", nome: "Show Rock Night", local: "Lajeado" },
  { data: "05/05/2026", nome: "Festival Local", local: "Porto Alegre" }
];

const tabela = document.querySelector("#agendaTable tbody");

eventos.forEach(e => {
  tabela.innerHTML += `
    <tr>
      <td>${e.data}</td>
      <td>${e.nome}</td>
      <td>${e.local}</td>
    </tr>
  `;
});