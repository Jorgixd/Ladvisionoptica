import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Ninos from "./pages/Ninos";
import Hombres from "./pages/Hombres";
import Mujeres from "./pages/Mujeres";
import Privacidad from "./pages/Privacidad";
import CampanaForm from "./pages/CampanaForm";
import Terminos from "./pages/Terminos";
import LibroReclamaciones from "./pages/LibroReclamaciones";

import {
  Calendar,
  Eye,
  Glasses,
  Sun,
  ShieldCheck,
  Users,
  Briefcase,
  MapPin,
  Mail,
  Phone,
  Heart,
} from "lucide-react";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Componente Navbar separado para mejor manejo
function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Inicio", section: "inicio" },
    { name: "Quiénes Somos", section: "quienes-somos" },
    { name: "Campañas", section: "campanas" },
    { name: "Colecciones", section: "estilos" },
    { name: "Servicios", section: "servicios" },
    { name: "Contacto", section: "contacto" },
  ];

  const handleNavClick = (section) => {
    setMenuOpen(false);

    // Si estamos en la página principal, solo hacemos scroll
    if (location.pathname === "/") {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      // Si estamos en otra página, navegamos a "/" y luego hacemos scroll
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-orange-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
        <div
          className="flex items-center shrink-0 cursor-pointer"
          onClick={() => handleNavClick("inicio")}
        >
          <img
            src="/img/SSSSSS.jpeg"
            alt="Logo"
            className="h-[44px] md:h-[60px] w-auto"
          />
        </div>
        <div className="hidden lg:flex items-center ml-12 gap-8 text-sm font-bold text-[#475569]">
          {menuItems.map((item) => (
            <button
              key={item.section}
              onClick={() => handleNavClick(item.section)}
              className="hover:text-[#E53E3E] transition-colors"
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="lg:hidden ml-auto flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t p-6 space-y-3">
          {menuItems.map((item) => (
            <button
              key={item.section}
              onClick={() => handleNavClick(item.section)}
              className="block w-full text-left font-bold text-[#475569] hover:text-[#E53E3E] transition-colors"
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// Componente Footer separado
// Componente Footer
function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-8 border-t border-gray-800 px-6 mt-20 rounded-t-[40px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Columna 1: Info */}
        <div className="space-y-4">
          <img src="/img/SSSSSS.jpeg" alt="Logo" className="h-10 w-auto" />
          <p className="text-xs text-gray-400 leading-relaxed">
            Especialistas en salud visual integral en Cusco. Tecnología de
            precisión y enfoque humano.
          </p>

          {/* Redes Sociales */}
          <div className="flex gap-4">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/LandVisionPeru?_rdc=1&_rdr#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-[#E53E3E] transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/opticalandvision/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#E53E3E] transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@opticalandvision1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="hover:text-[#E53E3E] transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005.8 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.84-.1z" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/51978510800"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-[#E53E3E] transition-colors"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Columna 2: Institucional */}
        <div className="space-y-4">
          <h5 className="font-bold">Institucional</h5>
          <ul className="text-xs text-gray-400 space-y-3 font-medium">
            <li>
              <Link to="/#quienes-somos" className="hover:text-white">
                Quiénes Somos
              </Link>
            </li>
            <li>
              <Link to="/#servicios" className="hover:text-white">
                Nuestros Servicios
              </Link>
            </li>
          </ul>
        </div>

        {/* Columna 3: Legal */}
        <div className="space-y-4">
          <h5 className="font-bold">Legal</h5>
          <ul className="text-xs text-gray-400 space-y-3 font-medium">
            <li>
              <Link to="/privacidad" className="hover:text-white">
                Política de Privacidad
              </Link>
            </li>
            <li>
              <Link to="/terminos" className="hover:text-white">
                Términos y Condiciones
              </Link>
            </li>
            <li>
              <Link
                to="/libro-reclamaciones"
                className="hover:text-[#E53E3E] font-bold"
              >
                Libro de Reclamaciones
              </Link>
            </li>
          </ul>
        </div>

        {/* Columna 4: Contacto */}
        <div className="space-y-4 text-xs text-gray-400">
          <h5 className="font-bold text-white">Contacto</h5>
          <p className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#E53E3E]" /> Av. Collasuyo A-13,
            Cusco
          </p>
          <a
            href="mailto:consultas@landvision.pe"
            className="flex items-center gap-2 hover:text-white"
          >
            <Mail className="w-4 h-4 text-[#E53E3E]" /> consultas@landvision.pe
          </a>
          <a
            href="https://wa.me/51978510800"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white"
          >
            <Phone className="w-4 h-4 text-[#E53E3E]" /> +51 978 510 800
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 text-center text-[10px] text-gray-500">
        © 2026 LANDVISION. Diseñado para la salud visual del Perú.
      </div>
    </footer>
  );
}

// Página principal
function HomePage() {
  const [currentIndexQuienes, setCurrentIndexQuienes] = useState(0);
  const fotosQuienesSomos = [
    "/img/doctora-01.jpg",
    "/img/doctora-04 (1).jpg",
    "/img/doctora-02.jpg",
  ];

  const [currentIndexCampanas, setCurrentIndexCampanas] = useState(0);
  const fotosCampanas = [
    "/img/campana-municipalidad-01.jpg",
    "/img/campana-municipalidad-02.jpg",
    "/img/campana-municipalidad-04.jpg",
  ];

  const [nombreCita, setNombreCita] = useState("");
  const [fechaCita, setFechaCita] = useState("");

  useEffect(() => {
    const t = setInterval(() => {
      setCurrentIndexCampanas((prev) =>
        prev === fotosCampanas.length - 1 ? 0 : prev + 1,
      );
    }, 4000);
    return () => clearInterval(t);
  }, [fotosCampanas.length]);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrentIndexQuienes((prev) =>
        prev === fotosQuienesSomos.length - 1 ? 0 : prev + 1,
      );
    }, 4000);
    return () => clearInterval(t);
  }, [fotosQuienesSomos.length]);

  const enviarCitaWhatsApp = (e) => {
    e.preventDefault();
    const numeroWsp = "51978510800";
    const mensaje = `Hola Landvision 👓! Quiero agendar una cita.\n\n👤 *Nombre:* ${nombreCita}\n📅 *Fecha y Hora:* ${fechaCita}\n\nPor favor, confírmenme la disponibilidad.`;
    window.open(
      `https://wa.me/${numeroWsp}?text=${encodeURIComponent(mensaje)}`,
      "_blank",
    );
  };

  return (
    <>
      {/* 🚀 HERO SECTION */}
      <header
        id="inicio"
        className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden"
      >
        <img
          src="/img/carrusel.jpeg"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Hero Background"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center px-4 text-white">
          <h1 className="text-4xl md:text-7xl font-black mb-6">
            Tu visión merece lo mejor
          </h1>
          <p className="text-lg md:text-xl font-medium mb-8 text-gray-200">
            Tecnología, experiencia y atención personalizada en Cusco.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#agendar"
              className="bg-[#E53E3E] px-8 py-4 rounded-full font-bold hover:bg-[#C53030] transition-colors"
            >
              Contáctanos
            </a>
            <a
              href="#estilos"
              className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-full font-bold border hover:bg-white/20 transition-colors"
            >
              Ver catálogo →
            </a>
          </div>
        </div>
      </header>

      {/* 🌍 QUIÉNES SOMOS PROFESIONAL */}
      <section id="quienes-somos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-black text-[#0F172A] leading-tight">
              Ladvision – Más de 6 años <br />
              <span className="text-[#E53E3E]">cuidando tu visión</span>
            </h2>
            <div className="space-y-4 text-[#475569] leading-relaxed">
              <p>
                Somos una óptica cusqueña con más de 6 años de experiencia,
                comprometidos con la salud visual de cada persona. Combinamos
                tecnología de punta con una atención cercana y humana para
                ofrecerte los mejores productos ópticos.
              </p>
              <p className="font-semibold text-[#0F172A]">
                "Nuestra prioridad es la objetividad : resultados confiables
                explicados de forma clara, sin rodeos."
              </p>
              <p>
                Landvision nació en las rutas de Cusco, recorriendo nuestras
                provincias para llevar salud visual donde más se necesitaba.
                Hoy, ese mismo compromiso nos guía en nuestra sede central.
              </p>
            </div>
          </div>

          <div className="relative w-full h-[400px] rounded-[32px] overflow-hidden shadow-2xl border border-orange-100 group">
            <img
              src={fotosQuienesSomos[currentIndexQuienes]}
              className="w-full h-full object-cover transition-opacity duration-700"
              alt="Equipo profesional Landvision"
            />
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
              {fotosQuienesSomos.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${currentIndexQuienes === idx ? "w-8 bg-[#E53E3E]" : "w-2 bg-white/60"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 🏥 SECCIÓN: CAMPAÑAS Y SALUD VISUAL */}
      <section
        id="campanas"
        className="py-12 md:py-20 bg-[#0F172A] text-white my-6 md:my-10 rounded-[32px] md:rounded-[40px] overflow-hidden max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
      >
        <div className="space-y-6 order-2 md:order-1 text-center md:text-left">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-5xl font-black leading-tight">
              Salud visual <br />
              <span className="text-[#E53E3E]">para todos</span>
            </h2>
            <p className="text-gray-400 italic">
              Exámenes clínicos con precisión y objetividad.
            </p>
          </div>

          <p className="text-sm md:text-base text-gray-300 leading-relaxed">
            Llevamos atención óptica gratuita a municipalidades y empresas
            privadas del Cusco. Porque ver bien no debe ser un privilegio — es
            un derecho. Utilizamos equipos de última generación para ofrecerte
            resultados confiables, explicados de forma clara y sin rodeos.
          </p>

          <div className="grid grid-cols-2 gap-4 text-sm font-bold">
            <div className="flex items-center gap-2">
              <span className="text-[#E53E3E]"></span> Municipalidades
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#E53E3E]"></span> Empresas privadas
            </div>
          </div>

          <Link
            to="/solicitar-campana"
            className="bg-[#E53E3E] hover:bg-[#C53030] text-white px-8 py-4 rounded-full font-bold transition-all w-full md:w-auto inline-block text-center"
          >
            Solicitar campaña para mi institución
          </Link>
        </div>

        <div className="w-full order-1 md:order-2">
          <div className="relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
            <img
              src={fotosCampanas[currentIndexCampanas]}
              className="w-full h-full object-cover transition-opacity duration-700"
              alt="Campaña de Salud Visual Landvision"
            />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {fotosCampanas.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${currentIndexCampanas === idx ? "w-6 bg-[#E53E3E]" : "w-1.5 bg-white/50"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 🔬 SERVICIOS */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-[#0F172A] mb-4">
              Lo que hacemos
            </h2>
            <p className="text-[#475569]">
              Nuestra metodología clínica combina tecnología de última
              generación con el rigor ético que tu salud visual exige.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Medición y Diagnóstico Visual",
                icon: <Eye className="w-8 h-8" />,
                desc: "Medición computarizada de la vista y despistaje de enfermedades oculares con tecnología avanzada.",
              },
              {
                title: "Lentes Graduados",
                icon: <Glasses className="w-8 h-8" />,
                desc: "Lentes con medida, bifocales y multifocales adaptados a tu prescripción para una visión nítida y cómoda.",
              },
              {
                title: "Lentes de Contacto",
                icon: <Briefcase className="w-8 h-8" />,
                desc: "Amplio catálogo de lentes de contacto diarios, mensuales y de colores para todo tipo de vida.",
              },
              {
                title: "Lentes de Sol",
                icon: <Sun className="w-8 h-8" />,
                desc: "Monturas de sol con protección UV real y diseños exclusivos para el clima y el estilo de Cusco.",
              },
              {
                title: "Protección Luz Azul",
                icon: <ShieldCheck className="w-8 h-8" />,
                desc: "Tecnología Blue Protect y Blue Defense para pantallas digitales. Cuida tus ojos en el trabajo y el estudio.",
              },
              {
                title: "Campañas y Asesoría",
                icon: <Users className="w-8 h-8" />,
                desc: "Atención personalizada en tienda y campañas de salud visual para empresas, municipalidades y colegios.",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="p-8 bg-[#FCFAF7] rounded-[32px] border border-orange-50 hover:border-orange-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-[#E53E3E] mb-6">{s.icon}</div>
                <h3 className="font-black text-xl mb-3 text-[#0F172A]">
                  {s.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
            Convenios Institucionales · Confían en Nosotros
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

      {/* 📍 SECCIÓN: UBICACIÓN Y CONTACTO */}
      <section id="contacto" className="py-20 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black mb-12 text-center">Encuéntranos</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="w-full h-[400px] rounded-[32px] overflow-hidden shadow-2xl border border-orange-50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d981.2719714224758!2d-71.950458846946!3d-13.521830550361269!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916e7f2c7ab29b41%3A0x3b0a6b2aa154966a!2sOptica%20LANDVISION!5e1!3m2!1ses-419!2spe!4v1783792382147!5m2!1ses-419!2spe"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Ubicación Landvision"
            ></iframe>
          </div>

          <div className="space-y-8">
            <div className="space-y-2">
              <h3 className="text-2xl font-black">Ubicación y contacto</h3>
              <p className="text-[#475569]">
                Visítanos en Cusco o escríbenos ahora por WhatsApp para agendar
                tu consulta.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#E53E3E] shrink-0" />
                <div>
                  <h4 className="font-bold text-[#0F172A]">Dirección</h4>
                  <p className="text-[#475569]">
                    Av. Collasuyo A-13, Cusco <br />
                    Frente a Promart del Real Plaza
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-[#E53E3E] shrink-0" />
                <div>
                  <h4 className="font-bold text-[#0F172A]">Teléfonos</h4>
                  <p className="text-[#475569]">978 510 800 / (084) 611651</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-[#E53E3E] shrink-0" />
                <div>
                  <h4 className="font-bold text-[#0F172A]">WhatsApp</h4>
                  <p className="text-[#475569]">978 510 800</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 📝 FORMULARIO DE CITAS */}
      <section
        id="agendar"
        className="py-16 md:py-24 max-w-2xl mx-auto px-6 text-center"
      >
        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-orange-50">
          <div className="mb-8">
            <h3 className="text-3xl font-black text-[#0F172A] mb-3">
              Reserva tu cita en tienda
            </h3>
            <p className="text-sm md:text-base text-[#475569]">
              Mídete la vista con nuestros especialistas certificados en Cusco.
            </p>
          </div>

          <form
            onSubmit={enviarCitaWhatsApp}
            className="grid grid-cols-1 gap-5 text-left text-sm font-bold text-[#0F172A]"
          >
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider text-gray-500">
                Nombre completo
              </label>
              <input
                type="text"
                required
                value={nombreCita}
                onChange={(e) => setNombreCita(e.target.value)}
                placeholder="Ej. Jhonatan Perez"
                className="w-full p-4 rounded-2xl bg-[#FCFAF7] border border-orange-100 focus:outline-none focus:border-[#E53E3E] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider text-gray-500">
                Fecha y hora preferida
              </label>
              <input
                type="datetime-local"
                required
                value={fechaCita}
                onChange={(e) => setFechaCita(e.target.value)}
                className="w-full p-4 rounded-2xl bg-[#FCFAF7] border border-orange-100 focus:outline-none focus:border-[#E53E3E] transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0F172A] text-white font-black py-4 rounded-2xl mt-4 hover:bg-[#25D366] transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Calendar className="w-5 h-5" /> Confirmar Cita por WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

// Componente App principal
export default function App() {
  return (
    <div className="bg-[#FCFAF7] text-[#0F172A] min-h-screen font-sans antialiased overflow-x-hidden">
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/coleccion-ninos" element={<Ninos />} />
        <Route path="/coleccion-hombres" element={<Hombres />} />
        <Route path="/coleccion-mujeres" element={<Mujeres />} />
        <Route path="/solicitar-campana" element={<CampanaForm />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/terminos" element={<Terminos />} />
        <Route path="/libro-reclamaciones" element={<LibroReclamaciones />} />
      </Routes>
      <Footer />
    </div>
  );
}
