"use strict";
/* Trabajos que muestra la web. Para sumar uno: carpeta en assets/trabajos/<id>/
   con 1.jpg, 2.jpg… (hasta 1400 px) y m1.jpg, m2.jpg, m3.jpg (720 px, para la tarjeta).
   tipo: qué es, va en grande. titulo: el nombre, va debajo.
   areas: "diseno", "infraestructura" o las dos. pide: servicio que se preselecciona. rotulo (opcional): reemplaza al nombre del área.
   manual (opcional): PDF del manual de marca, en assets/manuales/. */
window.TRABAJOS = [
  { id: "munay", titulo: "Munay", tipo: "Gestor de emprendimiento", areas: ["infraestructura"], fotos: 4, pide: ["gestor"],
    resumen: "El programa de un emprendimiento de papelería: del costo de un producto al presupuesto, la venta y la entrega.",
    puntos: ["Presupuestos como imagen, listos para WhatsApp", "Insumos con stock y aviso de mínimo", "Ventas con costo y ganancia, y calendario de pedidos"] },
  { id: "producto", titulo: "Bijouterie", tipo: "Fotografía para venta por catálogo", areas: ["diseno"], rotulo: "Fotografía", fotos: 8, pide: ["foto"],
    resumen: "Anillos, aros y pulseras de bijouterie, fotografiados para vender por catálogo.",
    puntos: ["Reflejos y brillo controlados", "Versiones sobre fondo claro y oscuro"] },
  { id: "fotique", titulo: "Fotique", tipo: "Marca y sistema para estudios fotográficos", areas: ["diseno", "infraestructura"], fotos: 6, pide: ["gestor", "marca"],
    resumen: "Gestión completa de un estudio, sin conexión: equipos, personal, clientes, proyectos y contratos.",
    puntos: ["Naming e identidad de marca", "Inventario con alertas de service", "Señas, pagos y saldo de cada proyecto", "Usuarios con roles y respaldo de datos"] },
  { id: "autos", titulo: "Street Car Meet", tipo: "Cobertura de evento", areas: ["diseno"], rotulo: "Fotografía", fotos: 8, pide: ["foto"],
    resumen: "Cobertura de la tercera edición, en el Club Obras Sanitarias de Granadero Baigorria.",
    puntos: ["Autos, motores y detalles", "Edición con un mismo criterio de color"] },
  { id: "kakeibo", titulo: "Kakeibo", tipo: "Marca y app de economía del hogar", areas: ["diseno", "infraestructura"], fotos: 7, pide: ["gestor", "marca"], manual: "assets/manuales/kakeibo-manual-de-marca.pdf",
    resumen: "Ingresos, gastos, tarjetas e inversiones, en la computadora y en el celular, sin servidores externos.",
    puntos: ["Identidad visual, naming e iconicidad", "Gráficas de consumos", "Inversiones: ahorro, acciones, bonos, fondos y cripto", "Sincronización cifrada por la red Wi-Fi de la casa", "Versiones para Windows y Android"] },
  { id: "catalogoya", titulo: "CatalogoYa", tipo: "App de ventas por catálogo", areas: ["infraestructura"], fotos: 5, pide: ["gestor"],
    resumen: "Empresas, campañas, clientes, stock, pedidos y pagos de quien vende por catálogo, todo en el teléfono y sin internet.",
    puntos: ["Pedidos con pagos parciales y saldo", "Catálogos y saldos para compartir por WhatsApp", "Bloqueo con huella y copias de seguridad"] },
  { id: "photosorter", titulo: "PhotoSorter", tipo: "Marca y programa para ordenar fotos", areas: ["diseno", "infraestructura"], fotos: 5, pide: ["gestor", "marca"], manual: "assets/manuales/photosorter-manual-de-marca.pdf",
    resumen: "Separa miles de fotos en verticales, horizontales y cuadradas sin tocar los originales.",
    puntos: ["Identidad de marca y naming", "Trabaja con archivos RAW", "Vista previa y avance en vivo", "Sigue aunque encuentre un archivo dañado"] },
  { id: "jp", titulo: "JP", tipo: "Identidad de marca", areas: ["diseno"], fotos: 3, pide: ["marca"], manual: "assets/manuales/jp-manual-de-marca.pdf",
    resumen: "Dos letras y un punto. La marca de este mismo sitio, con su manual de uso.",
    puntos: ["Identidad de marca", "Manual de marca"] },
  { id: "recibapp", titulo: "Recibapp", tipo: "Analizador de recibos de sueldo", areas: ["infraestructura"], fotos: 5, pide: ["gestor"],
    resumen: "Lee el recibo en PDF, explica cada concepto y muestra cómo cambia mes a mes. Ningún dato sale del equipo.",
    puntos: ["Verifica la lectura contra el neto impreso", "Compara dos recibos", "Computadora y celular"] },
  { id: "autocontrol", titulo: "AutoControl", tipo: "App para el control del vehículo", areas: ["infraestructura"], fotos: 4, pide: ["gestor"],
    resumen: "Kilometraje, service, papeles, patentes y gastos del auto, con avisos antes de cada vencimiento.",
    puntos: ["Plan de service por kilómetros o por tiempo", "Papeles con foto o PDF adjunto", "GPS y mapa con navegación"] },
  { id: "markdown", titulo: "Convertidor a Markdown", tipo: "Programa para convertir documentos", areas: ["infraestructura"], fotos: 4, pide: ["gestor"],
    resumen: "Pasa documentos de Word, Excel, PowerPoint y PDF a un formato de texto simple, de a uno o por carpeta.",
    puntos: ["Se instala como cualquier programa", "Windows y macOS"] },
  { id: "transcriptor", titulo: "Transcriptor", tipo: "App de audio a texto", areas: ["infraestructura"], fotos: 4, pide: ["gestor"],
    resumen: "Convierte grabaciones en texto dentro del teléfono. Los audios nunca salen del dispositivo.",
    puntos: ["Marcas de tiempo por segmento", "Modo en vivo desde el micrófono"] }
];
