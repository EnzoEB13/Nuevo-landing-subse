import React from "react";
import { Facebook, ExternalLink, ImagePlus } from "lucide-react";
import { contactInfo } from "../data/siteData.js";

function FacebookSection() {
  return (
    <section className="section facebookSection" id="facebook">
      <div className="container facebookSection__grid">
        <div className="facebookSection__copy">
          <span className="eyebrow eyebrow--light">
            <Facebook size={18} />
            Últimas publicaciones
          </span>
          <h2>Seguinos en Facebook</h2>
          <p>
            Página Oficial 2026 de la Subsecretaría de Defensa al Consumidor y Usuario de la Provincia de Formosa
          </p>
          <br/>
          <a className="btn btn--white" href={contactInfo.facebook} target="_blank" rel="noreferrer">
            Ver página en Facebook
            <ExternalLink size={18} />
          </a>
        </div>

        <article className="facebookImageCard">
          <img
            src="/assets/images/facebook-publicaciones.jpg"
            alt="Últimas publicaciones de la Subsecretaría de Defensa al Consumidor"
          />

          
        </article>
      </div>
    </section>
  );
}

export default FacebookSection;
