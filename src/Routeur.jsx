import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { useContext } from "react";
import App from "./App.jsx";
import { Details } from "./Details.jsx";
import { Erreur404 } from "./Erreur404.jsx";
import { Login } from "./Login.jsx";
import { SignUp } from "./SignUp.jsx"; 
import { Favorites } from "./Favorites.jsx";
import { AuthContext, AuthProvider } from "./AuthContext.jsx";
import { Menu } from "./Menu.jsx";


function ProtectedRoute({ children }) {
  const { token } = useContext(AuthContext);
  
  if (!token) {
    return <Navigate to="/login" />;
  }
  
  return children;
}

function RouterContent() {
  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/details/:pokemonId" element={<Details />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} /> 
        <Route 
          path="/favorites"
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Erreur404 />} />
      </Routes>
    </>
  );
}

export function Routeur() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <RouterContent />
      </BrowserRouter>
    </AuthProvider>
  );
}