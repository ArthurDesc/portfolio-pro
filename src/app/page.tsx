export default function Home() {
  return (
    <div className="min-h-screen w-full bg-white relative overflow-hidden">
      {/* Soft Blue Radial Background */}
      <div 
        className="fixed inset-0 z-0" 
        style={{ 
          background: "#ffffff", 
          backgroundImage: `
            radial-gradient(circle at top center, rgba(59, 130, 246, 0.5), transparent 70%)
          `, 
        }} 
      />
      
      {/* Content Container */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
      {/* Header avec avatar */}
      <div className="mb-12 text-center">
        <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-2xl font-bold mb-6 mx-auto">
          IMG
        </div>
        
        {/* Titre principal */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Maintenance & Landing-Page Web.
        </h1>
        
        {/* Sous-titre */}
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Votre site, à jour et performant. Je m&apos;en occupe.
        </p>
      </div>

      {/* Section avec les trois rectangles grisés */}
      <div className="relative max-w-4xl w-full">
        {/* Rectangle principal (arrière-plan) */}
     
      </div>
      </div>
    </div>
  );
}
