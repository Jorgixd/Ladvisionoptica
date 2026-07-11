import React from "react";

export default function Privacidad() {
  return (
    <div className="max-w-4xl mx-auto py-20 px-6 text-[#475569]">
      <h1 className="text-4xl font-black text-[#0F172A] mb-8">
        Política de Privacidad
      </h1>

      <div className="space-y-6 leading-relaxed">
        <p>
          En <strong>Landvision</strong>, valoramos la confianza que depositas
          en nosotros al confiarnos tu salud visual. Esta Política de Privacidad
          explica cómo recopilamos, utilizamos y protegemos tu información
          personal.
        </p>

        <h2 className="text-2xl font-bold text-[#0F172A]">
          1. Información que recopilamos
        </h2>
        <p>
          Recopilamos información que nos proporcionas directamente a través de
          nuestro formulario de citas o solicitud de campañas, incluyendo:
          nombre, número de teléfono y datos de contacto de tu institución.
        </p>

        <h2 className="text-2xl font-bold text-[#0F172A]">
          2. Uso de la información
        </h2>
        <p>Utilizamos tus datos exclusivamente para:</p>
        <ul className="list-disc ml-6 space-y-2">
          <li>Gestionar la reserva de tus citas en tienda.</li>
          <li>Coordinar las campañas de salud visual que solicites.</li>
          <li>
            Responder a tus consultas enviadas vía WhatsApp o correo
            electrónico.
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-[#0F172A]">
          3. Protección de datos
        </h2>
        <p>
          Implementamos medidas de seguridad para proteger tu información
          personal contra acceso no autorizado. No compartimos, vendemos ni
          alquilamos tus datos personales a terceros.
        </p>

        <h2 className="text-2xl font-bold text-[#0F172A]">4. Tus derechos</h2>
        <p>
          Tienes derecho a solicitar el acceso, actualización o eliminación de
          tus datos personales en cualquier momento escribiéndonos a nuestro
          canal oficial de WhatsApp o correo electrónico.
        </p>

        <h2 className="text-2xl font-bold text-[#0F172A]">5. Contacto</h2>
        <p>
          Si tienes alguna duda sobre esta política, puedes contactarnos en Av.
          Collasuyo A-13, Cusco, o al teléfono 978 510 800.
        </p>
      </div>
    </div>
  );
}
