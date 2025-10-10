export async function listarProdutosModel() {
  const token = localStorage.getItem("jwt");

  try {
    const response = await fetch("http://localhost:8080/produtos", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Erro na requisição: " + response.status);
    }

    const data = await response.json();

    return data.map((element) => ({
      id: element.id,
      produto: element.nome,
      descricao: element.descricao,
      categoria: element.categoriaNome,
      preco: element.preco,
      atual: element.estoqueAtual,
      min: element.estoqueMinimo,
      max: element.estoqueMaximo,
    }));
  } catch (error) {
    console.error("Erro ao acessar a API:", error);
    return [];
  }
}


export function adicionarProdutoModel(produtos, produto) {
  
  const produtoAtualizado = {
    nome: produto.produto,
    descricao: produto.descricao,
    preco: produto.preco,
    estoqueMaximo: produto.max,
    estoqueMinimo: produto.min,
    estoqueAtual: produto.atual,
    categoriaId: produto.categoria,
  };

  console.log("Produto a ser enviado:", produtoAtualizado);

  // Realizando o POST
  fetch("http://localhost:8080/produtos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(produtoAtualizado),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Sucesso:", data);
    })
    .catch((error) => {
      console.error("Erro:", error);
    });

    return [...produtos, produto];
}
