"use client";

import { useMemo, useState } from "react";

type BlockType = "grass" | "dirt" | "stone" | "wood" | "leaves" | "empty";

const WORLD_WIDTH = 28;
const WORLD_HEIGHT = 16;

const blockStyles: Record<Exclude<BlockType, "empty">, string> = {
  grass: "bg-green-500 border-green-700",
  dirt: "bg-amber-700 border-amber-900",
  stone: "bg-slate-500 border-slate-700",
  wood: "bg-orange-700 border-orange-900",
  leaves: "bg-emerald-600 border-emerald-800",
};

const inventoryBlocks: Exclude<BlockType, "empty">[] = ["grass", "dirt", "stone", "wood", "leaves"];

function createWorld() {
  const world: BlockType[][] = Array.from({ length: WORLD_HEIGHT }, (_, y) =>
    Array.from({ length: WORLD_WIDTH }, () => {
      if (y < 6) {
        return "empty";
      }
      if (y === 6) {
        return "grass";
      }
      if (y < 10) {
        return "dirt";
      }
      return "stone";
    }),
  );

  for (let x = 3; x < WORLD_WIDTH - 3; x += 6) {
    const trunkBase = 5;
    world[trunkBase][x] = "wood";
    world[trunkBase - 1][x] = "wood";
    world[trunkBase - 2][x] = "wood";

    for (let lx = x - 1; lx <= x + 1; lx++) {
      for (let ly = trunkBase - 4; ly <= trunkBase - 2; ly++) {
        if (lx >= 0 && lx < WORLD_WIDTH && ly >= 0 && ly < WORLD_HEIGHT && world[ly][lx] === "empty") {
          world[ly][lx] = "leaves";
        }
      }
    }
  }

  return world;
}

export default function Home() {
  const [world, setWorld] = useState<BlockType[][]>(() => createWorld());
  const [selectedBlock, setSelectedBlock] = useState<Exclude<BlockType, "empty">>("grass");
  const [mode, setMode] = useState<"build" | "mine">("build");

  const totalBlocks = useMemo(
    () => world.flat().reduce((count, cell) => (cell === "empty" ? count : count + 1), 0),
    [world],
  );

  const handleCellClick = (x: number, y: number) => {
    setWorld((prev) => {
      const next = prev.map((row) => [...row]);

      if (mode === "mine") {
        next[y][x] = "empty";
        return next;
      }

      next[y][x] = selectedBlock;
      return next;
    });
  };

  const resetWorld = () => {
    setWorld(createWorld());
  };

  return (
    <main className="min-h-screen bg-sky-300 text-slate-900 p-4 md:p-8">
      <section className="mx-auto max-w-6xl">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2">MiniCraft (Next.js Edition)</h1>
        <p className="mb-6 text-sm md:text-base">
          Une version simplifiée de Minecraft: casse des blocs (mode Mine) ou place des blocs (mode Build).
        </p>

        <div className="mb-4 flex flex-wrap gap-2 items-center">
          <button
            onClick={() => setMode("build")}
            className={`px-3 py-2 rounded-md font-semibold border ${
              mode === "build" ? "bg-white border-black" : "bg-sky-100 border-sky-300"
            }`}
          >
            Build
          </button>
          <button
            onClick={() => setMode("mine")}
            className={`px-3 py-2 rounded-md font-semibold border ${
              mode === "mine" ? "bg-white border-black" : "bg-sky-100 border-sky-300"
            }`}
          >
            Mine
          </button>
          <button onClick={resetWorld} className="px-3 py-2 rounded-md font-semibold border bg-yellow-200 border-yellow-400">
            Reset world
          </button>

          <span className="ml-0 md:ml-auto text-sm font-semibold">Blocks placed: {totalBlocks}</span>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {inventoryBlocks.map((block) => (
            <button
              key={block}
              onClick={() => setSelectedBlock(block)}
              className={`capitalize px-3 py-2 rounded-md border-2 text-white font-semibold ${blockStyles[block]} ${
                selectedBlock === block ? "ring-4 ring-white" : "opacity-90"
              }`}
            >
              {block}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-lg border-4 border-slate-800 bg-sky-200 p-2">
          <div
            className="grid gap-[1px] bg-slate-800"
            style={{
              gridTemplateColumns: `repeat(${WORLD_WIDTH}, minmax(0, 1fr))`,
              minWidth: "780px",
            }}
          >
            {world.map((row, y) =>
              row.map((cell, x) => {
                const isEmpty = cell === "empty";
                return (
                  <button
                    key={`${x}-${y}`}
                    onClick={() => handleCellClick(x, y)}
                    className={`h-6 w-full border ${
                      isEmpty ? "bg-sky-300 border-sky-400" : `${blockStyles[cell]} border`
                    } hover:brightness-110 transition`}
                    aria-label={`cell-${x}-${y}`}
                  />
                );
              }),
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
