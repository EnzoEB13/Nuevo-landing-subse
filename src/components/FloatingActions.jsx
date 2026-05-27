import React from "react";
import { Mail, Phone } from "lucide-react";
import { contactInfo } from "../data/siteData.js";

function FloatingActions() {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo.complaintEmail}&su=${encodeURIComponent(
    "Denuncia - Defensa al Consumidor"
  )}`;

  return (
    <div className="floatingActions" aria-label="Accesos rápidos">
      <a href={`tel:${contactInfo.complaintPhone}`} aria-label="Llamar a denuncias">
        <Phone size={21} />
      </a>
      <a href={gmailUrl} target="_blank" rel="noreferrer" aria-label="Enviar denuncia por Gmail">
        <Mail size={21} />
      </a>
    </div>
  );
}

export default FloatingActions;
