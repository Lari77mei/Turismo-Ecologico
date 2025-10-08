import React from "react";
import styled from "styled-components";
import passeiosData from "../data/passeiosData";


const SectionTitle = styled.h2`
  font-size:1.5rem;
  text-align:center;
  margin: 2.5rem 0 1rem 0;
  color: var(--text);
`;

const Container = styled.section`
  max-width:1000px;
  margin: 0 auto 3rem auto;
  display:flex;
  gap:1rem;
  flex-wrap:wrap;
  justify-content:center;
  padding: 0 1rem;
`;

const Card = styled.article`
  background: var(--card-bg);
  width:300px;
  border-radius:12px;
  overflow:hidden;
  box-shadow: 0 6px 18px rgba(0,0,0,0.06);
  display:flex;
  flex-direction:column;
`;

const CardImage = styled.img` width:100%; height:180px; object-fit:cover; `;
const CardContent = styled.div` padding:1rem; flex:1; `;
const Title = styled.h3` font-size:1.1rem; margin-bottom:0.5rem; `;
const Description = styled.p` color:var(--muted); margin-bottom:1rem; `;
const Button = styled.button.attrs({ type: "button" })`
  background: var(--brand-green);
  color:white;
  border:none;
  padding:0.6rem 0.9rem;
  border-radius:8px;
  cursor:pointer;
  &:hover{ background: var(--brand-green-dark); }
`;

export default function Form(){
  return (
    <>
      <SectionTitle id="form">Passeios</SectionTitle>
      <Container aria-label="Lista de passeios">
        {passeiosData.map((p) => (
          <Card key={p.id} role="article" aria-label={`Passeio ${p.titulo}`}>
            <CardImage src={p.imagem} alt={`Imagem do passeio ${p.titulo}`} />
            <CardContent>
              <Title>{p.titulo}</Title>
              <Description>{p.descricao}</Description>
              <Button aria-label={`Saiba mais sobre ${p.titulo}`}>Saiba mais</Button>
            </CardContent>
          </Card>
        ))}
      </Container>
    </>
  );
}
