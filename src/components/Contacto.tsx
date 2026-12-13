import { useState } from 'react';
import { Phone, MessageCircle, Send } from 'lucide-react';
import { mensajeWhatsapp, sede } from '../data/sede';

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se implementaría el envío del formulario
    setEnviado(true);
    setTimeout(() => setEnviado(false), 3000);
  };

  if (enviado) {
    return (
      <section id="contacto" className="py-[56px] md:py-[96px] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-xl mx-auto bg-[#F5F7FA] rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="text-green-600" size={32} />
            </div>
            <h2 className="text-2xl font-condensed font-bold text-[#082B63] mb-2">
              ¡Mensaje enviado!
            </h2>
            <p className="text-gray-600">
              Te contactaremos pronto. ¡Gracias por escribirnos!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contacto" className="py-[56px] md:py-[96px] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <h2 className="text-[28px] md:text-[40px] font-condensed font-bold text-[#082B63] text-center mb-4">
          Contáctanos
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Estamos aquí para responder tus preguntas sobre matrículas, horarios y más
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Información de contacto */}
          <div className="space-y-6">
            <div className="bg-[#F5F7FA] rounded-xl p-6">
              <h3 className="text-xl font-condensed font-semibold text-[#082B63] mb-4">
                Información de Contacto
              </h3>
              
              <div className="space-y-4">
                <a
                  href={mensajeWhatsapp('Hola, quiero informes de la Academia Alianza Lima SJM.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="text-green-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">WhatsApp</p>
                    <p className="text-gray-600 text-sm">{sede.telefonos[0].mostrar}</p>
                  </div>
                </a>

                {sede.telefonos.map((telefono) => (
                  <a
                    key={telefono.marcar}
                    href={`tel:+${telefono.marcar}`}
                    className="flex items-center gap-4 p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 bg-[#064EAE]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="text-[#064EAE]" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">Teléfono</p>
                      <p className="text-gray-600 text-sm">{telefono.mostrar}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-[#082B63] text-white rounded-xl p-6">
              <h3 className="text-xl font-condensed font-semibold mb-3">
                Horario de Atención
              </h3>
              <p className="text-white/90 text-sm">
                Lunes, miércoles y viernes: 3:30 pm - 7:00 pm<br />
                Martes, jueves y sábado: 4:30 pm - 7:00 pm<br />
                La sede trabaja todo el año
              </p>
            </div>
          </div>

          {/* Formulario de contacto */}
          <div className="bg-[#F5F7FA] rounded-xl p-6 md:p-8">
            <h3 className="text-xl font-condensed font-semibold text-[#082B63] mb-6">
              Envíanos un mensaje
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#064EAE] focus:border-transparent outline-none"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#064EAE] focus:border-transparent outline-none"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#064EAE] focus:border-transparent outline-none"
                  placeholder="51 XXX XXX XXX"
                />
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#064EAE] focus:border-transparent outline-none resize-none"
                  placeholder="¿En qué podemos ayudarte?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#064EAE] hover:bg-[#082B63] text-white py-4 rounded-lg font-semibold transition-colors min-h-[48px] flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
