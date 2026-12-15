import type { PetaHakNodeData } from "@/lib/types";

export interface TitikRute {
  node: PetaHakNodeData;
  kolom: number;
  baris: number;
  cabang: boolean;
}

/** Susun langkah menjadi kolom berurutan; langkah sekolom berarti pilihan jalur. */
export function susunRute(nodes: PetaHakNodeData[]): {
  titik: TitikRute[];
  jumlahKolom: number;
} {
  const kolom = new Map<string, number>(nodes.map((n) => [n.id, 0]));
  for (let putaran = 0; putaran < nodes.length; putaran += 1) {
    nodes.forEach((n) => {
      n.next.forEach((tujuan) => {
        const calon = (kolom.get(n.id) ?? 0) + 1;
        if (kolom.has(tujuan) && calon > (kolom.get(tujuan) ?? 0)) {
          kolom.set(tujuan, Math.min(calon, nodes.length - 1));
        }
      });
    });
  }

  const perKolom = new Map<number, PetaHakNodeData[]>();
  nodes.forEach((n) => {
    const k = kolom.get(n.id) ?? 0;
    perKolom.set(k, [...(perKolom.get(k) ?? []), n]);
  });

  const titik = nodes.map((node) => {
    const k = kolom.get(node.id) ?? 0;
    const sekolom = perKolom.get(k) ?? [node];
    return {
      node,
      kolom: k,
      baris: sekolom.indexOf(node),
      cabang: sekolom.length > 1,
    };
  });

  return { titik, jumlahKolom: Math.max(0, ...Array.from(kolom.values())) + 1 };
}

/** Jalur terpendek dari langkah pertama menuju langkah tertentu. */
export function jalurMenuju(nodes: PetaHakNodeData[], tujuan: string): string[] {
  const awal = nodes[0]?.id;
  if (!awal) return [];
  const antrean: string[][] = [[awal]];
  const dikunjungi = new Set([awal]);
  while (antrean.length > 0) {
    const jalur = antrean.shift() ?? [];
    const ujung = jalur[jalur.length - 1];
    if (ujung === tujuan) return jalur;
    nodes
      .find((n) => n.id === ujung)
      ?.next.forEach((id) => {
        if (!dikunjungi.has(id)) {
          dikunjungi.add(id);
          antrean.push([...jalur, id]);
        }
      });
  }
  return [tujuan];
}
