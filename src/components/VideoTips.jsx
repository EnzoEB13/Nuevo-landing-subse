import React from "react";
import { videos } from "../data/siteData.js";
import { PlayCircle } from "lucide-react";

function VideoTips() {
  return (
    <section className="section videos" id="videos">
      <div className="container">
        <div className="sectionHeading">
          <span>Consejos y tips</span>
          <h2>Videos explicativos para consumidores</h2>
          <p>
            Material audiovisual para conocer tus derechos, aprender a comprar de
            forma segura y entender el procedimiento administrativo.
          </p>
        </div>

        <div className="videos__grid">
          {videos.map((video) => (
            <article className="videoCard" key={video.src}>
              <div className="videoCard__media">
                <video controls poster={video.poster} preload="metadata">
                  <source src={video.src} type="video/mp4" />
                  Tu navegador no soporta la reproducción de video.
                </video>
                <span className="videoCard__play">
                  <PlayCircle size={22} />
                </span>
              </div>
              <div className="videoCard__body">
                <h3>{video.title}</h3>
                <p>{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default VideoTips;
