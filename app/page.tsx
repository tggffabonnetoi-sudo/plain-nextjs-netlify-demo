export const dynamic = "force-dynamic";

import prisma from "@/lib/prisma";
import Link from "next/link";

const fallbackVideos = [
  {
    title: "🔥 BEST OF TGGFF_OFF",
    description: "Un montage des meilleurs moments de la chaîne, avec énergie et humour.",
    duration: "12:45",
  },
  {
    title: "🎮 Challenge impossible",
    description: "Un défi gaming ultra intense avec des objectifs de folie.",
    duration: "18:20",
  },
  {
    title: "🎬 Behind the scenes",
    description: "Découvre les coulisses de production de chaque vidéo.",
    duration: "09:58",
  },
];

export default async function Home() {
  const canUseDatabase =
    process.env.DATABASE_URL &&
    process.env.DATABASE_URL !== "prisma+postgres://accelerate.prisma-data.net/?api_key=API_KEY";

  const posts = canUseDatabase
    ? await prisma.post.findMany({
        orderBy: {
          createdAt: "desc",
        },
        take: 3,
        include: {
          author: {
            select: {
              name: true,
            },
          },
        },
      })
    : [];

  return (
    <div className="channel-background text-white">
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="mb-3 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1 text-sm font-medium backdrop-blur">
            🚀 Chaîne officielle de tggff_off
          </p>
          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            Une expérience YouTube complète, stylée et ultra dynamique.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-blue-100">
            Vidéos premium, communauté active, planning hebdomadaire et contenus exclusifs : tout est là pour faire
            grandir la chaîne tggff_off.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/videos" className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-lg transition hover:-translate-y-1">
              Voir les vidéos
            </Link>
            <Link href="/community" className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/20">
              Rejoindre la communauté
            </Link>
          </div>
        </div>

        <div className="grid gap-4 rounded-3xl border border-white/20 bg-slate-900/60 p-6 shadow-2xl backdrop-blur-xl">
          <h2 className="text-xl font-bold">Statistiques de la chaîne</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Abonnés", "120K+"],
              ["Vues totales", "4.8M"],
              ["Vidéos", "280+"],
              ["Lives", "95"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wide text-blue-100/80">{label}</p>
                <p className="mt-1 text-2xl font-extrabold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <h2 className="mb-6 text-3xl font-black">Highlights vidéos</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {fallbackVideos.map((video) => (
            <article key={video.title} className="rounded-2xl border border-white/15 bg-slate-900/60 p-6 shadow-lg backdrop-blur">
              <p className="text-sm text-blue-200">Durée : {video.duration}</p>
              <h3 className="mt-2 text-xl font-bold">{video.title}</h3>
              <p className="mt-3 text-blue-100">{video.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-black">Derniers articles / news</h2>
          <Link href="/posts" className="text-blue-200 underline underline-offset-4 hover:text-white">
            Tout voir
          </Link>
        </div>
        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.id} href={`/posts/${post.id}`} className="rounded-2xl border border-white/15 bg-slate-900/60 p-6 shadow-lg transition hover:-translate-y-1">
                <h3 className="text-xl font-bold">{post.title}</h3>
                <p className="mt-2 text-sm text-blue-200">par {post.author?.name ?? "Anonyme"}</p>
                <p className="mt-4 text-blue-100 line-clamp-3">{post.content || "Pas de contenu."}</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/15 bg-slate-900/60 p-6 text-blue-100">
            Connecte la base de données pour afficher automatiquement les news de la chaîne.
          </p>
        )}
      </section>
    </div>
  );
}
