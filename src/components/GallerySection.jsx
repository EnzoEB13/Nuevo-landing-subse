import React from "react";
import { galleryImages } from "../data/siteData.js";

function GallerySection() {
  return (
    <section className="section gallery">
      <div className="container">
        <div className="sectionHeading">
          <span>Institucional</span>
          <h2>Atención, asesoramiento y acompañamiento</h2>
          <p>
            Reemplazá estas imágenes por fotos reales de oficinas, audiencias,
            atención al público, operativos o campañas institucionales.
          </p>
        </div>

        <div className="gallery__grid">
          {galleryImages.map((src, index) => (
            <figure className={`gallery__item gallery__item--${index + 1}`} key={src}>
              <img src={src} alt={`Imagen institucional ${index + 1}`} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
