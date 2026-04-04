const playlist = [
  { title: "Best Moments 2026", category: "Divertissement", frequency: "Chaque lundi" },
  { title: "Live Gaming Sessions", category: "Gaming", frequency: "Chaque mercredi" },
  { title: "Shorts explosifs", category: "Shorts", frequency: "Chaque vendredi" },
  { title: "Collabs créateurs", category: "Collaboration", frequency: "2x / mois" },
];

export default function VideosPage() {
  return (
    <div className="channel-background min-h-full px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-black">Bibliothèque vidéos</h1>
        <p className="mt-3 text-blue-100">Découvre les formats principaux publiés sur la chaîne tggff_off.</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {playlist.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/15 bg-slate-900/60 p-6">
              <p className="text-sm text-blue-200">{item.category}</p>
              <h2 className="mt-2 text-2xl font-bold">{item.title}</h2>
              <p className="mt-4 text-blue-100">Publication : {item.frequency}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
