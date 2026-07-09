import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Ninos from "./pages/Ninos";
import Hombres from "./pages/Hombres";
import Mujeres from "./pages/Mujeres";
// Importamos los iconos de lucide-react (incluyendo las flechas del carrusel)
import {
  Calendar,
  ArrowRight,
  Heart,
  Mail,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function App() {
  /* ==========================================
     📸 CONFIGURACIÓN DEL CARRUSEL DE IMÁGENES
     ========================================== */

  // Lista de imágenes locales cargadas desde tu carpeta public/img/
  const carruselImagenes = [
    "/img/doctora-01.jpg",
    "/img/doctora-04 (1).jpg",
    "/img/doctora-02.jpg",
  ];

  // Estado para saber qué número de imagen se está mostrando actualmente
  const [currentIndex, setCurrentIndex] = useState(0);

  // Función para ir a la foto anterior (Flecha Izquierda)
  const anteriorImagen = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? carruselImagenes.length - 1 : prevIndex - 1,
    );
  };

  // Función para ir a la siguiente foto (Flecha Derecha)
  const siguienteImagen = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === carruselImagenes.length - 1 ? 0 : prevIndex + 1,
    );
  };

  // Efecto automático: Cambia la imagen sola cada 3 segundos
  useEffect(() => {
    const temporizador = setInterval(siguienteImagen, 3000);
    return () => clearInterval(temporizador);
  }, [currentIndex]);

  /* ==========================================
     📅 CONFIGURACIÓN DE LOGICA PARA WHATSAPP
     ========================================== */

  // Variables de estado para capturar los datos que el cliente escriba en el formulario
  const [nombreCita, setNombreCita] = useState("");
  const [fechaCita, setFechaCita] = useState("");

  // Función que se activa al darle click al botón del formulario
  const enviarCitaWhatsApp = (e) => {
    e.preventDefault(); // Evita que la página se recargue por defecto

    const numeroWsp = "51978510800"; // Número oficial de Landvision

    // Armamos el texto limpio para el WhatsApp
    const mensaje = `Hola Landvision 👓! Quiero agendar una cita en tienda.\n\n👤 *Nombre:* ${nombreCita}\n📅 *Fecha y Hora:* ${fechaCita}\n\nPor favor, confírmenme la disponibilidad.`;

    // Creamos la URL y redireccionamos abriendo otra pestaña segura
    const url = `https://wa.me/${numeroWsp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="bg-[#FCFAF7] text-[#0F172A] min-h-screen font-sans antialiased overflow-x-hidden">
      {/* 📍 TOP BAR: Barra informativa roja superior */}

      {/* 🗺️ NAVBAR FLOTANTE TRASLÚCIDO PREMIUM CORREGIDO */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-orange-100 sticky top-0 z-50 shadow-sm w-full">
        <div className="h-20 px-4 sm:px-6 md:px-12 flex items-center justify-between max-w-7xl mx-auto w-full">
          {/* 1. CONTENEDOR DEL LOGO ADAPTABLE */}
          <div className="flex items-center shrink-0">
            <a href="/">
              <img
                src="/img/SSSSSS.jpeg"
                alt="Visión Terrestre Logo"
                className="h-[44px] sm:h-[52px] md:w-[394px] md:h-[72px] w-auto object-contain transition-all duration-300"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
            </a>
            {/* Texto de respaldo en caso no cargue la imagen */}
            <div className="hidden font-black text-xl tracking-tight text-[#0F172A] items-center gap-2">
              VISIÓN TERRESTRE{" "}
              <Heart className="w-5 h-5 text-[#E53E3E] fill-[#E53E3E]" />
            </div>
          </div>

          {/* 2. ENLACES DE ESCRITORIO */}
          <div className="hidden lg:flex items-center gap-6 lg:gap-8 text-sm font-bold text-[#475569]">
            <a href="/" className="hover:text-[#E53E3E] transition-colors">
              Inicio
            </a>
            <a
              href="/#inicio"
              className="hover:text-[#E53E3E] transition-colors"
            >
              Quiénes Somos
            </a>
            <a
              href="/#estilos"
              className="hover:text-[#E53E3E] transition-colors"
            >
              Colecciones
            </a>
            <a
              href="/#servicios"
              className="hover:text-[#E53E3E] transition-colors"
            >
              Diagnóstico
            </a>
            <a
              href="/#agendar"
              className="hover:text-[#E53E3E] transition-colors"
            >
              Citas
            </a>
          </div>

          {/* 3. BOTÓN DE ACCIÓN (ESCRITORIO) */}
          <div className="hidden lg:flex items-center">
            <a
              href="#agendar"
              className="bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold px-6 py-3 rounded-full shadow-md flex items-center gap-2 transition-all shrink-0"
            >
              <Calendar className="w-4 h-4 text-[#E53E3E]" /> Examen de la
              agenda
            </a>
          </div>

          {/* 4. BOTÓN DE ACCIÓN Y MENÚ HAMBURGUESA PARA CELULARES */}
          <div className="lg:hidden flex items-center gap-3">
            <a
              href="#agendar"
              className="bg-[#0F172A] hover:bg-[#1E293B] text-white text-[10px] sm:text-xs font-bold px-3 sm:px-5 py-2.5 rounded-full shadow-md flex items-center gap-1.5 transition-all"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E53E3E]" />
              <span>Agenda</span>
            </a>

            <button
              onClick={() => {
                const menu = document.getElementById("mobile-menu");
                menu.classList.toggle("hidden");
              }}
              className="p-2 text-[#0F172A] hover:bg-orange-50 rounded-xl focus:outline-none transition-colors"
              aria-label="Abrir menú"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* 5. MENÚ DESPLEGABLE EXCLUSIVO EN MÓVILES */}
        <div
          id="mobile-menu"
          className="hidden lg:hidden bg-white/95 backdrop-blur-md border-t border-orange-50 px-6 py-4 space-y-3 shadow-inner w-full"
        >
          <a
            href="/"
            className="block text-sm font-bold text-[#475569] hover:text-[#E53E3E] py-2 transition-colors"
          >
            Inicio
          </a>
          <a
            href="/#inicio"
            className="block text-sm font-bold text-[#475569] hover:text-[#E53E3E] py-2 transition-colors"
          >
            Quiénes Somos
          </a>
          <a
            href="/#estilos"
            className="block text-sm font-bold text-[#475569] hover:text-[#E53E3E] py-2 transition-colors"
          >
            Colecciones
          </a>
          <a
            href="/#servicios"
            className="block text-sm font-bold text-[#475569] hover:text-[#E53E3E] py-2 transition-colors"
          >
            Diagnóstico
          </a>
          <a
            href="/#agendar"
            className="block text-sm font-bold text-[#475569] hover:text-[#E53E3E] py-2 transition-colors"
          >
            Citas
          </a>
        </div>
      </nav>

      {/* 🔀 CONTENEDOR DINÁMICO DE RUTAS */}
      <Routes>
        {/* RUTA PRINCIPAL: Muestra la Landing Page entera */}
        <Route
          path="/"
          element={
            <>
              {/* 🚀 HERO SECTION */}
              <header
                id="inicio"
                className="py-8 md:py-20 max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-7 space-y-4 md:space-y-6 text-center lg:text-left">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-[#E53E3E] bg-[#FFF5F5] px-3 py-1.5 rounded-full border border-orange-100 inline-block">
                    Examen Clínico Completo
                  </span>
                  <h1 className="text-3xl md:text-6xl font-black text-[#0F172A] leading-[1.1] tracking-tight">
                    Tu visión merece <br /> Tu mirada más <br />
                    <span className="text-[#E53E3E] font-serif italic font-normal">
                      humana e integral
                    </span>
                  </h1>
                  <p className="text-sm md:text-lg text-[#475569] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                    Especialistas reconocidos clínicamente, listos para
                    atenderte bajo una perspectiva humana y tecnología de
                    vanguardia para resguardar tu salud visual en la región del
                    Cusco.
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 md:gap-4 pt-2">
                    <a
                      href="#estilos"
                      className="bg-[#E53E3E] hover:bg-[#C53030] text-white text-xs md:text-sm font-bold px-5 md:px-6 py-3 rounded-full shadow-lg transition-all"
                    >
                      Ver Catálogo
                    </a>
                    <a
                      href="#agendar"
                      className="bg-white text-[#0F172A] border border-orange-200 text-xs md:text-sm font-bold px-5 md:px-6 py-3 rounded-full shadow-md transition-all"
                    >
                      Reservar Cita
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5 w-full">
                  <div className="bg-white p-3 md:p-4 rounded-[32px] md:rounded-[40px] shadow-2xl border border-orange-100/40 max-w-md mx-auto relative group">
                    <div className="rounded-[24px] md:rounded-[28px] h-[240px] md:h-[360px] w-full overflow-hidden relative shadow-inner">
                      <img
                        src={carruselImagenes[currentIndex]}
                        className="h-full w-full object-cover transition-all duration-500 ease-in-out transform"
                        alt="Galería interactiva Landvision"
                      />
                    </div>
                    <button
                      onClick={anteriorImagen}
                      className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0F172A] p-2 rounded-full shadow-md hover:scale-110 transition-all z-10"
                    >
                      <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                    <button
                      onClick={siguienteImagen}
                      className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0F172A] p-2 rounded-full shadow-md hover:scale-110 transition-all z-10"
                    >
                      <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                    <div className="flex justify-center gap-1.5 mt-3 md:mt-4">
                      {carruselImagenes.map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${currentIndex === idx ? "w-5 md:w-6 bg-[#E53E3E]" : "w-1.5 md:w-2 bg-orange-100"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </header>

              {/* 👓 CATEGORÍAS */}
              <section
                id="estilos"
                className="py-12 md:py-16 bg-white border-t border-b border-orange-100/50"
              >
                <div className="max-w-7xl mx-auto px-4 md:px-12">
                  <div className="text-center space-y-2 mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-4xl font-black text-[#0F172A] tracking-tight">
                      Encuentra tu estilo
                    </h2>
                    <p className="text-[#475569] text-xs md:text-sm max-w-md mx-auto">
                      Diseños pensados en tu comodidad, fisonomía y protección.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
                    {/* Tarjeta 1: Niños */}
                    <div className="relative rounded-[24px] md:rounded-[32px] overflow-hidden h-[320px] md:h-[380px] shadow-lg border border-orange-100">
                      <img
                        src="img/niños.png"
                        className="absolute inset-0 w-full h-full object-cover"
                        alt="Colección Niños"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent"></div>
                      <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-center space-y-3">
                        <h3 className="text-lg md:text-xl font-black text-white">
                          NIÑOS
                        </h3>
                        <Link
                          to="/coleccion-ninos"
                          className="w-full bg-[#E53E3E] hover:bg-[#C53030] text-white text-xs font-bold py-2.5 md:py-3 rounded-full block text-center transition-colors"
                        >
                          Ver colección
                        </Link>
                      </div>
                    </div>
                    {/* Tarjeta 2: Hombres */}
                    <div className="relative rounded-[24px] md:rounded-[32px] overflow-hidden h-[320px] md:h-[380px] shadow-lg border border-orange-100">
                      <img
                        src="img/adulto.png"
                        className="absolute inset-0 w-full h-full object-cover"
                        alt="Colección Hombres"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent"></div>
                      <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-center space-y-3">
                        <h3 className="text-lg md:text-xl font-black text-white">
                          HOMBRES
                        </h3>
                        <Link
                          to="/coleccion-hombres"
                          className="w-full bg-[#E53E3E] hover:bg-[#C53030] text-white text-xs font-bold py-2.5 md:py-3 rounded-full block text-center transition-colors"
                        >
                          Ingresar a la sala
                        </Link>
                      </div>
                    </div>
                    {/* Tarjeta 3: Mujeres */}
                    <div className="relative rounded-[24px] md:rounded-[32px] overflow-hidden h-[320px] md:h-[380px] shadow-lg border border-orange-100 sm:col-span-2 md:col-span-1">
                      <img
                        src="img/mujer.png"
                        className="absolute inset-0 w-full h-full object-cover"
                        alt="Colección Mujeres"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent"></div>
                      <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-center space-y-3">
                        <h3 className="text-lg md:text-xl font-black text-white">
                          MUJERES
                        </h3>
                        <Link
                          to="/coleccion-mujeres"
                          className="w-full bg-[#E53E3E] hover:bg-[#C53030] text-white text-xs font-bold py-2.5 md:py-3 rounded-full block text-center transition-colors"
                        >
                          Ingresar a la sala
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 🔬 DIAGNÓSTICO */}
              <section
                id="servicios"
                className="py-12 md:py-20 max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
              >
                <div className="w-full">
                  <div className="bg-white p-3 md:p-4 rounded-[32px] md:rounded-[40px] shadow-xl border border-orange-100/60 max-w-lg mx-auto">
                    <img
                      src="img/lentes.png"
                      className="rounded-[24px] md:rounded-[28px] h-[240px] md:h-[340px] w-full object-cover"
                      alt="Diagnóstico tecnológico"
                    />
                  </div>
                </div>
                <div className="space-y-4 text-center md:text-left">
                  <h2 className="text-2xl md:text-4xl font-black text-[#0F172A] tracking-tight leading-tight">
                    Diagnóstico visual transparente,{" "}
                    <br className="hidden md:inline" /> sin adivinanzas
                  </h2>
                  <p className="text-sm md:text-base text-[#475569] leading-relaxed">
                    Nuestra metodología clínica no solo se basa en la
                    experiencia, sino en la objetividad de equipos de última
                    generación. Cada examen sigue un protocolo ético riguroso.
                  </p>
                </div>
              </section>

              {/* 🌍 HISTORIA */}
              <section className="py-12 md:py-20 bg-[#0F172A] text-white my-6 md:my-10 rounded-[32px] md:rounded-[40px] overflow-hidden max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="space-y-4 text-center md:text-left order-2 md:order-1">
                  <h2 className="text-2xl md:text-5xl font-black tracking-tight leading-tight">
                    De ver dificultades <br />a fundar{" "}
                    <span className="text-[#E53E3E] font-serif italic font-normal">
                      Landvision
                    </span>
                  </h2>
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                    Landvision nació en las rutas de Cusco, viendo cómo la falta
                    de acceso a salud visual limitaba los sueños de miles de
                    personas.
                  </p>
                </div>
                <div className="w-full order-1 md:order-2">
                  <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-gray-800 max-w-lg mx-auto">
                    <img
                      src="img/campana-municipalidad-01.jpg"
                      className="h-[220px] md:h-[320px] w-full object-cover"
                      alt="Campaña Social Cusco"
                    />
                  </div>
                </div>
              </section>

              {/* 🤝 SECCIÓN ALIADOS */}
              <section className="py-10 bg-white/40 border-b border-orange-100/50 text-center rounded-[24px] md:rounded-[32px] max-w-7xl mx-auto overflow-hidden">
                <style>{`
                @keyframes marquee {
                  0% { transform: translateX(0%); }
                  100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                  display: flex;
                  width: max-content;
                  animation: marquee 25s linear infinite;
                }
                .animate-marquee:hover {
                  animation-play-state: paused;
                }
              `}</style>
                <div className="max-w-7xl mx-auto px-4">
                  <span className="text-[10px] uppercase font-black tracking-widest text-[#475569] block mb-4 md:mb-6">
                    Alianzas Institucionales · Confían en Nosotros
                  </span>
                  <div className="overflow-hidden w-full relative py-2">
                    <div className="animate-marquee gap-4 md:gap-6">
                      {[
                        {
                          name: "Muni. Calca",
                          logo: "/img/logocalca.jpeg",
                          link: "https://www.gob.pe/municalca",
                        },
                        {
                          name: "Municipio de Urubamba",
                          logo: "/img/logourubamba.jpeg",
                          link: "https://www.gob.pe/muniurubamba",
                        },
                        {
                          name: "Muni. Ollantaytambo",
                          logo: "/img/logoolla.jpeg",
                          link: "https://www.gob.pe/muniollantaytambo",
                        },
                        {
                          name: "Gob. Reg. Apurímac",
                          logo: "/img/logoapurimac.jpeg",
                          link: "https://www.gob.pe/regionapurimac",
                        },
                        {
                          name: "Muni. Cusco",
                          logo: "/img/logocusco.jpeg",
                          link: "https://www.gob.pe/municusco",
                        },
                        {
                          name: "Muni. Calca",
                          logo: "/img/logocalca.jpeg",
                          link: "https://www.gob.pe/municalca",
                        },
                        {
                          name: "Municipio de Urubamba",
                          logo: "/img/logourubamba.jpeg",
                          link: "https://www.gob.pe/muniurubamba",
                        },
                        {
                          name: "Muni. Ollantaytambo",
                          logo: "/img/logoolla.jpeg",
                          link: "https://www.gob.pe/muniollantaytambo",
                        },
                        {
                          name: "Gob. Reg. Apurímac",
                          logo: "/img/logoapurimac.jpeg",
                          link: "https://www.gob.pe/regionapurimac",
                        },
                        {
                          name: "Muni. Cusco",
                          logo: "/img/logocusco.jpeg",
                          link: "https://www.gob.pe/municusco",
                        },
                      ].map((aliado, index) => (
                        <a
                          key={index}
                          href={aliado.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white px-4 md:px-5 py-2 md:py-2.5 rounded-xl border border-orange-100 text-xs font-extrabold text-[#475569] shadow-sm flex items-center gap-2 md:gap-3 hover:border-[#E53E3E] hover:text-[#E53E3E] transition-all shrink-0 cursor-pointer"
                        >
                          <img
                            src={aliado.logo}
                            alt={aliado.name}
                            className="w-4 h-4 md:w-5 md:h-5 object-contain rounded-sm"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                          <span>{aliado.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 📝 FORMULARIO */}
              <section
                id="agendar"
                className="py-12 md:py-16 max-w-3xl mx-auto px-4 text-center"
              >
                <div className="bg-white p-6 md:p-8 rounded-[32px] md:rounded-[40px] shadow-2xl border border-orange-100">
                  <h3 className="text-xl md:text-2xl font-black text-[#0F172A]">
                    Reserva tu cita en tienda
                  </h3>
                  <p className="text-xs md:text-sm text-[#475569] mt-1 mb-6">
                    Mídete la vista con nuestros especialistas certificados en
                    Cusco.
                  </p>
                  <form
                    onSubmit={enviarCitaWhatsApp}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-xs font-bold text-[#475569]"
                  >
                    <div className="space-y-1">
                      <span>Nombres:</span>
                      <input
                        type="text"
                        required
                        value={nombreCita}
                        onChange={(e) => setNombreCita(e.target.value)}
                        placeholder="Ej. Jhonatan Perez"
                        className="w-full p-3 rounded-xl bg-[#FCFAF7] border focus:outline-none focus:border-[#E53E3E] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <span>¿Qué día y hora vendrás?:</span>
                      <input
                        type="datetime-local"
                        required
                        value={fechaCita}
                        onChange={(e) => setFechaCita(e.target.value)}
                        className="w-full p-3 rounded-xl bg-[#FCFAF7] border focus:outline-none focus:border-[#E53E3E] transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      className="sm:col-span-2 bg-[#0F172A] text-white font-black py-3.5 md:py-4 rounded-xl text-xs md:text-sm mt-2 hover:bg-[#25D366] transition-colors flex items-center justify-center gap-2 shadow-md w-full"
                    >
                      Confirmar Cita por WhatsApp
                    </button>
                  </form>
                </div>
              </section>
            </>
          }
        />

        {/* RUTAS ASOCIADAS A LAS PÁGINAS INDEPENDIENTES DEL CATÁLOGO */}
        <Route path="/coleccion-ninos" element={<Ninos />} />
        <Route path="/coleccion-hombres" element={<Hombres />} />
        <Route path="/coleccion-mujeres" element={<Mujeres />} />
      </Routes>

      {/* 🕋 FOOTER */}
      <footer className="bg-[#0F172A] text-white pt-12 md:pt-16 pb-8 border-t border-gray-800 px-4 md:px-12 mt-12 md:mt-20 rounded-t-[32px] md:rounded-t-[40px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 text-center sm:text-left mb-10 md:mb-12">
          <div className="space-y-4 md:space-y-6">
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto sm:mx-0">
              Especialistas en salud visual integral con enfoque humano y
              tecnología de precisión. Líderes en Cusco y el sur del Perú.
            </p>
          </div>
          <div className="space-y-3 md:space-y-4">
            <h5 className="text-sm font-bold tracking-wide text-white">
              Institucional
            </h5>
            <ul className="text-xs text-gray-400 space-y-2 md:space-y-2.5 font-medium">
              <li className="hover:text-white transition-colors cursor-pointer">
                Quiénes Somos
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Nuestra Historia
              </li>
            </ul>
          </div>
          <div className="space-y-3 md:space-y-4">
            <h5 className="text-sm font-bold tracking-wide text-white">
              Legal
            </h5>
            <ul className="text-xs text-gray-400 space-y-2 md:space-y-2.5 font-medium">
              <li className="hover:text-white transition-colors cursor-pointer">
                Política de Privacidad
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Términos y Condiciones
              </li>
            </ul>
          </div>
          <div className="space-y-4 flex flex-col justify-between items-center sm:items-start">
            <div>
              <h5 className="text-sm font-bold tracking-wide text-white mb-2 md:mb-4">
                Contacto
              </h5>
              <ul className="text-xs text-gray-400 space-y-2.5 md:space-y-3 font-medium">
                <li className="flex items-center justify-center sm:justify-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#E53E3E]" /> Av. El Sol
                  123, Cusco
                </li>
                <li className="flex items-center justify-center sm:justify-start gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#E53E3E]" />{" "}
                  consultas@landvision.pe
                </li>
                <li className="flex items-center justify-center sm:justify-start gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#E53E3E]" /> +51 984 123
                  456
                </li>
              </ul>
            </div>
            {/* Botón Administrador recuperado e inyectado correctamente en su sitio */}
            <div className="pt-4 sm:pt-2 w-full text-center sm:text-left"></div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] md:text-[11px] text-gray-500 font-medium text-center">
          <span>© 2026 LANDVISION. Todos los derechos reservados.</span>
          <span className="flex items-center gap-1">
            Diseñado con{" "}
            <Heart className="w-3 h-3 text-[#E53E3E] fill-[#E53E3E]" /> para la
            salud visual del Perú.
          </span>
        </div>
      </footer>
    </div>
  );
}
