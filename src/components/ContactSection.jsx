import React from "react";
import { Mail, MapPin, Phone, Clock, Facebook } from "lucide-react";
import { contactInfo } from "../data/siteData.js";

function ContactSection() {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo.complaintEmail}&su=${encodeURIComponent(
    "Denuncia - Defensa al Consumidor"
  )}`;

  return (
    <section className="section contact" id="contacto">
      <div className="container contact__grid">
        <div className="contact__copy">
          <span>Contacto</span>
          <h2>Canales de atención y denuncias</h2>
          <p>
            Podés comunicarte por teléfono, correo electrónico, formulario web o
            acercarte a las oficinas de atención en los horarios indicados.
          </p>

          <div className="contact__actions">
            <a className="btn btn--primary" href={contactInfo.complaintForm} target="_blank" rel="noreferrer">
              Formulario de denuncias
            </a>
            <a className="btn btn--outline" href={gmailUrl} target="_blank" rel="noreferrer">
              Abrir Gmail
            </a>
          </div>
        </div>

        <div className="contactCards">
          <article>
            <MapPin />
            <div>
              <span>Direcciones</span>
              <strong>Luis Fontana 840</strong>
              <strong>José M. Uriburu Nº 820 - 2° Piso</strong>
            </div>
          </article>
          <article>
            <Clock />
            <div>
              <span>Horarios</span>
              <strong>{contactInfo.schedule}</strong>
            </div>
          </article>
          <article>
            <Phone />
            <div>
              <span>Teléfono denuncias</span>
              <a href={`tel:${contactInfo.complaintPhone}`}>{contactInfo.complaintPhone}</a>
            </div>
          </article>
          <article>
            <Mail />
            <div>
              <span>Correo denuncias</span>
              <a href={`mailto:${contactInfo.complaintEmail}`}>{contactInfo.complaintEmail}</a>
            </div>
          </article>
          <article>
            <Facebook />
            <div>
              <span>Facebook</span>
              <a href={contactInfo.facebook} target="_blank" rel="noreferrer">
                Subsecretaría de Defensa al Consumidor
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
