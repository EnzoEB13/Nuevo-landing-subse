import React from "react";
import { claimTypes } from "../data/siteData.js";
import { BadgeCheck } from "lucide-react";

function ClaimsSection() {
  return (
    <section className="section claims" id="reclamos">
      <div className="container">
        <div className="sectionHeading">
          <span>Tipos de reclamos</span>
          <h2>¿Qué reclamos podés presentar?</h2>
          <p>
            Se reciben denuncias relacionadas con incumplimientos en ofertas,
            contratación de bienes, servicios, tarjetas de crédito, lealtad comercial
            y situaciones de consumo.
          </p>
        </div>

        <div className="claims__grid">
          {claimTypes.map((claim, index) => (
            <article className="claimCard revealCard" key={claim.title} style={{ "--delay": `${index * 80}ms` }}>
              <div className="claimCard__icon">
                <BadgeCheck size={24} />
              </div>
              <h3>{claim.title}</h3>
              <p>{claim.text}</p>
            </article>
          ))}
        </div>

        <div className="infoPanel">
          <div>
            <span className="infoPanel__tag">Recordá</span>
            <h3>Como consumidores tenemos derechos y debemos hacerlos valer.</h3>
          </div>
          <p>
            La Subsecretaría está para acompañar, asesorar y defender a quienes
            realizan reclamos o denuncias frente a incumplimientos.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ClaimsSection;
