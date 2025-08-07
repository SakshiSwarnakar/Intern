import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RegisterForm from './components/Register.jsx';
import LoginForm from './components/Login.jsx';
import HomePage from './pages/Home.jsx';
import AboutUs from './pages/About.jsx'
import ProductList from './components/Product.jsx';
import KhaltiPayment from './pages/khalti.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} /> 
                <Route path="/product" element={<ProductList />} /> 
                                <Route path="/Khalti" element={<KhaltiPayment />} /> 


      </Routes>
    </BrowserRouter>
  );
}

export default App;
