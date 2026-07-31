export default function ProfessionnelsPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">Professionnels de l'immobilier</h1>
        <p className="text-gray-600 text-lg mb-8">
          Un espace dédié aux agents, agences, promoteurs et investisseurs avec gestion d'annonces,
          CRM, statistiques, paiements et outils premium.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            "Multi-annonces et visibilité premium",
            "Gestion d'équipe et permissions",
            "Dashboard business et KPI",
            "Messagerie, rendez-vous et pipeline clients",
          ].map((item) => (
            <div key={item} className="bg-gray-soft rounded-2xl p-6 text-primary font-medium">{item}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
