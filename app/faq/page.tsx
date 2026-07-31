export default function FAQPage() {
  const faqs = [
    ["Comment publier une annonce ?", "Créez un compte, allez dans 'Déposer une annonce', ajoutez les informations, les photos et validez. L'annonce passe ensuite en vérification."],
    ["Les annonces sont-elles vérifiées ?", "Oui. Les annonces peuvent être contrôlées manuellement, avec badge vérifié, score de confiance et modération administrateur."],
    ["Quels moyens de paiement sont prévus ?", "Fedapay, Kkiapay, MTN Mobile Money, Moov Money et Stripe pour les paiements internationaux."],
    ["Comment contacter une agence ?", "Depuis la fiche du bien, utilisez téléphone, WhatsApp ou email."],
  ];

  return (
    <div className="min-h-screen bg-gray-soft py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">FAQ</h1>
        <p className="text-gray-600 mb-10">Les réponses aux questions les plus fréquentes.</p>
        <div className="space-y-4">
          {faqs.map(([q, a]) => (
            <div key={q} className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-display text-xl font-bold text-primary mb-2">{q}</h2>
              <p className="text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
