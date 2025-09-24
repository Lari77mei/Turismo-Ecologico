import React, { useState } from "react";
import styled from "styled-components";
import passeiosData from "../data/passeiosData";

// Título da seção
const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin: 120px 0 2rem 0; /* espaço do header fixo */
  color: #144631ff;

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-top: 100px;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
    margin-top: 90px;
  }
`;

// Container geral da lista
const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto 2rem auto;
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  justify-content: center;
`;

// Card de cada passeio
const Card = styled.div`
  background: #f0f8f8;
  border-radius: 12px;
  overflow: hidden;
  width: 300px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
`;

// Imagem do passeio
const CardImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

// Conteúdo do card
const CardContent = styled.div`
  padding: 1rem;
  flex: 1;
`;

const Title = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;

const Description = styled.p`
  font-size: 1rem;
  color: #333;
  margin-bottom: 1rem;
`;

const Button = styled.button`
  padding: 0.7rem 1rem;
  background: #2b9286;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: 0.3s;
  &:hover { background: #25887c; }
`;

export default function Form() {
  const [passeios] = useState(passeiosData); // estado apenas para demonstração

  return (
    <>
      <SectionTitle>Passeios</SectionTitle>
      <Container>
        {passeios.map((p) => (
          <Card key={p.id}>
            <CardImage src={p.imagem} alt={p.titulo} />
            <CardContent>
              <Title>{p.titulo}</Title>
              <Description>{p.descricao}</Description>
              <Button>Saiba mais</Button>
            </CardContent>
          </Card>
        ))}
      </Container>
    </>
  );
}
