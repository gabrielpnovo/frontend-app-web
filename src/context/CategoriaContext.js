// src/context/CategoriaContext.js
import React, { createContext, useState, useEffect, useContext } from "react";
import { listarCategoriasController } from "../controllers/CategoriaController";

const CategoriaContext = createContext();

export function CategoriaProvider({ children }) {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarCategorias() {
      try {
        const lista = await listarCategoriasController();
        setCategorias(lista);
      } catch (err) {
        console.error("Erro ao carregar categorias:", err);
      } finally {
        setLoading(false);
      }
    }
    carregarCategorias();
  }, []);

  return (
    <CategoriaContext.Provider value={{ categorias, setCategorias }}>
      {children}
    </CategoriaContext.Provider>
  );
}

export const useCategorias = () => useContext(CategoriaContext);
