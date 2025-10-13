import React from "react";
import { GlobalStyle } from "./styles/StyledComponents";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Sustentavel from "./components/Sustentavel";
import Form from "./components/Form";
import Footer from "./components/Footer";
import Caronas from "./components/Caronas"; 

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <main role="main" aria-label="Conteúdo principal">
        <Hero />
        <Sustentavel />
        <Form />        
        <Caronas /> 
      </main>
      <Footer />
    </>
  );
}
