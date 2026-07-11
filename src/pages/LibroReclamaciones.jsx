import React, { useState } from "react";
import { Send } from "lucide-react";

export default function LibroReclamaciones() {
  const [data, setData] = useState({});

  const enviarReclamacion = (e) => {
    e.preventDefault();
    const mensaje = `📋 *LIBRO DE RECLAMACIONES - LANDVISION* \n\n` +
      `👤 *Consumidor:* ${data.nombre} \n🆔 *DNI/RUC:* ${data.dni} \n📧 *Email:* ${data.correo} \n📱 *Tel:* ${data.telefono} \n` +
      `📍 *Origen:* ${data.origen} \n📌 *Tipo:* ${data.tipo} \n` +
      `📦 *Bien/Servicio:* ${data.bien} \n💰 *Monto:* S/. ${data.monto} \n` +
      `📝 *Detalle:* ${data.detalle} \n💡 *Pedido:* ${data.pedido}`;
    
    window.open(`https://wa.me/51978510800?text=${encodeURIComponent(mensaje)}`, "_blank");
  };

  return (
    <div className="max-w-2xl mx-auto py-20 px-6">
      <h1 className="text-3xl font-black mb-6">Libro de Reclamaciones</h1>
      <p className="text-sm text-gray-600 mb-8 bg-orange-50 p-4 rounded-xl border border-orange-100">
        De conformidad con la Ley N° 29571, ponemos a tu disposición nuestro Libro de Reclamaciones. 
        El proveedor dará respuesta en un plazo no mayor a 15 días hábiles.
      </p>

      <form onSubmit={enviarReclamacion} className="space-y-6">
        {/* Sección 1 */}
        <div className="space-y-4">
          <h3 className="font-bold border-b pb-2">1. Datos del consumidor</h3>
          <input required placeholder="Nombre completo *" className="w-full p-3 rounded-xl border" onChange={(e) => setData({...data, nombre: e.target.value})} />
          <input required placeholder="DNI / RUC *" className="w-full p-3 rounded-xl border" onChange={(e) => setData({...data, dni: e.target.value})} />
          <input required type="email" placeholder="Correo electrónico *" className="w-full p-3 rounded-xl border" onChange={(e) => setData({...data, correo: e.target.value})} />
          <input placeholder="Teléfono" className="w-full p-3 rounded-xl border" onChange={(e) => setData({...data, telefono: e.target.value})} />
        </div>

        {/* Sección 2 y 3 */}
        <div className="grid md:grid-cols-2 gap-4">
          <select className="p-3 rounded-xl border" onChange={(e) => setData({...data, origen: e.target.value})}>
            <option>Tienda física – Cusco</option>
            <option>Campaña de salud visual</option>
            <option>WhatsApp / Redes</option>
          </select>
          <select className="p-3 rounded-xl border" onChange={(e) => setData({...data, tipo: e.target.value})}>
            <option>Reclamo</option>
            <option>Queja</option>
          </select>
        </div>

        {/* Sección 4, 5 y 6 */}
        <div className="space-y-4">
          <input placeholder="Descripción del bien o servicio" className="w-full p-3 rounded-xl border" onChange={(e) => setData({...data, bien: e.target.value})} />
          <input type="number" placeholder="Monto pagado (S/.)" className="w-full p-3 rounded-xl border" onChange={(e) => setData({...data, monto: e.target.value})} />
          <textarea required placeholder="Detalle de tu reclamo o queja *" className="w-full p-3 rounded-xl border h-32" onChange={(e) => setData({...data, detalle: e.target.value})} />
          <textarea placeholder="¿Qué solución esperas?" className="w-full p-3 rounded-xl border h-24" onChange={(e) => setData({...data, pedido: e.target.value})} />
        </div>

        <button className="w-full bg-[#E53E3E] text-white py-4 rounded-xl font-black flex justify-center gap-2">
          <Send className="w-5 h-5" /> Enviar reclamación
        </button>
      </form>
    </div>
  );
}