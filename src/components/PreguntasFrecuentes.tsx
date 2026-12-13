import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { sede, formatPrecio } from '../data/sede';
import Reveal from './base/Reveal';
import Eyebrow from './base/Eyebrow';

const PreguntasFrecuentes = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // TODO-CLIENTE: Validar y aprobar respuestas
  const preguntas = [
    {
      pregunta: '¿Qué edades aceptan en la academia?',
      respuesta: 'Aceptamos niños y jóvenes desde los años de nacimiento 2007 hasta 2023. Las categorías se agrupan por rangos de edad para garantizar un entrenamiento adecuado a cada etapa de desarrollo.'
    },
    {
      pregunta: '¿Qué necesita llevar mi hijo a las clases?',
      respuesta: 'Tu hijo debe venir con ropa deportiva cómoda, zapatillas de fútbol (cancha sintética), protector bucal, y botella de agua. La matrícula incluye el uniforme completo de entrenamiento.'
    },
    {
      pregunta: '¿Cuáles son los horarios de entrenamiento?',
      respuesta: 'Los horarios varían según la categoría: de 3:30 pm a 7:00 pm, de lunes a sábado. Consulta la sección "Encuentra la categoría de tu hijo" para ver el horario específico según el año de nacimiento.'
    },
    {
      pregunta: '¿Cuáles son los medios de pago?',
      respuesta: `La matrícula 2027 es ${formatPrecio(sede.matricula)} e incluye el primer mes. Desde el segundo mes la mensualidad es ${formatPrecio(sede.mensualidad)}. Confirma el medio de pago por WhatsApp o en la sede.`
    },
    {
      pregunta: '¿Puedo agendar una clase de prueba?',
      respuesta: 'Sí, ofrecemos una clase de prueba gratuita para que tu hijo pueda conocer la metodología y el ambiente de la academia. Escríbenos por WhatsApp para agendarla.'
    },
    {
      pregunta: '¿El uniforme está incluido en la matrícula?',
      respuesta: 'Sí, la matrícula incluye el uniforme completo: camiseta, short, medias, chaleco y bolsa de entrenamiento, además del carnet de ingreso y ficha de datos.'
    },
    {
      pregunta: '¿Cómo inscribo a mi hijo?',
      respuesta: 'Puedes inscribir a tu hijo de tres formas: 1) Agendando una clase de prueba por WhatsApp, 2) Acudiendo directamente a nuestra sede en Campo La 10, o 3) Completando el formulario de contacto.'
    },
    {
      pregunta: '¿Hay descuento por hermanos?',
      respuesta: 'Ese beneficio no está publicado en la matrícula 2027. Consúltalo por los teléfonos de informes de la sede para confirmar si hay promociones vigentes.'
    }
  ];

  const togglePregunta = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Schema FAQPage para SEO
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: preguntas.map((p) => ({
        '@type': 'Question',
        name: p.pregunta,
        acceptedAnswer: {
          '@type': 'Answer',
          text: p.respuesta
        }
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <section id="faq" className="bg-navy-950 py-section-mobile md:py-section-desktop">
      <div className="mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>PREGUNTAS FRECUENTES</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-white mt-4 mb-4">
              Dudas comunes
            </h2>
            <p className="font-body text-body text-white/70 max-w-2xl mx-auto">
              Respuestas a las preguntas más frecuentes sobre la academia
            </p>
          </div>
        </Reveal>

        {/* Acordeón */}
        <Reveal delay={100}>
          <div className="max-w-3xl mx-auto space-y-4">
            {preguntas.map((item, index) => (
              <div
                key={index}
                className="border border-border rounded-card overflow-hidden bg-navy-800"
              >
                <button
                  onClick={() => togglePregunta(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-navy-700 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-condensed text-small font-semibold uppercase text-white pr-4">
                    {item.pregunta}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="text-sky flex-shrink-0" size={20} />
                  ) : (
                    <ChevronDown className="text-sky flex-shrink-0" size={20} />
                  )}
                </button>
                {openIndex === index && (
                  <div className="p-6 pt-0 bg-navy-800">
                    <p className="font-body text-body text-white/80 leading-relaxed">
                      {item.respuesta}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default PreguntasFrecuentes;
