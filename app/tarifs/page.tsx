export default function TarifsPage() {
  const plans = [
    { name: "Starter", price: "0 FCFA", features: ["1 annonce", "Support email", "Visibilité standard"] },
    { name: "Pro", price: "29 900 FCFA / mois", features: ["20 annonces", "Badge pro", "Statistiques avancées", "Mise en avant"] },
    { name: "Agence", price: "79 900 FCFA / mois", features: ["Annonces illimitées", "Compte agence", "Support prioritaire", "KYC avancé"] },
  ];

  return (
    <div className="min-h-screen bg-gray-soft py-16 px-4">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">Tarifs</h1>
        <p className="text-gray-600">Des formules adaptées aux particuliers, agents et agences.</p>
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.name} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="font-display text-2xl font-bold text-primary mb-3">{plan.name}</h2>
            <div className="text-gold font-display text-3xl font-bold mb-6">{plan.price}</div>
            <ul className="space-y-3 text-left text-gray-600">
              {plan.features.map((f) => <li key={f}>• {f}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
