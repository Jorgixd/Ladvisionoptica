import React from "react";
import { ShoppingCart } from "lucide-react";

export default function Hombres() {
  const productosHombres = [
    { nombre: "Classic Executive", precio: "S/ 249", img: "/img/hombres1.jpg" },
    { nombre: "Urban Navigator", precio: "S/ 275", img: "/img/hombres2.jpg" },
    {
      nombre: "Modern Frame Black",
      precio: "S/ 230",
      img: "/img/hombres3.jpg",
    },
    { nombre: "Titanium Tech", precio: "S/ 310", img: "/img/hombres4.jpg" },
    {
      nombre: "Vintage Professional",
      precio: "S/ 255",
      img: "/img/hombres5.jpg",
    },
    { nombre: "Casual Daily", precio: "S/ 215", img: "/img/hombres6.jpg" },
  ];

  const comprarPorWsp = (prod) => {
    const mensaje = `Hola Landvision 👓! Me interesa el modelo *${prod.nombre}* de S/ ${prod.precio}. ¿Podrían darme más detalles?`;
    window.open(
      `https://wa.me/51978510800?text=${encodeURIComponent(mensaje)}`,
      "_blank",
    );
  };

  return (
    <div className="bg-[#FCFAF7] min-h-screen py-6 md:py-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Cabecera Responsiva */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center mb-10 md:mb-20 bg-white p-6 md:p-12 rounded-[30px] md:rounded-[40px] shadow-sm border border-slate-100">
          <div className="space-y-4 md:space-y-6 text-center md:text-left">
            <span className="text-[#0F172A] font-bold tracking-widest text-[10px] md:text-sm uppercase">
              Colección Hombres
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-[#0F172A] leading-tight">
              Elegancia que <br />
              <span className="text-[#0F172A]">define tu estilo.</span>
            </h1>
            <p className="text-xs md:text-base text-[#475569] leading-relaxed">
              Diseños sofisticados y materiales de alta calidad, creados para
              destacar en Cusco.
            </p>
          </div>
          <div className="relative">
            <img
              src="img/adulto.png"
              alt="Hombre con estilo"
              className="rounded-[30px] shadow-lg h-[250px] md:h-[400px] w-full object-cover"
            />
          </div>
        </section>

        {/* Título Catálogo */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-[#0F172A]">
            Catálogo Hombres
          </h2>
          <p className="text-[#475569] text-xs md:text-sm">
            Mostrando {productosHombres.length} modelos seleccionados
          </p>
        </div>

        {/* Grid Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {productosHombres.map((prod, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-[24px] shadow-sm border border-slate-100 hover:shadow-md transition-all"
            >
              <img
                src={
                  prod.img ||
                  "https://via.placeholder.com/400x300?text=Sin+Imagen"
                }
                alt={prod.nombre}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/400x300?text=Sin+Imagen";
                }}
                className="w-full h-48 md:h-64 object-cover rounded-[18px] mb-4"
              />
              <div className="px-1">
                <h3 className="font-black text-sm md:text-lg text-[#0F172A]">
                  {prod.nombre}
                </h3>
                <p className="text-[#0F172A] font-bold text-sm md:text-lg mb-4">
                  {prod.precio}
                </p>
                <button
                  onClick={() => comprarPorWsp(prod)}
                  className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-2.5 rounded-full font-bold text-xs md:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-3 h-3 md:w-4 md:h-4" /> Consultar
                  disponibilidad
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
