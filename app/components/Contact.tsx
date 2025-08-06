'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    tipoProyecto: '',
    mensaje: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('No se pudo enviar el mensaje');
      }

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          nombre: '',
          email: '',
          telefono: '',
          empresa: '',
          tipoProyecto: '',
          mensaje: '',
        });
      }, 3000);
    } catch (err: any) {
      console.error('Error al enviar el formulario:', err.message);
      setError('Ocurrió un error al enviar tu mensaje. Intenta más tarde.');
    }
  };

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Hablemos de tu <span className="text-cyan-400">proyecto</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Cuéntame sobre tu negocio y te ayudo a crear la solución digital perfecta para tus objetivos
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Información de contacto */}
          <div className="bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">Información de Contacto</h3>
            <div className="space-y-6">
              {[
                {
                  icon: 'ri-whatsapp-line',
                  title: 'WhatsApp',
                  value: '+57 300 8194698',
                  note: 'Respuesta inmediata',
                },
                {
                  icon: 'ri-mail-line',
                  title: 'Email',
                  value: 'hola@kygma.site',
                  note: 'Respuesta en 0-2 horas',
                },
                {
                  icon: 'ri-calendar-line',
                  title: 'Videollamada',
                  value: 'Agenda una consulta gratuita',
                  note: '30 minutos sin compromiso',
                },
              ].map((item, i) => (
                <div className="flex items-center space-x-4" key={i}>
                  <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center">
                    <i className={`${item.icon} text-xl text-white`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <p className="text-gray-300">{item.value}</p>
                    <p className="text-sm text-cyan-400">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-slate-700 rounded-xl">
              <h4 className="font-semibold text-white mb-2">Horarios de Atención</h4>
              <div className="text-sm text-gray-300 space-y-1">
                <p>Lunes a Viernes: 9:00 AM - 7:00 PM</p>
                <p>Sábados: 10:00 AM - 2:00 PM</p>
                <p>WhatsApp disponible 24/7</p>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-3xl text-green-400"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">¡Mensaje Enviado!</h3>
                <p className="text-gray-300">
                  Gracias por contactarme. Te responderé en menos de 24 horas con una propuesta personalizada.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6">Solicitar Cotización</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[['nombre', 'Nombre Completo *', 'text', 'Tu nombre'], ['email', 'Email *', 'email', 'tu@email.com']].map(
                    ([name, label, type, placeholder], i) => (
                      <div key={i}>
                        <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
                        <input
                          type={type}
                          name={name}
                          value={(formData as any)[name]}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 text-sm text-white placeholder-gray-400"
                          placeholder={placeholder}
                        />
                      </div>
                    )
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Teléfono</label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 text-sm text-white placeholder-gray-400"
                      placeholder="+52 55 1234 5678"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Empresa</label>
                    <input
                      type="text"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 text-sm text-white placeholder-gray-400"
                      placeholder="Nombre de tu empresa"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Tipo de Proyecto *</label>
                  <div className="relative">
                    <select
                      name="tipoProyecto"
                      value={formData.tipoProyecto}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 text-sm text-white appearance-none pr-8"
                    >
                      <option value="">Selecciona una opción</option>
                      <option value="sitio-web">Sitio Web Corporativo</option>
                      <option value="tienda-online">Tienda Online</option>
                      <option value="landing-page">Landing Page</option>
                      <option value="aplicacion-web">Aplicación Web</option>
                      <option value="rediseno">Rediseño de Sitio Existente</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 flex items-center justify-center">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Mensaje *</label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    maxLength={500}
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 text-sm text-white placeholder-gray-400 resize-none"
                    placeholder="Cuéntame sobre tu proyecto, objetivos y cualquier detalle importante..."
                  />
                  <p className="text-xs text-gray-400 mt-1">{formData.mensaje.length}/500 caracteres</p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Enviar Solicitud de Cotización
                </button>

                {error && <p className="text-sm text-red-500 text-center">{error}</p>}

                <p className="text-xs text-gray-400 text-center">
                  Al enviar este formulario aceptas que me comunique contigo para darte información sobre tu proyecto.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
