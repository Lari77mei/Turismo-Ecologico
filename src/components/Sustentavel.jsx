import React from "react";
import styled from "styled-components";
import sustentabilidadeImg from "../assets/images/sustentabilidade.jpg";
import { FaRecycle, FaTint, FaBicycle, FaLightbulb } from "react-icons/fa";

const Section = styled.section.attrs({
  id: "sustentavel",
  role: "region",
  "aria-label": "Como ser Sustentável"
})`
  padding: 3rem 1rem;
  max-width: 1100px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 2rem;
  align-items: center; /* centraliza verticalmente */
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const Text = styled.div``;

const Title = styled.h2`
  margin-bottom: 0.5rem;
`;

const Paragraph = styled.p`
  color: var(--muted);
  margin-bottom: 1rem;
`;

const Topics = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: 0.5rem;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Topic = styled.li`
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  background: var(--card-bg);
  padding: 0.75rem;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.04);
  font-size: 0.98rem;

  svg {
    color: #299f79ff; /* azul-marinho elegante */
    min-width: 26px;
    min-height: 26px;
    margin-top: 4px;
  }
`;

const ImgWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center; /* centraliza na vertical */
`;

const Image = styled.img`
  width: 100%;
  max-width: 360px;
  border-radius: 8px;
  object-fit: cover;
`;

export default function Sustentavel() {
  return (
    <Section>
      <Grid>
        <Text>
          <Title>Como ser Sustentável?</Title>
          <Paragraph>
            Pequenas ações do dia a dia somam grandes mudanças. Abaixo algumas práticas simples e impactantes:
          </Paragraph>

          <Topics>
            <Topic>
              <FaRecycle aria-hidden="true" />
              <div>
                <strong>Reutilizar e reciclar</strong>
                <div>Separe corretamente o lixo e dê nova vida aos materiais.</div>
              </div>
            </Topic>
            <Topic>
              <FaTint aria-hidden="true" />
              <div>
                <strong>Economizar água</strong>
                <div>Conserte vazamentos e prefira banhos mais curtos.</div>
              </div>
            </Topic>
            <Topic>
              <FaBicycle aria-hidden="true" />
              <div>
                <strong>Transporte sustentável</strong>
                <div>Opte por bicicleta, caminhada ou transporte coletivo.</div>
              </div>
            </Topic>
            <Topic>
              <FaLightbulb aria-hidden="true" />
              <div>
                <strong>Economizar energia</strong>
                <div>Desligue luzes e aparelhos quando não usar.</div>
              </div>
            </Topic>
          </Topics>
        </Text>

        <ImgWrapper>
          <Image
            src={sustentabilidadeImg}
            alt="Pessoas participando de ações de sustentabilidade e reciclagem"
          />
        </ImgWrapper>
      </Grid>
    </Section>
  );
}
