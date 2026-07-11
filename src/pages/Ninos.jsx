import React from "react";
import { ShoppingCart } from "lucide-react";

export default function Ninos() {
  // 📸 AQUÍ PON EL NOMBRE DE TUS 6 IMÁGENES
  const productosNinos = [
    {
      nombre: "Modelo Sport Flex",
      precio: "S/ 195",
      img: "/img.hombres/h1.jpeg",
    },
    {
      nombre: "Modelo Color Pop",
      precio: "S/ 175",
      img: "/img.hombres/h2.jpeg",
    },
    {
      nombre: "Modelo Ultra Light",
      precio: "S/ 210",
      img: "/img.hombres/h3.jpeg",
    },
    {
      nombre: "Modelo Adventure",
      precio: "S/ 225",
      img: "/img.hombres/h4.jpeg",
    },
    {
      nombre: "Modelo City Style",
      precio: "S/ 199",
      img: "/img.hombres/h5.jpeg",
    },
  ];

  const comprarPorWsp = (prod) => {
    const mensaje = `Hola Landvision 👓! Me interesa el modelo *${prod.nombre}* de ${prod.precio}. ¿Podrían darme más información?`;
    window.open(
      `https://wa.me/51978510800?text=${encodeURIComponent(mensaje)}`,
      "_blank",
    );
  };

  return (
    <div className="bg-[#FCFAF7] min-h-screen py-6 md:py-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Cabecera Responsiva */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center mb-10 md:mb-20 bg-white p-6 md:p-12 rounded-[30px] md:rounded-[40px] shadow-sm border border-orange-50">
          <div className="space-y-4 md:space-y-6 text-center md:text-left">
            <span className="text-[#E53E3E] font-bold tracking-widest text-[10px] md:text-sm uppercase">
              Colección Niños
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-[#0F172A] leading-tight">
              Visión alegre, <br />
              <span className="text-[#E53E3E]">protección garantizada.</span>
            </h1>
            <p className="text-xs md:text-base text-[#475569] leading-relaxed">
              Monturas diseñadas para resistir todas sus aventuras.
              Flexibilidad, confort y colores vibrantes para los más pequeños.
            </p>
          </div>
          <div className="relative">
            <img
              src="/img/jk.jpeg"
              alt="Colección Niños"
              className="rounded-[30px] shadow-lg h-[250px] md:h-[400px] w-full object-cover"
            />
          </div>
        </section>

        {/* Catálogo */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-[#0F172A]">
            Catálogo Niños
          </h2>
          <p className="text-[#475569] text-xs md:text-sm">
            Mostrando {productosNinos.length} modelos disponibles
          </p>
        </div>

        {/* Grid Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {productosNinos.map((prod, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-[24px] shadow-sm border border-orange-50 hover:shadow-xl transition-all"
            >
              <img
                src={prod.img}
                alt={prod.nombre}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/400x300?text=Imagen+Pendiente";
                }}
                className="w-full h-64 object-cover rounded-[18px] mb-4"
              />
              <div className="px-2">
                <h3 className="font-black text-lg text-[#0F172A]">
                  {prod.nombre}
                </h3>
                <p className="text-[#E53E3E] font-bold text-lg mb-4">
                  {prod.precio}
                </p>
                <button
                  onClick={() => comprarPorWsp(prod)}
                  className="w-full bg-[#E53E3E] hover:bg-[#C53030] text-white py-3 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" /> Consultar disponibilidad
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
