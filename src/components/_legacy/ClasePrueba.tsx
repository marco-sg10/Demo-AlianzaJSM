import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
// import { mensajeWhatsapp } from '../data/sede'; // TODO: fix import if needed

const ClasePrueba = () => {
  const [formData, setFormData] = useState({
    nombreNino: '',
    edad: '',
    apoderado: '',
    celular: '',
    consentimiento: false
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!formData.nombreNino || !formData.edad || !formData.apoderado || !formData.celular || !formData.consentimiento) {
      alert('Por favor, completa todos los campos y acepta el consentimiento.');
      return;
    }

    // Aquí se guardaría el interesado en la base de datos (Supabase)
    console.log('Datos del interesado:', formData);

    // Abrir WhatsApp con el mensaje prellenado
    const mensaje = `Hola, soy ${formData.apoderado}. Me interesa una clase de prueba para mi hijo ${formData.nombreNino} de ${formData.edad} años. Mi celular es ${formData.celular}.`;
    // const whatsappUrl = mensajeWhatsapp(mensaje);
    const whatsappUrl = `https://wa.me/51946171857?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, '_blank');

    setEnviado(true);
    
    // Resetear formulario después de 3 segundos
    setTimeout(() => {
      setEnviado(false);
      setFormData({
        nombreNino: '',
        edad: '',
        apoderado: '',
        celular: '',
        consentimiento: false
      });
    }, 3000);
  };

  if (enviado) {
    return (
      <section id="clase-prueba" className="py-[56px] md:py-[96px] bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-condensed font-bold text-[#082B63] mb-2">
              ¡Solicitud enviada!
            </h2>
            <p className="text-gray-600">
              Hemos abierto WhatsApp para que te comuniques con nosotros. ¡Te esperamos!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="clase-prueba" className="py-[56px] md:py-[96px] bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <h2 className="text-[28px] md:text-[40px] font-condensed font-bold text-[#082B63] text-center mb-4">
          Solicita tu Clase de Prueba
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Completa el formulario y te contactaremos para agendar la clase de prueba gratuita
        </p>

        <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nombreNino" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del niño *
              </label>
              <input
                type="text"
                id="nombreNino"
                name="nombreNino"
                value={formData.nombreNino}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent outline-none"
                placeholder="Ej: Mateo"
              />
            </div>

            <div>
              <label htmlFor="edad" className="block text-sm font-medium text-gray-700 mb-2">
                Edad *
              </label>
              <input
                type="number"
                id="edad"
                name="edad"
                value={formData.edad}
                onChange={handleChange}
                required
                min="4"
                max="16"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent outline-none"
                placeholder="Ej: 8"
              />
            </div>

            <div>
              <label htmlFor="apoderado" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del apoderado *
              </label>
              <input
                type="text"
                id="apoderado"
                name="apoderado"
                value={formData.apoderado}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent outline-none"
                placeholder="Ej: Juan Pérez"
              />
            </div>

            <div>
              <label htmlFor="celular" className="block text-sm font-medium text-gray-700 mb-2">
                Celular *
              </label>
              <input
                type="tel"
                id="celular"
                name="celular"
                value={formData.celular}
                onChange={handleChange}
                required
                pattern="[0-9]{9}"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent outline-none"
                placeholder="Ej: 987654321"
              />
              <p className="text-xs text-gray-500 mt-1">9 dígitos</p>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="consentimiento"
                name="consentimiento"
                checked={formData.consentimiento}
                onChange={handleChange}
                required
                className="mt-1 w-5 h-5 text-[#064EAE] border-gray-300 rounded focus:ring-[#064EAE]"
              />
              <label htmlFor="consentimiento" className="text-sm text-gray-600">
                Autorizo el tratamiento de los datos personales de mi hijo conforme a la Ley 29733 y acepto la política de privacidad de la academia. *
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#064EAE] hover:bg-[#082B63] text-white py-4 rounded-lg font-semibold transition-colors min-h-[48px]"
            >
              Solicitar clase de prueba
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ClasePrueba;
