import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./view/pages/Dashboard";
import Products from "./view/pages/Products";
import OrdensDeProducao from "./view/pages/OrdensDeProducao";
import Login from "./view/pages/Login";
import Layout from "./view/components/Layout/Layout";
import { gerarOrdemProducaoController } from "./controllers/OrdemProducaoController";
import { adicionarProdutoController, listarProdutosService } from "./controllers/ProdutoController";
import { listarCategoriasController } from "./controllers/CategoriaController";
import LoginSuccess from "./view/components/Form/LoginSuccess";

import { ProdutoProvider } from "./context/ProdutoContext";
import { CategoriaProvider } from "./context/CategoriaContext";

function App() {

  // Estado para simular autenticação
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem("jwt"));
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);

  // Recupera o JWT do localStorage no carregamento inicial
  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      setProdutos(listarProdutosService());
      setCategorias(listarCategoriasController());
    } else {
      setProdutos([]);
      setCategorias([]);
    }
  }, [isAuthenticated]);
  return (
    <ProdutoProvider>
      <CategoriaProvider>
        <Router>
          {isAuthenticated || localStorage.getItem("jwt") ? (
            <Layout onLogout={() => {
              localStorage.removeItem("jwt");
              setIsAuthenticated(false);
            }}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/produtos" element={<Products />} />
                <Route path="/ordens" element={<OrdensDeProducao />} />
              </Routes>
            </Layout>
          ) : (
            <Routes>
              <Route path="/login" element={<Login onLoginSuccess={(jwt) => setIsAuthenticated(true)} />} />
              <Route path="/login/success" element={<LoginSuccess onLogin={(token) => setIsAuthenticated(true)} />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
          )}
        </Router>
      </CategoriaProvider>
    </ProdutoProvider>
  );
}

export default App;
