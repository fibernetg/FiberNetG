import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import ParticlesBg from "../components/ParticlesBg";

// TUS IMÁGENES .PNG / .JPEG (IMÁGENES DE FONDO SLIDESHOW)
import img1 from "../assets/fiber1.png";
import img2 from "../assets/fiber2.png";
import img3 from "../assets/fiber3.png";
import img4 from "../assets/fiber4.png";
import img5 from "../assets/fiber5.png";

// TU LOGO PARA EL HERO
import fiberNetgLogo from "../assets/muniditofiberNetg.png";

// Estructura de datos con colores asociados en formato RGB
const slideshowData = [
  { img: img1, navColor: "15_23_42" },
  { img: img2, navColor: "7_43_94" },
  { img: img3, navColor: "11_63_92" },
  { img: img4, navColor: "20_30_50" },
  { img: img5, navColor: "3_15_36" },
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => {
        const nextIndex = (prev + 1) % slideshowData.length;

        // Emitimos el color dinámico al cambiar de slide
        const nextColor = slideshowData[nextIndex].navColor;
        const event = new CustomEvent("navbarColorChange", {
          detail: nextColor,
        });
        window.dispatchEvent(event);

        return nextIndex;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen w-screen flex flex-col justify-center items-center overflow-hidden bg-[#020617] scroll-mt-20"
    >
      {/* 1. SLIDESHOW DE FONDO CON ZOOM CINEMÁTICO */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${slideshowData[index].img})`,
              backgroundPosition: "center",
            }}
          />
        </AnimatePresence>

        {/* 2. CAPA DE CONTRASTE REFINADA */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-900/20 to-slate-950/90 z-10 backdrop-blur-[0.5px]"></div>

        {/* LUCES AMBIENTALES NEÓN */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[140px] rounded-full z-10 pointer-events-none animate-pulse"></div>
      </div>

      {/* 3. CAPA DE PARTÍCULAS */}
      <div className="absolute inset-0 z-20 opacity-40 pointer-events-none">
        <ParticlesBg />
      </div>

      {/* 4. CONTENIDO PRINCIPAL CENTRADO */}
      <div className="relative z-30 px-6 w-full max-w-6xl mx-auto mt-16 flex flex-col justify-center items-center selection:bg-cyan-500/30">
        <motion.div
          className="mb-8 relative flex flex-col items-center md:items-start"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* CONTENEDOR DEL TEXTO */}
          <div className="relative inline-block">
            {/* TÍTULO PRINCIPAL: CELESTE CON BORDE AZUL CORPORATIVO */}
            <h1
              className="text-5xl sm:text-6xl md:text-[85px] font-black tracking-tight leading-none font-sans whitespace-nowrap relative z-10 pr-12 sm:pr-16 md:pr-24"
              style={{
                color: "#60a5fa", // Celeste/Azul claro de relleno
                WebkitTextStroke: "2px #1e40af", // Borde azul fuerte definido
                filter:
                  "drop-shadow(0 0 15px rgba(96,165,250,0.4)) drop-shadow(0 4px 12px rgba(0,0,0,0.9))",
              }}
            >
              FiberNetG
            </h1>

            {/* ELEMENTO GRÁFICO (MUNDO/HAZ) */}
            <div
              className="absolute pointer-events-none z-20
                w-44 h-24 top-[-22px] right-[-30px] 
                sm:w-60 sm:h-36 sm:top-[-26px] sm:right-[-40px] 
                md:w-[410px] md:h-[220px] md:top-[-45px] md:right-[-50px]"
            >
              <img
                src={fiberNetgLogo}
                alt="FiberNetG Elemento Visual"
                className="w-full h-full object-contain"
                style={{
                  filter: "drop-shadow(0 0 25px rgba(34,211,238,0.6))",
                }}
              />
              <div className="absolute top-[40%] left-[70%] -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-52 md:h-52 bg-sky-500/20 blur-3xl rounded-full z-0 pointer-events-none"></div>
            </div>
          </div>

          {/* SUBTÍTULO: TEXTO NEGRO CON BORDE CELESTE Y AJUSTE DE ESPACIADO */}
          <div className="w-full text-center md:text-left mt-[-2px] md:mt-[-6px] md:pl-1 relative z-30">
            <h2
              className="text-lg sm:text-xl md:text-[28px] font-black tracking-[0.05em] uppercase font-sans whitespace-nowrap leading-none"
              style={{
                color: "#0f172a", // Letra color negro/pizarra oscuro para contraste web
                WebkitTextStroke: "1px #38bdf8", // Borde celeste idéntico al logo original
                filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.8))",
              }}
            >
              Wireless & Fibra óptica
            </h2>
          </div>
        </motion.div>

        {/* DESCRIPCIÓN */}
        {/* DESCRIPCIÓN REFINADA: SIN FONDO Y CON CONTORNO SUAVE */}
        <motion.p
          className="text-white text-base md:text-xl max-w-3xl mb-12 leading-relaxed font-bold tracking-wide text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          style={{
            filter:
              "drop-shadow(0px 2px 4px rgba(0, 0, 0, 1)) drop-shadow(0px 4px 12px rgba(0, 0, 0, 0.8))",
          }}
        >
          Liderando la nueva era de conectividad ultrarrápida. Ofrecemos
          soluciones de internet de alto rendimiento diseñadas para potenciar tu
          hogar y empresa con tecnología de vanguardia.
        </motion.p>

        {/* BOTONES */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center z-40"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <a
            href="#planes"
            className="w-56 py-4 border-2 border-white/20 hover:border-blue-600 bg-white/5 hover:bg-blue-600 text-white rounded-full font-bold uppercase tracking-widest transition-all duration-300 backdrop-blur-md hover:-translate-y-1 text-center shadow-lg hover:shadow-[0_15px_30px_rgba(37,99,235,0.4)]"
          >
            Ver Planes
          </a>
          <a
            href="#contacto"
            className="w-56 py-4 border-2 border-white/20 hover:border-blue-600 bg-white/5 hover:bg-blue-600 text-white rounded-full font-bold uppercase tracking-widest transition-all duration-300 backdrop-blur-md hover:-translate-y-1 text-center shadow-lg hover:shadow-[0_15px_30px_rgba(37,99,235,0.4)]"
          >
            Contratar Aquí
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
