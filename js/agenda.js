const tabela = document.querySelector("#agendaTable tbody");

database.eventos.forEach(e => {
  tabela.innerHTML += `
    <tr>
      <td>${e.data}</td>
      <td>${e.evento || e.nome}</td>
      <td>${e.local}</td>
    </tr>
  `;
});