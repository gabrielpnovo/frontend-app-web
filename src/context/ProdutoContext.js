// src/context/ProdutoContext.js
import React, { createContext, useState, useEffect, useContext } from "react";
import { listarProdutosService, adicionarProdutoController } from "../controllers/ProdutoController";

const ProdutoContext = createContext();

export function ProdutoProvider({ children }) {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    const lista = listarProdutosService();
    setProdutos(lista);
  }, []);

  const adicionarProduto = (novoProduto) => {
    adicionarProdutoController(produtos, novoProduto, setProdutos);
  };

  return (
    <ProdutoContext.Provider value={{ produtos, setProdutos, adicionarProduto }}>
      {children}
    </ProdutoContext.Provider>
  );
}

export const useProdutos = () => useContext(ProdutoContext);
