import React from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { contactInfo } from "../data/siteData.js";

function ContactBar() {
  return (
    <section className="contactBar" aria-label="Información rápida de contacto">
      <div className="container contactBar__grid">
        <article>
          <Clock />
          <div>
            <span>Horarios</span>
            <strong>{contactInfo.schedule}</strong>
          </div>
        </article>
        <article>
          <MapPin />
          <div>
            <span>Direcciones</span>
            <strong>{contactInfo.addresses.join(" · ")}</strong>
          </div>
        </article>
        <article>
          <Phone />
          <div>
            <span>Denuncias</span>
            <strong>{contactInfo.complaintPhone}</strong>
          </div>
        </article>
      </div>
    </section>
  );
}

export default ContactBar;
