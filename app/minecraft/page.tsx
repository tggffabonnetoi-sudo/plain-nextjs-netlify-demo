"use client";

import { useMemo, useState } from "react";

type BlockType = "air" | "grass" | "dirt" | "stone" | "wood" | "water";

type Cell = {
  height: number;
  top: Exclude<BlockType, "air">;
};

const SIZE = 16;

const blockColors: Record<Exclude<BlockType, "air">, string> = {
  grass: "from-emerald-400 to-emerald-600",
  dirt: "from-amber-700 to-amber-900",
  stone: "from-slate-400 to-slate-700",
  wood: "from-orange-500 to-orange-700",
  water: "from-sky-400 to-blue-600",
};

function makeWorld(seed: number): Cell[][] {
  const world: Cell[][] = [];
  for (let y = 0; y < SIZE; y++) {
    const row: Cell[] = [];
    for (let x = 0; x < SIZE; x++) {
      const noise = Math.sin((x + seed) * 0.7) + Math.cos((y - seed) * 0.5) + Math.sin((x + y) * 0.4);
      const height = Math.max(1, Math.min(6, Math.round(3 + noise * 1.3)));
      const top: Cell["top"] = height <= 2 ? "water" : height <= 3 ? "dirt" : "grass";
      row.push({ height, top });
    }
    world.push(row);
  }
  return world;
}

export default function MinecraftPage() {
  const [seed, setSeed] = useState(1);
  const [selected, setSelected] = useState<Cell["top"]>("grass");
  const [world, setWorld] = useState<Cell[][]>(() => makeWorld(1));

  const blockCount = useMemo(
    () => world.reduce((sum, row) => sum + row.reduce((inner, cell) => inner + cell.height, 0), 0),
    [world],
  );

  const onDig = (x: number, y: number) => {
    setWorld((prev) =>
      prev.map((row, rowIndex) =>
        row.map((cell, colIndex) => {
          if (rowIndex !== y || colIndex !== x) return cell;
          return { ...cell, height: Math.max(0, cell.height - 1), top: cell.height <= 1 ? "dirt" : cell.top };
        }),
      ),
    );
  };

  const onPlace = (x: number, y: number) => {
    setWorld((prev) =>
      prev.map((row, rowIndex) =>
        row.map((cell, colIndex) => {
          if (rowIndex !== y || colIndex !== x) return cell;
          return { ...cell, height: Math.min(9, cell.height + 1), top: selected };
        }),
      ),
    );
  };

  const regenerate = () => {
    const nextSeed = seed + 1;
    setSeed(nextSeed);
    setWorld(makeWorld(nextSeed));
  };

  return (
    <section className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">MiniCraft (version blog 😄)</h1>
            <p className="text-slate-300">Une mini reproduction de Minecraft: creuse (clic gauche) et place (clic droit).</p>
          </div>
          <button
            onClick={regenerate}
            className="rounded-lg border border-slate-500 bg-slate-800 px-4 py-2 font-semibold hover:bg-slate-700"
          >
            Nouvelle map (seed {seed})
          </button>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-4">
          <p className="mb-3 text-sm text-slate-300">Inventaire rapide:</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(blockColors) as Cell["top"][]).map((block) => (
              <button
                key={block}
                onClick={() => setSelected(block)}
                className={`rounded-md border px-3 py-1 capitalize transition ${
                  selected === block ? "border-yellow-300 bg-yellow-500/20" : "border-slate-600 bg-slate-800"
                }`}
              >
                {block}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">Blocs posés dans le monde: {blockCount}</p>
        </div>

        <div className="overflow-auto rounded-2xl border border-slate-700 bg-gradient-to-b from-sky-900/60 to-slate-900 p-4">
          <div className="grid min-w-[700px] grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
            {world.map((row, y) =>
              row.map((cell, x) => (
                <button
                  key={`${x}-${y}`}
                  onClick={() => onDig(x, y)}
                  onContextMenu={(event) => {
                    event.preventDefault();
                    onPlace(x, y);
                  }}
                  className={`relative h-10 rounded-sm bg-gradient-to-b ${blockColors[cell.top]} shadow-md transition hover:scale-105`}
                  title={`x:${x} y:${y} | h:${cell.height}`}
                >
                  <span className="absolute inset-x-1 bottom-1 h-1 rounded-full bg-black/30" />
                  <span className="absolute right-1 top-1 rounded bg-black/30 px-1 text-[10px]">{cell.height}</span>
                </button>
              )),
            )}
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Astuce: pour une vraie version 3D complète façon Minecraft, il faudrait ajouter un moteur WebGL, des chunks et de la physique.
        </p>
      </div>
    </section>
  );
}
