// src/context/ProdutoContext.js
import React, { createContext, useState, useEffect, useContext } from "react";
import { listarProdutosService, adicionarProdutoController } from "../controllers/ProdutoController";

const ProdutoContext = createContext();

export function ProdutoProvider({ children }) {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarProdutos() {
      const lista = await listarProdutosService();
      setProdutos(lista);
      setLoading(false);
    }
    carregarProdutos();
  }, []);

  const adicionarProduto = (novoProduto) => {
    adicionarProdutoController(produtos, novoProduto, setProdutos);
  };

  const recarregarProdutos = async () => {
  const lista = await listarProdutosService();
  setProdutos(lista);
};

  return (
    <ProdutoContext.Provider value={{ produtos, setProdutos, adicionarProduto, recarregarProdutos  }}>
      {children}
    </ProdutoContext.Provider>
  );
}

export const useProdutos = () => useContext(ProdutoContext);
