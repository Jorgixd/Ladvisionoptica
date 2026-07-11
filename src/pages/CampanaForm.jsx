import React, { useState } from "react";
import { Send } from "lucide-react";

export default function CampanaForm() {
  const [formData, setFormData] = useState({
    institucion: "",
    contacto: "",
    telefono: "",
    tipo: "Municipalidad",
  });

  const enviarWhatsApp = (e) => {
    e.preventDefault();
    const mensaje = `¡Hola Landvision! 👓\n\nQuiero solicitar una campaña de salud visual:\n\n🏢 Institución: ${formData.institucion}\n👤 Contacto: ${formData.contacto}\n📞 Teléfono: ${formData.telefono}\n📌 Tipo: ${formData.tipo}`;
    window.open(
      `https://wa.me/51978510800?text=${encodeURIComponent(mensaje)}`,
      "_blank",
    );
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] py-20 px-6">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-[32px] shadow-xl border border-orange-50">
        <h2 className="text-3xl font-black mb-6">Solicitar Campaña</h2>
        <form onSubmit={enviarWhatsApp} className="space-y-4">
          <input
            type="text"
            placeholder="Nombre de la Institución"
            required
            className="w-full p-4 rounded-xl border bg-[#FCFAF7]"
            onChange={(e) =>
              setFormData({ ...formData, institucion: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Persona de contacto"
            required
            className="w-full p-4 rounded-xl border bg-[#FCFAF7]"
            onChange={(e) =>
              setFormData({ ...formData, contacto: e.target.value })
            }
          />
          <input
            type="tel"
            placeholder="Número de contacto"
            required
            className="w-full p-4 rounded-xl border bg-[#FCFAF7]"
            onChange={(e) =>
              setFormData({ ...formData, telefono: e.target.value })
            }
          />
          <select
            className="w-full p-4 rounded-xl border bg-[#FCFAF7]"
            onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
          >
            <option>Municipalidad</option>
            <option>Empresa Privada</option>
            <option>Colegio</option>
          </select>
          <button
            type="submit"
            className="w-full bg-[#E53E3E] text-white py-4 rounded-xl font-bold flex justify-center gap-2"
          >
            <Send className="w-5 h-5" /> Enviar solicitud
          </button>
        </form>
      </div>
    </div>
  );
}
