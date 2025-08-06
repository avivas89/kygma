
'use client';

export default function CallToAction() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-800 opacity-20"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
          ¿Listo para llevar tu negocio al siguiente nivel?
        </h2>
        
        <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Trabajemos juntos para crear la solución digital perfecta para tu empresa. 
          Resultados garantizados y soporte completo.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={() => scrollToSection('contacto')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
          >
            Comenzar Proyecto
          </button>
          
          <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer">
            Solicitar Consulta
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-time-line text-2xl"></i>
            </div>
            <h4 className="font-bold text-lg">Entrega Rápida</h4>
            <p className="text-blue-100">Proyectos completados en 2-4 semanas</p>
          </div>
          
          <div className="space-y-2">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shield-check-line text-2xl"></i>
            </div>
            <h4 className="font-bold text-lg">Garantía Total</h4>
            <p className="text-blue-100">100% de satisfacción garantizada</p>
          </div>
          
          <div className="space-y-2">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-customer-service-line text-2xl"></i>
            </div>
            <h4 className="font-bold text-lg">Soporte 24/7</h4>
            <p className="text-blue-100">Atención personalizada siempre</p>
          </div>
        </div>
      </div>
    </section>
  );
}
