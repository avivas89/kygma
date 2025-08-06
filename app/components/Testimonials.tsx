'use client';

import { useState } from 'react';

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      name: "María González",
      position: "Directora de Marketing",
      company: "Boutique Elegancia",
      content: "El sitio web que desarrolló superó todas nuestras expectativas. Nuestras ventas online aumentaron un 150% en los primeros tres meses. Su atención al detalle y profesionalismo son excepcionales.",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20businesswoman%20headshot%2C%20confident%20smile%2C%20modern%20office%20background%2C%20professional%20photography%2C%20corporate%20portrait%2C%20business%20attire%2C%20friendly%20and%20approachable%20expression&width=100&height=100&seq=avatar-1&orientation=squarish",
      rating: 5
    },
    {
      name: "Carlos Ramírez",
      position: "CEO",
      company: "Consultoría Estratégica",
      content: "Trabajar con él fue una experiencia increíble. Entendió perfectamente nuestra visión y la plasmó en un sitio web elegante y funcional. Ahora generamos 3 veces más leads cualificados.",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20businessman%20portrait%2C%20confident%20executive%2C%20modern%20office%20setting%2C%20business%20suit%2C%20professional%20headshot%20photography%2C%20leadership%20expression%2C%20corporate%20environment&width=100&height=100&seq=avatar-2&orientation=squarish",
      rating: 5
    },
    {
      name: "Ana Martínez",
      position: "Propietaria",
      company: "Restaurante Sabores",
      content: "Mi restaurante nunca había tenido tanta visibilidad online. El diseño del sitio web es hermoso y las reservas online han simplificado enormemente nuestras operaciones diarias.",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20chef%20woman%20portrait%2C%20restaurant%20owner%2C%20culinary%20professional%2C%20confident%20smile%2C%20kitchen%20background%2C%20professional%20food%20industry%20photography%2C%20approachable%20personality&width=100&height=100&seq=avatar-3&orientation=squarish",
      rating: 5
    },
    {
      name: "Roberto Silva",
      position: "Fundador",
      company: "FitLife Academy",
      content: "La plataforma de fitness que desarrolló es exactamente lo que necesitábamos. Nuestros usuarios están encantados con la interfaz y hemos duplicado nuestra base de suscriptores activos.",
      avatar: "https://readdy.ai/api/search-image?query=Fitness%20entrepreneur%20portrait%2C%20athletic%20professional%2C%20gym%20owner%2C%20confident%20expression%2C%20modern%20fitness%20facility%20background%2C%20health%20and%20wellness%20industry%20professional&width=100&height=100&seq=avatar-4&orientation=squarish",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Lo que dicen mis <span className="text-cyan-400">clientes</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            La satisfacción de mis clientes es mi mayor orgullo. Aquí algunas opiniones reales de empresarios que confiaron en mi trabajo
          </p>
        </div>
        
        <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12">
          <div className="absolute top-8 left-8">
            <div className="w-12 h-12 flex items-center justify-center">
              <i className="ri-double-quotes-l text-4xl text-cyan-400"></i>
            </div>
          </div>
          
          <div className="text-center">
            <div className="mb-8">
              <img 
                src={testimonials[currentTestimonial].avatar}
                alt={testimonials[currentTestimonial].name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <div key={i} className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-star-fill text-yellow-400 text-lg"></i>
                  </div>
                ))}
              </div>
            </div>
            
            <blockquote className="text-lg md:text-xl leading-relaxed mb-8 text-gray-100">
              "{testimonials[currentTestimonial].content}"
            </blockquote>
            
            <div>
              <h4 className="text-xl font-bold text-white mb-1">
                {testimonials[currentTestimonial].name}
              </h4>
              <p className="text-cyan-400 font-medium">
                {testimonials[currentTestimonial].position}
              </p>
              <p className="text-gray-300">
                {testimonials[currentTestimonial].company}
              </p>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-8">
            <button 
              onClick={prevTestimonial}
              className="w-12 h-12 bg-cyan-500 hover:bg-cyan-600 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="ri-arrow-left-line text-xl text-white"></i>
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                    index === currentTestimonial ? 'bg-cyan-400' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            
            <button 
              onClick={nextTestimonial}
              className="w-12 h-12 bg-cyan-500 hover:bg-cyan-600 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="ri-arrow-right-line text-xl text-white"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}