import React from "react";
import { ShoppingCart } from "lucide-react";

export default function Hombres() {
  const productosHombres = [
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
    const mensaje = `Hola Landvision 👓! Me interesa el modelo *${prod.nombre}* de ${prod.precio}. ¿Podrían darme más detalles?`;
    window.open(
      `https://wa.me/51978510800?text=${encodeURIComponent(mensaje)}`,
      "_blank",
    );
  };

  return (
    <div className="bg-[#FCFAF7] min-h-screen py-6 md:py-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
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
              src="/img/adulto.png"
              alt="Hombre con estilo"
              className="rounded-[30px] shadow-lg h-[250px] md:h-[400px] w-full object-cover"
            />
          </div>
        </section>

        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-[#0F172A]">
            Catálogo Hombres
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {productosHombres.map((prod, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-[24px] shadow-sm border border-slate-100 hover:shadow-md transition-all"
            >
              <img
                src={prod.img}
                alt={prod.nombre}
                className="w-full h-64 object-cover rounded-[18px] mb-4"
              />
              <h3 className="font-black text-lg text-[#0F172A]">
                {prod.nombre}
              </h3>
              <p className="text-[#0F172A] font-bold text-lg mb-4">
                {prod.precio}
              </p>
              <button
                onClick={() => comprarPorWsp(prod)}
                className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-3 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" /> Consultar disponibilidad
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
