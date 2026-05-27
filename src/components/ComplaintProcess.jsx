import React from "react";
import { ClipboardList, FileCheck2 } from "lucide-react";
import { complaintRequirements, complaintSteps, contactInfo } from "../data/siteData.js";

function ComplaintProcess() {
  return (
    <section className="section process" id="denuncias">
      <div className="container process__grid">
        <div>
          <div className="sectionHeading sectionHeading--left">
            <span>Denuncia formal</span>
            <h2>Cómo se inicia el trámite</h2>
            <p>
              Una vez efectuada la denuncia, se fija fecha y hora para una audiencia
              informativa y de conciliación. Si existe acuerdo, se firma un documento
              obligatorio para las partes.
            </p>
          </div>

          <div className="timeline">
            {complaintSteps.map((item) => (
              <article className="timeline__item" key={item.step}>
                <div className="timeline__number">{item.step}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="requirementsCard">
          <div className="requirementsCard__head">
            <ClipboardList />
            <div>
              <span>Requisitos</span>
              <h3>Documentación necesaria</h3>
            </div>
          </div>

          <ul>
            {complaintRequirements.map((item) => (
              <li key={item}>
                <FileCheck2 size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a className="btn btn--primary btn--full" href={contactInfo.complaintForm} target="_blank" rel="noreferrer">
            Completar formulario
          </a>
        </aside>
      </div>
    </section>
  );
}

export default ComplaintProcess;
