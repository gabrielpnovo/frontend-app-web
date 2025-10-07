// src/context/CategoriaContext.js
import React, { createContext, useState, useEffect, useContext } from "react";
import { listarCategoriasController } from "../controllers/CategoriaController";

const CategoriaContext = createContext();

export function CategoriaProvider({ children }) {
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    const lista = listarCategoriasController();
    setCategorias(lista);
  }, []);

  return (
    <CategoriaContext.Provider value={{ categorias, setCategorias }}>
      {children}
    </CategoriaContext.Provider>
  );
}

export const useCategorias = () => useContext(CategoriaContext);
