import React from "react";
import { ShoppingCart } from "lucide-react";

export default function Ninos() {
  const productosNinos = [
    { nombre: "Lentes rojos", precio: "S/ 189", img: "/img/lentes1.jpg" },
    { nombre: "Lentes azul", precio: "S/ 195", img: "/img/lentes1.jpg" },
    {
      nombre: "Lentes rosados",
      precio: "S/ 175",
      img: "https://images.unsplash.com/photo-1591076482806-5a415a782b13?q=80&w=600&auto=format&fit=crop",
    },
    {
      nombre: "Lentes verdes",
      precio: "S/ 210",
      img: "https://images.unsplash.com/photo-1508243528659-3a17e0a8166c?q=80&w=600&auto=format&fit=crop",
    },
    {
      nombre: "Lentes sport",
      precio: "S/ 225",
      img: "https://images.unsplash.com/photo-1570574051046-3050106f0113?q=80&w=600&auto=format&fit=crop",
    },
    { nombre: "Lentes classic", precio: "S/ 199", img: "" },
  ];

  const comprarPorWsp = (prod) => {
    const mensaje = `Hola Landvision 👓! Me interesa el modelo *${prod.nombre}* de S/ ${prod.precio}. ¿Cómo puedo realizar el pedido?`;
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
              Flexibilidad, confort y colores vibrantes.
            </p>
          </div>
          <div className="relative">
            <img
              src="img/jk.jpeg"
              alt="Niña feliz"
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
            Mostrando {productosNinos.length} modelos
          </p>
        </div>

        {/* Grid Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {productosNinos.map((prod, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-[24px] shadow-sm border border-orange-50 hover:shadow-lg transition-all"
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
                <p className="text-[#E53E3E] font-bold text-sm md:text-lg mb-4">
                  {prod.precio}
                </p>
                <button
                  onClick={() => comprarPorWsp(prod)}
                  className="w-full bg-[#E53E3E] hover:bg-[#C53030] text-white py-2.5 rounded-full font-bold text-xs md:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-3 h-3 md:w-4 md:h-4" /> Consultar
                  precio
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
