export function listarCategoriasModel() {
  let categorias = []
  const token = localStorage.getItem("jwt");
  fetch('http://localhost:8080/categorias', {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`, // 🔐 envia o JWT
      "Content-Type": "application/json"
    }
  })
  .then(response => {
    if (!response.ok) {
      throw new Error('Erro na requisição: ' + response.status);
    }
    return response.json();
  })
  .then(data => {
    data.forEach(element => {
      let categoria = {
        id: element.id,
        nome: element.nome
      }
      categorias.push(categoria)
    });
  })
  .catch(error => {
    console.error('Erro ao acessar a API:', error);
  });
  return categorias;
}