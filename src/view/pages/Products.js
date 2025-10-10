import React from "react";
import { useProdutos } from "../../context/ProdutoContext";
<<<<<<< HEAD
import { useCategorias } from "../../context/CategoriaContext";import { useProdutos } from "../../context/ProdutoContext";
=======
>>>>>>> develop
import { useCategorias } from "../../context/CategoriaContext";
import ProductForm from "../components/Form/ProductForm";

export default function Products() {
  const { produtos, adicionarProduto } = useProdutos();
  const { categorias } = useCategorias();

  return (
    <div>
      <ProductForm onAddProduto={adicionarProduto} categorias={categorias}/> 
    </div>
  );
}
