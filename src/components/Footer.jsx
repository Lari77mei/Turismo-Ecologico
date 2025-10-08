import React from "react";
import styled from "styled-components";

const FooterContainer = styled.footer`
  background: #1a1a1a;
  color: #fff;
  text-align: center;
  padding: 1.5rem 1rem;
  margin-top: 2rem;
  font-size: 0.95rem;

  a {
    color: #2b9286; /* link com contraste */
    text-decoration: underline;
  }

  @media (max-width: 480px) {
    font-size: 0.85rem;
    padding: 1rem 0.5rem;
  }
`;

export default function Footer() {
  return (
    <FooterContainer
      id="contact"
      role="region"
      aria-label="Contato"
    >
      <div>
        Turismo Sustentável © 2025 | contato:{" "}
        <a href="mailto:contato@turismosustentavel.org">
          contato@turismosustentavel.org
        </a>
      </div>
      <div style={{ marginTop: "0.5rem" }}>
        Este site foi desenvolvido com foco em acessibilidade: uso de elementos semânticos,
        contraste adequado, textos alternativos em imagens, navegação por teclado e atributos ARIA
        para leitores de tela.
      </div>
    </FooterContainer>
  );
}
