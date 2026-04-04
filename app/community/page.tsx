const communityBlocks = [
  {
    title: "Discord officiel",
    description: "Échanges, sondages de vidéos et accès aux annonces en avant-première.",
  },
  {
    title: "Events mensuels",
    description: "Challenges abonnés, FAQ en live et concours avec cadeaux.",
  },
  {
    title: "Rangs VIP",
    description: "Badges communauté, rôles exclusifs et salons privés.",
  },
];

export default function CommunityPage() {
  return (
    <div className="channel-background min-h-full px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-black">Communauté tggff_off</h1>
        <p className="mt-3 text-blue-100">Une communauté active pour participer à la création des prochains contenus.</p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {communityBlocks.map((block) => (
            <article key={block.title} className="rounded-2xl border border-white/15 bg-slate-900/60 p-6">
              <h2 className="text-xl font-bold">{block.title}</h2>
              <p className="mt-3 text-blue-100">{block.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
