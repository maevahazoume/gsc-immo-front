export default function PromoteursPage() {
  return (
    <div className="min-h-screen bg-gray-soft py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">Promoteurs immobiliers</h1>
        <p className="text-gray-600 text-lg mb-8">
          Présentez vos programmes neufs, vos résidences, vos plans et vos lots disponibles avec une image premium.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Programmes neufs",
            "Plans et brochures",
            "Landing pages projet",
            "Statistiques de leads",
            "Gestion commerciale",
            "Paiements et réservations",
          ].map((item) => (
            <div key={item} className="bg-white rounded-2xl p-6 shadow-sm text-primary font-semibold">{item}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
