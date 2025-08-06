
'use client';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-slate-900 overflow-hidden pt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenido izquierdo */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Desarrollo web 
                <span className="text-cyan-400"> profesional</span>
                <br />
                para tu negocio
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed max-w-xl">
                Creamos sitios web modernos, rápidos y optimizados que convierten visitantes en clientes. 
                Experiencia digital excepcional garantizada.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('contacto')}
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
              >
                Comenzar Proyecto
              </button>
              
              <button 
                onClick={() => scrollToSection('portafolio')}
                className="border-2 border-gray-600 text-gray-300 hover:border-cyan-400 hover:text-cyan-400 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer"
              >
                Ver Proyectos
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">50+</div>
                <div className="text-sm text-gray-400">Proyectos Completados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">100%</div>
                <div className="text-sm text-gray-400">Clientes Satisfechos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">24/7</div>
                <div className="text-sm text-gray-400">Soporte Técnico</div>
              </div>
            </div>
          </div>
          
          {/* Contenido derecho - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src="https://readdy.ai/api/search-image?query=Creative%20digital%20agency%20workspace%20with%20multiple%20monitors%20displaying%20modern%20websites%2C%20elegant%20web%20design%20interfaces%2C%20professional%20UI%2FUX%20mockups%2C%20clean%20minimalist%20office%20environment%2C%20creative%20professionals%20at%20standing%20desks%2C%20modern%20technology%20setup%20with%20tablets%20and%20laptops%2C%20bright%20natural%20lighting%2C%20contemporary%20architectural%20interior%2C%20sleek%20design%20aesthetic%20with%20blue%20and%20cyan%20accents&width=600&height=500&seq=hero-creative-agency&orientation=landscape"
                alt="Desarrollo Web Profesional"
                className="w-full h-auto rounded-2xl shadow-2xl object-cover"
              />
            </div>
            
            {/* Elementos decorativos */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-cyan-500/20 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
