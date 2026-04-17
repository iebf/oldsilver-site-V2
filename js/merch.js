function comprar(produtoNome) {
  database.pedidos.push({ produto: produtoNome, data: new Date().toISOString() });
  document.getElementById("msgCompra").innerHTML = "Compra iniciada! (simulação)";
}