
'use client';

export default function Services() {
  const services = [
    {
      icon: "ri-code-s-slash-line",
      title: "Desarrollo Web",
      description: "Sitios web modernos y responsivos desarrollados con las últimas tecnologías para garantizar rendimiento y funcionalidad óptimos."
    },
    {
      icon: "ri-shopping-bag-line",
      title: "E-commerce",
      description: "Tiendas online completas con sistemas de pago seguros, gestión de inventario y paneles administrativos intuitivos."
    },
    {
      icon: "ri-smartphone-line",
      title: "Aplicaciones Web",
      description: "Desarrollo de aplicaciones web personalizadas que se adaptan perfectamente a las necesidades específicas de tu negocio."
    },
    {
      icon: "ri-search-eye-line",
      title: "SEO & Optimización",
      description: "Optimización completa para motores de búsqueda y mejora del rendimiento para máxima visibilidad online."
    },
    {
      icon: "ri-tools-line",
      title: "Mantenimiento",
      description: "Soporte técnico continuo, actualizaciones de seguridad y mejoras constantes para mantener tu sitio funcionando perfectamente."
    },
    {
      icon: "ri-palette-line",
      title: "Diseño UI/UX",
      description: "Diseño de interfaces modernas y experiencias de usuario intuitivas que maximizan la conversión y satisfacción del cliente."
    }
  ];

  return (
    <section className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-semibold mb-4">
            SERVICIOS
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Soluciones digitales completas
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ofrecemos servicios integrales de desarrollo web para impulsar tu presencia digital
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-slate-700/50 p-8 rounded-xl hover:bg-slate-700 hover:shadow-xl transition-all duration-300 border border-slate-600 group hover:-translate-y-1">
              <div className="w-14 h-14 bg-cyan-500/20 group-hover:bg-cyan-500 rounded-lg flex items-center justify-center mb-6 transition-all duration-300">
                <i className={`${service.icon} text-2xl text-cyan-400 group-hover:text-white transition-colors duration-300`}></i>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
