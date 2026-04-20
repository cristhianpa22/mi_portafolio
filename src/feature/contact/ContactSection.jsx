import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  faGithub,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const ContactSection = () => {
  const form = useRef();
  const date = new Date();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_kt849dc",
        "template_p5za1d4",
        form.current,
        "C4_X_HfV2braAOvZW",
      )
      .then(
        () => {
          alert("TRANSMISSION_SUCCESSFUL: Mensaje enviado correctamente.");
          form.current.reset();
        },
        (error) => {
          alert("TRANSMISSION_FAILED: Reintente más tarde.", error.text);
        },
      );
  };

  return (
    <section id="contact" className="py-20 px-6 bg-[#080a0c] font-mono">
      <article className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <header>
            <p className="text-[#00FFFF] text-xs tracking-[0.3em] font-bold">
              /SECURE/CHANNEL
            </p>
            <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tighter mt-2">
              INICIAR CONEXIÓN
            </h2>
          </header>

          <p className="text-gray-500 max-w-sm leading-relaxed">
            ¿Listo para sintetizar algo extraordinario? Usa el formulario para
            transmitir tu propuesta. Response latency is typically &lt; 24ms.
          </p>

          <address className="space-y-4 text-sm">
            <div className="flex items-center gap-4 text-gray-400">
              <span className="text-[#00FFFF]">@</span>
              <a
                href="mailto:cristhianp.soft@gmail.com"
                className="hover:text-white transition-colors"
              >
                cristhianp.soft@gmail.com
              </a>
            </div>
          </address>
        </div>
        <div className="bg-[#0e1217] p-8 border border-white/5 rounded-sm relative">
          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="user_name"
                className="text-[10px] text-[#00FFFF] uppercase tracking-widest font-bold"
              >
                Nombre de usuario
              </label>
              <input
                id="user_name"
                type="text"
                name="user_name"
                autoComplete="name"
                placeholder="NOMBRE_REQUERIDO"
                required
                className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-[#00FFFF] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="user_email"
                className="text-[10px] text-[#00FFFF] uppercase tracking-widest font-bold"
              >
                Gmail
              </label>
              <input
                id="user_email"
                type="email"
                name="user_email"
                autoComplete="email"
                placeholder="GMAIL_REQUERIDO"
                required
                className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-[#00FFFF] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-[#00FFFF] uppercase tracking-widest font-bold">
                Mensaje
              </label>
              <textarea
                name="message"
                rows="4"
                autoComplete="off"
                aria-label="Mensaje"
                title="Mensaje"
                placeholder="DESCRIPCION_PROYECTO ..."
                required
                className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-[#00FFFF] transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#00FFFF] text-[#080a0c] font-bold py-4 flex items-center justify-center gap-4 hover:bg-[#00FFFF]/90 transition-all uppercase tracking-widest group"
            >
              ENVIAR_MENSAJE
              <span className="group-hover:translate-x-2 transition-transform">
                &gt;
              </span>
            </button>
          </form>
        </div>
      </article>

      <footer className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 tracking-widest uppercase">
        <p>
          {" "}
          {date.getFullYear()}
          // @padillaDEv
        </p>
        <div className="flex gap-8">
          <a
            href="https://github.com/cristhianpa22"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white flex items-center gap-2"
            aria-label="Visitar perfil de GitHub"
            title="Perfil de GitHub"
          >
            <FontAwesomeIcon icon={faGithub} title="GitHub" /> GITHUB
          </a>
          <a
            href="https://wa.me/573143479381"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#25D366] transition-colors flex items-center gap-2"
            aria-label="Contactar por WhatsApp"
            title="Enviar mensaje de WhatsApp"
          >
            <FontAwesomeIcon icon={faWhatsapp} title="WhatsApp" /> WHATSAPP
          </a>
        </div>
        <p>V1.0.0 </p>
      </footer>
    </section>
  );
};

export default ContactSection;
