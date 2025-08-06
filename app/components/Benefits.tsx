
'use client';

export default function Benefits() {
  const benefits = [
    {
      icon: "ri-code-s-slash-line",
      title: "Código Limpio",
      description: "Desarrollo con las mejores prácticas y estándares de la industria para garantizar código mantenible y escalable."
    },
    {
      icon: "ri-speed-line",
      title: "Alto Rendimiento",
      description: "Optimización completa para velocidades de carga ultra rápidas y experiencia de usuario excepcional."
    },
    {
      icon: "ri-smartphone-line",
      title: "Diseño Responsivo",
      description: "Perfecta adaptación a todos los dispositivos: móviles, tablets y escritorio con diseño mobile-first."
    },
    {
      icon: "ri-search-eye-line",
      title: "SEO Optimizado",
      description: "Implementación de mejores prácticas SEO para maximizar la visibilidad en motores de búsqueda."
    },
    {
      icon: "ri-shield-check-line",
      title: "Máxima Seguridad",
      description: "Implementación de protocolos de seguridad avanzados para proteger tu sitio web y datos de usuarios."
    },
    {
      icon: "ri-customer-service-line",
      title: "Soporte Continuo",
      description: "Atención personalizada 24/7 con mantenimiento proactivo y actualizaciones regulares incluidas."
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-semibold mb-4">
            VENTAJAS
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            ¿Por qué elegir KYGMA?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ofrecemos soluciones web de calidad superior con un enfoque centrado en resultados
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:bg-slate-800 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 bg-cyan-500/20 group-hover:bg-cyan-500 rounded-lg flex items-center justify-center mb-6 transition-all duration-300">
                <i className={`${benefit.icon} text-2xl text-cyan-400 group-hover:text-white transition-colors duration-300`}></i>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4">
                {benefit.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Estadísticas adicionales */}
        <div className="mt-20 bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-700">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">50+</div>
              <div className="text-gray-300 font-medium">Proyectos Exitosos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">99%</div>
              <div className="text-gray-300 font-medium">Uptime Garantizado</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">3s</div>
              <div className="text-gray-300 font-medium">Tiempo de Carga</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
              <div className="text-gray-300 font-medium">Soporte Técnico</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
