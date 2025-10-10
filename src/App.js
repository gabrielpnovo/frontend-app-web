import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./view/pages/Dashboard";
import Products from "./view/pages/Products";
import OrdensDeProducao from "./view/pages/OrdensDeProducao";
import Login from "./view/pages/Login";
import Layout from "./view/components/Layout/Layout";
import LoginSuccess from "./view/components/Form/LoginSuccess";
import { ProdutoProvider, useProdutos } from "./context/ProdutoContext";
import { CategoriaProvider, useCategorias } from "./context/CategoriaContext";
import { Box, CircularProgress } from "@mui/material";

function AppRoutes() {
  const { loading: loadingProdutos } = useProdutos();
  const { loading: loadingCategorias } = useCategorias();

  const isLoading = loadingProdutos || loadingCategorias;

  // 🟡 Enquanto qualquer um dos contextos ainda estiver carregando
  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  // ✅ Só renderiza as rotas depois que tudo estiver pronto
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/produtos" element={<Products />} />
      <Route path="/ordens" element={<OrdensDeProducao />} />
    </Routes>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem("jwt"));

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (token) setIsAuthenticated(true);
  }, []);

  return (
    <ProdutoProvider>
      <CategoriaProvider>
        <Router>
          {isAuthenticated || localStorage.getItem("jwt") ? (
            <Layout onLogout={() => {
              localStorage.removeItem("jwt");
              setIsAuthenticated(false);
            }}>
              <AppRoutes />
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
