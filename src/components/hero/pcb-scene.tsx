"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/* A small 3D circuit board for the hero. Each hardware project is a chip
   with its own little circuit; only SEACURE runs a trace to the USB
   connector, and from there a cable leaves the board towards the software.
   The board tilts towards the pointer; chips lift on hover and open the
   project on click. Drawn only on large screens with motion allowed. */

export type SceneChip = { slug: string; ref: string; label: string; sub: string; proposal?: boolean };

// Board texture space: 2100 × 1400 px = 4.2 × 2.8 world units.
const PX = 500;
const BW = 2100;
const BH = 1400;
const toWorld = (u: number, v: number): [number, number] => [u / PX - BW / PX / 2, v / PX - BH / PX / 2];

type Slot = { cx: number; cy: number; w: number; h: number };
const SLOTS: Record<string, Slot> = {
  U1: { cx: 1240, cy: 690, w: 560, h: 400 },
  U2: { cx: 450, cy: 410, w: 480, h: 300 },
  U3: { cx: 450, cy: 1010, w: 480, h: 300 },
  U4: { cx: 1240, cy: 1180, w: 460, h: 220 },
};
const RESERVED: Slot = { cx: 1240, cy: 240, w: 460, h: 170 };
const JACK = { u: 2060, v: 690 };

const COL = {
  board: "#11503d",
  grid: "#1a634d",
  copper: "#b88f45",
  pad: "#d2b26a",
  silk: "#e3ece6",
  chip: "#1b2026",
};

/** Each chip's own two traces, off its left side, ending in vias (texture px). */
function chipTraces(s: Slot): [number, number][][] {
  const x = s.cx - s.w / 2;
  const y1 = s.cy - s.h * 0.18;
  const y2 = s.cy + s.h * 0.18;
  return [
    [[x, y1], [x - 70, y1], [x - 120, y1 - 50]],
    [[x, y2], [x - 70, y2], [x - 120, y2 + 50]],
  ];
}
const BRIDGE_TRACE: [number, number][] = [
  [SLOTS.U1.cx + SLOTS.U1.w / 2, SLOTS.U1.cy],
  [JACK.u - 40, JACK.v],
];

function fontFamily(varName: string, fallback: string) {
  const v = getComputedStyle(document.body).getPropertyValue(varName).trim();
  return v || fallback;
}

/** Board top: solder-mask grid, copper, pads and silkscreen, painted once. */
function useBoardTexture(chips: SceneChip[]) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = BW;
    c.height = BH;
    const g = c.getContext("2d")!;
    const mono = fontFamily("--font-plex-mono", "monospace");
    g.fillStyle = COL.board;
    g.fillRect(0, 0, BW, BH);
    g.fillStyle = COL.grid;
    for (let x = 25; x < BW; x += 50) for (let y = 25; y < BH; y += 50) g.fillRect(x - 2, y - 2, 4, 4);

    g.strokeStyle = COL.copper;
    g.lineCap = "round";
    g.lineJoin = "round";
    const line = (pts: [number, number][], w: number) => {
      g.lineWidth = w;
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
    };
    const via = (x: number, y: number) => {
      g.fillStyle = "#071c16";
      g.strokeStyle = COL.pad;
      g.lineWidth = 9;
      g.beginPath();
      g.arc(x, y, 16, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.strokeStyle = COL.copper;
    };
    for (const ch of chips) {
      const s = SLOTS[ch.ref];
      if (!s) continue;
      for (const t of chipTraces(s)) {
        line(t, 14);
        via(...t[t.length - 1]);
      }
    }
    line(BRIDGE_TRACE, 18);

    // Reserved footprint (VLSI, in progress)
    g.setLineDash([22, 16]);
    g.strokeStyle = "rgba(227,236,230,0.6)";
    g.lineWidth = 5;
    g.strokeRect(RESERVED.cx - RESERVED.w / 2, RESERVED.cy - RESERVED.h / 2, RESERVED.w, RESERVED.h);
    g.setLineDash([]);
    g.fillStyle = "rgba(227,236,230,0.85)";
    g.textAlign = "center";
    g.font = `600 46px ${mono}`;
    g.fillText("VLSI & DIGITAL DESIGN", RESERVED.cx, RESERVED.cy + 4);
    g.font = `500 32px ${mono}`;
    g.fillStyle = "rgba(227,236,230,0.6)";
    g.fillText("IN PROGRESS", RESERVED.cx, RESERVED.cy + 52);

    // Silkscreen
    g.textAlign = "left";
    g.fillStyle = "rgba(227,236,230,0.85)";
    g.font = `500 40px ${mono}`;
    g.fillText("SANJYOT DESHPANDE · HARDWARE", 120, 110);
    g.fillStyle = "rgba(227,236,230,0.6)";
    g.fillText("REV 2026", 120, BH - 80);
    g.textAlign = "right";
    g.fillText("J1 · USB", JACK.u - 60, JACK.v + 150);

    // Mounting holes
    for (const [x, y] of [
      [70, 70],
      [BW - 70, 70],
      [70, BH - 70],
      [BW - 70, BH - 70],
    ]) {
      g.fillStyle = "#071c16";
      g.strokeStyle = COL.pad;
      g.lineWidth = 14;
      g.beginPath();
      g.arc(x, y, 30, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [chips]);
}

function useLabelTexture(chip: SceneChip, s: Slot) {
  return useMemo(() => {
    const k = 2;
    const c = document.createElement("canvas");
    c.width = s.w * k;
    c.height = s.h * k;
    const g = c.getContext("2d")!;
    const sans = fontFamily("--font-inter-tight", "sans-serif");
    const mono = fontFamily("--font-plex-mono", "monospace");
    g.fillStyle = COL.chip;
    g.fillRect(0, 0, c.width, c.height);
    // pin-1 dot
    g.fillStyle = "#0f1317";
    g.strokeStyle = "#4a535d";
    g.lineWidth = 4;
    g.beginPath();
    g.arc(46, 46, 16, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = "#8d97a1";
    g.textAlign = "right";
    g.font = `500 ${s.h > 300 ? 44 : 36}px ${mono}`;
    g.fillText(chip.ref, c.width - 36, 70);
    g.textAlign = "center";
    g.fillStyle = "#f3f5f7";
    const size = chip.ref === "U1" ? 112 : s.h < 260 ? 68 : 80;
    g.font = `650 ${size}px ${sans}`;
    g.fillText(chip.label, c.width / 2, c.height / 2 + size * 0.3);
    g.fillStyle = chip.proposal ? "#e2c27d" : "#9eb0a8";
    g.font = `500 ${s.h < 260 ? 34 : 38}px ${mono}`;
    g.fillText(chip.sub, c.width / 2, c.height - 46);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [chip, s]);
}

function Pins({ s }: { s: Slot }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = Math.floor((s.w - 60) / 52);
  useEffect(() => {
    const m = new THREE.Matrix4();
    let i = 0;
    for (let k = 0; k < count; k++) {
      const u = s.cx - s.w / 2 + 40 + k * 52 + 12;
      for (const v of [s.cy - s.h / 2 - 18, s.cy + s.h / 2 + 18]) {
        const [x, z] = toWorld(u, v);
        m.makeTranslation(x, 0.075, z);
        ref.current!.setMatrixAt(i++, m);
      }
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [count, s]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count * 2]}>
      <boxGeometry args={[0.05, 0.03, 0.09]} />
      <meshStandardMaterial color={COL.pad} metalness={0.85} roughness={0.3} />
    </instancedMesh>
  );
}

function Chip({
  chip,
  hovered,
  onHover,
  onOpen,
}: {
  chip: SceneChip;
  hovered: boolean;
  onHover: (slug: string | null) => void;
  onOpen: (slug: string) => void;
}) {
  const s = SLOTS[chip.ref];
  const tex = useLabelTexture(chip, s);
  const group = useRef<THREE.Group>(null);
  const [x, z] = toWorld(s.cx, s.cy);
  const w = s.w / PX;
  const d = s.h / PX;
  useFrame((_, dt) => {
    if (!group.current) return;
    const target = hovered ? 0.08 : 0;
    group.current.position.y += (target - group.current.position.y) * Math.min(1, dt * 10);
  });
  return (
    <group>
      <Pins s={s} />
      <group ref={group}>
        <mesh
          position={[x, 0.11, z]}
          castShadow
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(chip.slug);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            onHover(null);
            document.body.style.cursor = "";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onOpen(chip.slug);
          }}
        >
          <boxGeometry args={[w, 0.1, d]} />
          <meshStandardMaterial attach="material-0" color={COL.chip} roughness={0.55} />
          <meshStandardMaterial attach="material-1" color={COL.chip} roughness={0.55} />
          <meshStandardMaterial attach="material-2" map={tex} roughness={0.5} emissive={hovered ? "#261c05" : "#000000"} />
          <meshStandardMaterial attach="material-3" color={COL.chip} roughness={0.55} />
          <meshStandardMaterial attach="material-4" color={COL.chip} roughness={0.55} />
          <meshStandardMaterial attach="material-5" color={COL.chip} roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
}

/** A soft gold pulse running back and forth along one trace. */
function Pulse({ pts, speed, phase = 0 }: { pts: [number, number][]; speed: number; phase?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 1; i < pts.length; i++) {
      const [ax, az] = toWorld(...pts[i - 1]);
      const [bx, bz] = toWorld(...pts[i]);
      path.add(new THREE.LineCurve3(new THREE.Vector3(ax, 0.072, az), new THREE.Vector3(bx, 0.072, bz)));
    }
    return path;
  }, [pts]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.elapsedTime * speed + phase) % 2;
    ref.current.position.copy(curve.getPointAt(t < 1 ? t : 2 - t));
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.028, 12, 12]} />
      <meshBasicMaterial color="#fff4cf" toneMapped={false} />
    </mesh>
  );
}

function Cable() {
  const geo = useMemo(() => {
    const [x, z] = toWorld(JACK.u, JACK.v);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x + 0.05, 0.1, z),
      new THREE.Vector3(x + 0.45, 0.12, z + 0.05),
      new THREE.Vector3(x + 0.9, -0.15, z + 0.35),
      new THREE.Vector3(x + 1.4, -0.45, z + 0.9),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.045, 12, false);
  }, []);
  const [x, z] = toWorld(JACK.u, JACK.v);
  return (
    <group>
      <mesh position={[x - 0.02, 0.1, z]} castShadow>
        <boxGeometry args={[0.18, 0.1, 0.26]} />
        <meshStandardMaterial color="#9aa3ad" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial color="#2a2f36" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Parts() {
  // A few decorative SMD capacitors and a crystal near SEACURE.
  const caps: [number, number][] = [
    [1680, 520],
    [1680, 860],
    [1800, 520],
    [1800, 860],
    [800, 1260],
    [880, 1260],
  ];
  return (
    <group>
      {caps.map(([u, v]) => {
        const [x, z] = toWorld(u, v);
        return (
          <group key={`${u}-${v}`} position={[x, 0.085, z]}>
            <mesh castShadow>
              <boxGeometry args={[0.12, 0.05, 0.06]} />
              <meshStandardMaterial color="#c9b58c" roughness={0.6} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[toWorld(1740, 690)[0], 0.1, toWorld(1740, 690)[1]]} castShadow>
        <boxGeometry args={[0.28, 0.08, 0.12]} />
        <meshStandardMaterial color="#c4c9cf" metalness={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Board({ chips, onHover, hovered, onOpen }: { chips: SceneChip[]; onHover: (s: string | null) => void; hovered: string | null; onOpen: (s: string) => void }) {
  const tex = useBoardTexture(chips);
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame(({ clock }, dt) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    const rx = -0.05 + pointer.y * 0.14 + Math.sin(t * 0.4) * 0.02;
    const rz = -pointer.x * 0.12;
    const ry = -0.08 + pointer.x * 0.16 + Math.sin(t * 0.25) * 0.03;
    const k = Math.min(1, dt * 3);
    group.current.rotation.x += (rx - group.current.rotation.x) * k;
    group.current.rotation.y += (ry - group.current.rotation.y) * k;
    group.current.rotation.z += (rz - group.current.rotation.z) * k;
  });
  return (
    <group ref={group}>
      <RoundedBox args={[BW / PX, 0.12, BH / PX]} radius={0.06} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#0c3026" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.0605, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[BW / PX - 0.04, BH / PX - 0.04]} />
        <meshStandardMaterial map={tex} roughness={0.55} metalness={0.05} />
      </mesh>
      {chips.map((c) => (
        <Chip key={c.slug} chip={c} hovered={hovered === c.slug} onHover={onHover} onOpen={onOpen} />
      ))}
      {chips.flatMap((c) => {
        const s = SLOTS[c.ref];
        if (!s) return [];
        const lit = hovered === c.slug;
        return chipTraces(s).map((tr, k) => <Pulse key={`${c.slug}-${k}`} pts={tr} speed={lit ? 1.6 : 0.55} phase={k * 0.7} />);
      })}
      <Pulse pts={BRIDGE_TRACE} speed={0.9} />
      <Parts />
      <Cable />
    </group>
  );
}

export default function PcbScene({ chips, onHoverChange }: { chips: SceneChip[]; onHoverChange?: (slug: string | null) => void }) {
  const router = useRouter();
  const wrap = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);

  // Stop rendering while the hero is off screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hover = (slug: string | null) => {
    setHovered(slug);
    onHoverChange?.(slug);
  };

  return (
    <div ref={wrap} className="h-full w-full" aria-hidden="true">
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        dpr={[1, 1.75]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 4.5, 5.3], fov: 33 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => camera.lookAt(0.1, -0.25, 0.15)}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 6, 3]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-4, 3, -2]} intensity={0.45} color="#ffe9c4" />
        <Board chips={chips} hovered={hovered} onHover={hover} onOpen={(slug) => router.push(`/projects/${slug}`)} />
        <ContactShadows position={[0, -0.42, 0]} opacity={0.22} scale={6} blur={2.8} far={1.6} resolution={512} color="#3b2f1c" />
      </Canvas>
    </div>
  );
}
