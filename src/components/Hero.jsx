import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, PhoneCall, Mail } from "lucide-react";
import { contactInfo } from "../data/siteData.js";

function Hero() {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo.complaintEmail}&su=${encodeURIComponent(
    "Denuncia - Defensa al Consumidor"
  )}&body=${encodeURIComponent(
    "Hola, quiero iniciar una denuncia ante Defensa al Consumidor.\n\nDatos del denunciante:\nNombre y apellido:\nDNI:\nTeléfono:\nDomicilio:\n\nEmpresa denunciada:\nCUIT / Razón social si corresponde:\n\nRelato de los hechos:\n\nDocumentación adjunta:"
  )}`;

  return (
    <section className="hero" id="inicio">
      <div className="hero__bgShape hero__bgShape--one" />
      <div className="hero__bgShape hero__bgShape--two" />

      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <span className="eyebrow">
            <ShieldCheck size={18} />
            Gobierno de Formosa
          </span>

          <h1>Defendemos tus derechos como consumidor.</h1>
          <p>
            La Subsecretaría de Defensa al Consumidor y Usuario de Formosa acompaña,
            asesora y recibe reclamos ante incumplimientos en la contratación de bienes
            y servicios.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href={contactInfo.complaintForm} target="_blank" rel="noreferrer">
              Iniciar denuncia
              <ArrowRight size={18} />
            </a>
            <a className="btn btn--ghost" href={gmailUrl} target="_blank" rel="noreferrer">
              Enviar correo
              <Mail size={18} />
            </a>
          </div>

          <div className="hero__miniCards">
            <article>
              <PhoneCall size={19} />
              <div>
                <strong>{contactInfo.complaintPhone}</strong>
                <span>Línea de denuncias</span>
              </div>
            </article>
            <article>
              <Mail size={19} />
              <div>
                <strong>{contactInfo.complaintEmail}</strong>
                <span>Correo para denuncias</span>
              </div>
            </article>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="heroCard">
            <img src="/assets/images/hero-consumidor.jpg" alt="Atención a consumidores" />
            <div className="heroCard__floating heroCard__floating--top">
              <strong>Atención gratuita</strong>
              <span>Asesoramiento y orientación</span>
            </div>
            <div className="heroCard__floating heroCard__floating--bottom">
              <strong>Ley Nº 24.240</strong>
              <span>Defensa del Consumidor</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
