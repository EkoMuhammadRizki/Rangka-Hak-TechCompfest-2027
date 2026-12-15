"use client";

import * as React from "react";
import ReactFlow, {
  Background,
  Handle,
  Position,
  ReactFlowProvider,
  getSmoothStepPath,
  useReactFlow,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from "reactflow";
import "reactflow/dist/style.css";
import dagre from "@dagrejs/dagre";
import { motion, useReducedMotion } from "framer-motion";
import { Maximize, Minus, Plus } from "lucide-react";
import type { PetaHakNodeData } from "@/lib/types";
import { Garis } from "@/components/Garis";
import { cn } from "@/lib/utils";

type Arah = "LR" | "TB";

interface DataNode {
  item: PetaHakNodeData;
  urutan: number;
  sekarang: boolean;
  dilalui: boolean;
  arah: Arah;
}

interface DataGaris {
  dilalui: boolean;
  urutan: number;
}

const LEBAR_NODE = 232;
const TINGGI_NODE = 116;

/**
 * Bentuk membedakan jenis langkah: kertas untuk surat, kapsul untuk
 * persimpangan, dan kotak gelap untuk tindakan.
 */
function NodeLangkah({ data }: NodeProps<DataNode>) {
  const { item, urutan, sekarang, dilalui, arah } = data;
  const surat = item.type === "surat";
  const persimpangan = item.type === "keputusan";
  const akhir = item.type === "hasil" || item.type === "end";

  return (
    <div style={{ width: LEBAR_NODE, height: TINGGI_NODE }}>
      <Handle
        type="target"
        position={arah === "LR" ? Position.Left : Position.Top}
        className="!pointer-events-none !h-px !min-h-0 !w-px !min-w-0 !opacity-0"
      />
      {/* Handle di luar elemen beranimasi agar garis menempel tepat di tepi node. */}
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25, delay: urutan * 0.15, ease: "easeOut" }}
        className="flex h-full items-center"
      >
        <div
          className={cn(
            "flex w-full cursor-pointer flex-col justify-center px-5 py-4 transition-[border-color,background-color,transform,box-shadow] duration-200 ease-out",
            surat
              ? "kertas min-h-[104px] rounded-sm border border-paper-line"
              : "min-h-[92px] border bg-canvas-raised",
            surat && (sekarang ? "rotate-0" : "-rotate-[1.5deg] hover:rotate-0"),
            !surat && (persimpangan ? "rounded-[46px] px-7" : "rounded-lg"),
            !surat &&
              (akhir
                ? "border-success"
                : dilalui
                  ? "border-accent"
                  : "border-line hover:border-ink-muted"),
            sekarang && "shadow-[0_0_0_4px_rgb(var(--accent)/0.55)]"
          )}
        >
          <p
            className={cn(
              "font-sans text-base font-medium leading-snug",
              surat ? "text-paper-ink" : "text-ink-primary"
            )}
          >
            {item.label}
          </p>
          {item.estimasiTahap && (
            <p
              className={cn(
                "mt-1.5 line-clamp-1 font-sans text-[13px]",
                surat ? "text-paper-soft" : "text-ink-muted"
              )}
            >
              {item.estimasiTahap}
            </p>
          )}
        </div>
      </motion.div>
      <Handle
        type="source"
        position={arah === "LR" ? Position.Right : Position.Bottom}
        className="!pointer-events-none !h-px !min-h-0 !w-px !min-w-0 !opacity-0"
      />
    </div>
  );
}

function GarisRute({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<DataGaris>) {
  const [d] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    borderRadius: 18,
  });
  return (
    <>
      <Garis
        d={d}
        stroke="rgb(var(--line))"
        strokeWidth={2}
        delay={(data?.urutan ?? 0) * 0.15}
        duration={0.3}
      />
      <Garis
        d={d}
        stroke="rgb(var(--accent))"
        strokeWidth={4}
        tampil={Boolean(data?.dilalui)}
        duration={0.5}
      />
    </>
  );
}

const NODE_TYPES = { langkah: NodeLangkah };
const EDGE_TYPES = { rute: GarisRute };

function hitungPosisi(nodes: PetaHakNodeData[], arah: Arah) {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: arah,
    nodesep: arah === "LR" ? 56 : 28,
    ranksep: arah === "LR" ? 72 : 48,
  });
  nodes.forEach((n) =>
    g.setNode(n.id, { width: LEBAR_NODE, height: TINGGI_NODE })
  );
  nodes.forEach((n) => n.next.forEach((tujuan) => g.setEdge(n.id, tujuan)));
  dagre.layout(g);
  return new Map(
    nodes.map((n) => {
      const p = g.node(n.id);
      return [
        n.id,
        { x: p.x - LEBAR_NODE / 2, y: p.y - TINGGI_NODE / 2 },
      ] as const;
    })
  );
}

export interface PetaHakProps {
  nodesData: PetaHakNodeData[];
  /** Langkah yang dilalui dari awal; elemen terakhir adalah posisi sekarang. */
  jalur: string[];
  onSelectNode: (nodeId: string) => void;
  className?: string;
}

function Kanvas({ nodesData, jalur, onSelectNode, className }: PetaHakProps) {
  const [arah, setArah] = React.useState<Arah>("LR");
  const wadah = React.useRef<HTMLDivElement>(null);
  const gerakMinimal = useReducedMotion();
  const { setCenter, fitView, zoomIn, zoomOut } = useReactFlow();
  const sekarang = jalur[jalur.length - 1];
  const durasi = gerakMinimal ? 0 : 650;

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const perbarui = () => setArah(mq.matches ? "TB" : "LR");
    perbarui();
    mq.addEventListener("change", perbarui);
    return () => mq.removeEventListener("change", perbarui);
  }, []);

  const posisi = React.useMemo(
    () => hitungPosisi(nodesData, arah),
    [nodesData, arah]
  );

  const nodes = React.useMemo<Node<DataNode>[]>(
    () =>
      nodesData.map((item, urutan) => ({
        id: item.id,
        type: "langkah",
        position: posisi.get(item.id) ?? { x: 0, y: 0 },
        ariaLabel: `Langkah ${urutan + 1}: ${item.label}`,
        data: {
          item,
          urutan,
          sekarang: item.id === sekarang,
          dilalui: jalur.includes(item.id),
          arah,
        },
      })),
    [nodesData, posisi, jalur, sekarang, arah]
  );

  const edges = React.useMemo<Edge<DataGaris>[]>(
    () =>
      nodesData.flatMap((n, urutan) =>
        n.next.map((tujuan) => {
          const i = jalur.indexOf(n.id);
          return {
            id: `${n.id}->${tujuan}`,
            source: n.id,
            target: tujuan,
            type: "rute",
            data: { dilalui: i >= 0 && jalur[i + 1] === tujuan, urutan },
          };
        })
      ),
    [nodesData, jalur]
  );

  // Kamera mengikuti langkah yang sedang dibaca, sedikit melihat ke depan.
  const pusatkan = React.useCallback(
    (lama: number) => {
      const p = sekarang ? posisi.get(sekarang) : undefined;
      if (!p) return;
      const kecil = arah === "TB";
      setCenter(
        p.x + LEBAR_NODE / 2 + (kecil ? 0 : 130),
        p.y + TINGGI_NODE / 2 + (kecil ? 110 : 0),
        { zoom: kecil ? 0.9 : 1, duration: lama }
      );
    },
    [sekarang, posisi, arah, setCenter]
  );

  React.useEffect(() => {
    pusatkan(durasi);
  }, [pusatkan, durasi]);

  const tombol =
    "flex h-11 w-11 items-center justify-center text-ink-secondary transition-colors hover:bg-canvas-overlay hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent";

  return (
    <div
      ref={wadah}
      aria-label="Peta langkah, klik satu langkah untuk membaca rinciannya"
      className={cn("relative overflow-hidden bg-canvas-base", className)}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        edgeTypes={EDGE_TYPES}
        onInit={() => pusatkan(0)}
        onNodeClick={(_, node) => onSelectNode(node.id)}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          const el = (e.target as HTMLElement).closest<HTMLElement>(
            ".react-flow__node"
          );
          const id = el?.dataset.id;
          if (id) {
            e.preventDefault();
            onSelectNode(id);
          }
        }}
        minZoom={0.35}
        maxZoom={1.5}
        zoomOnScroll={false}
        preventScrolling={false}
        nodesDraggable={false}
        nodesConnectable={false}
        edgesFocusable={false}
      >
        <Background gap={28} size={1.2} color="rgb(var(--line))" />
      </ReactFlow>

      <div className="absolute bottom-4 left-4 z-10 flex overflow-hidden rounded-md border border-line bg-canvas-raised">
        <button
          type="button"
          aria-label="Perkecil peta"
          onClick={() => zoomOut({ duration: 200 })}
          className={cn(tombol, "hidden md:flex")}
        >
          <Minus className="h-4 w-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Perbesar peta"
          onClick={() => zoomIn({ duration: 200 })}
          className={cn(tombol, "hidden md:flex")}
        >
          <Plus className="h-4 w-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Lihat seluruh peta"
          onClick={() => fitView({ padding: 0.08, duration: durasi })}
          className={tombol}
        >
          <Maximize className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}

export function PetaHak(props: PetaHakProps) {
  return (
    <ReactFlowProvider>
      <Kanvas {...props} />
    </ReactFlowProvider>
  );
}
