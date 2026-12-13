const Galeria = () => {
  const fotos = [
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80',
    'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80',
    'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&q=80',
    'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&q=80',
    'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=600&q=80',
    'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80'
  ];

  return (
    <section className="py-[56px] md:py-[96px] bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <h2 className="text-[28px] md:text-[40px] font-condensed font-bold text-[#082B63] text-center mb-4">
          Galería
        </h2>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          Momentos especiales de nuestra academia
        </p>
        <p className="text-gray-500 text-sm text-center mb-12 italic">
          * Fotos publicadas con autorización de los apoderados
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fotos.map((foto, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <img
                src={foto}
                alt={`Foto ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Galeria;
