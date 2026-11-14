import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import logo from './assets/klab-logo.png';
import CookieConsent from './CookieConsent';
import { CONSENT_KEY, readConsent, readTheme } from './consent';
import type { Consent } from './consent';
import LegalPage from './LegalPage';
import { getLegalPage, legalLinks } from './legal-links';

// --- Components: Icons ---

const Github = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Mail = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ArrowRight = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const DiscordIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7l-4 4v-4H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h13z" />
    <circle cx="8" cy="12" r="1" fill="currentColor" />
    <circle cx="16" cy="12" r="1" fill="currentColor" />
  </svg>
);

const Menu = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const X = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const Sun = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const Moon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const Monitor = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <line x1="8" x2="16" y1="21" y2="21" />
    <line x1="12" x2="12" y1="17" y2="21" />
  </svg>
);


// --- Diagram primitives ----------------------------------------------------
// A small kit of monochrome SVG building blocks shared by every architecture
// diagram. `active` (driven by scroll-into-view) gates the draw-on + flow so
// each schematic traces itself as the section enters the viewport.

// A connecting wire: the static line draws itself in, then a dashed "current"
// overlay switches on to show live data flow along the same path.
function Wire({ d, active, delay = 0, faint = false }: {
  d: string; active: boolean; delay?: number; faint?: boolean;
}) {
  return (
    <>
      <motion.path
        d={d}
        className={`dgm-wire${faint ? ' dgm-faint' : ''}`}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: active ? 1 : 0 }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      {!faint && (
        <path
          d={d}
          className={`dgm-flow${active ? ' on' : ''}`}
          style={{ transitionDelay: active ? `${delay + 0.9}s` : '0s' }}
        />
      )}
    </>
  );
}

// A vector shape (diamond, hex, cylinder side) that strokes itself in.
function Shape({ d, active, delay = 0, className = 'dgm-node' }: {
  d: string; active: boolean; delay?: number; className?: string;
}) {
  return (
    <motion.path
      d={d}
      className={className}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: active ? 1 : 0 }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

// A travelling payload that rides a path. Square = raw data, circle = resolved.
// Rendered only while active so flow restarts (and visibly intensifies) on
// each scroll-into-view.
function Packet({ path, dur, begin = 0, active, soft = false, r = 6, square = false }: {
  path: string; dur: number; begin?: number; active: boolean;
  soft?: boolean; r?: number; square?: boolean;
}) {
  if (!active) return null;
  const cls = `${soft ? 'dgm-packet-soft' : 'dgm-packet'} dgm-glow`;
  const anim = (
    <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} />
  );
  return square
    ? <rect x={-r} y={-r} width={r * 2} height={r * 2} className={cls}>{anim}</rect>
    : <circle r={r} className={cls}>{anim}</circle>;
}

// A node panel (solid-filled so wires read as "behind" it). Children sit on top.
function Node({ x, y, w, h, active = false, faint = false, rx = 10, children }: {
  x: number; y: number; w: number; h: number;
  active?: boolean; faint?: boolean; rx?: number; children?: ReactNode;
}) {
  return (
    <g>
      <rect
        x={x} y={y} width={w} height={h} rx={rx}
        className={`dgm-node-fill${active ? ' dgm-node-active' : ''}${faint ? ' dgm-faint' : ''}`}
      />
      {children}
    </g>
  );
}

// Opacity fade-in wrapper for node clusters; optional float class on the inner
// group keeps elements gently alive without fighting the fade transform.
function FadeG({ active, delay = 0, className, children }: {
  active: boolean; delay?: number; className?: string; children?: ReactNode;
}) {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <g className={className}>{children}</g>
    </motion.g>
  );
}

// The schematic chrome: grid canvas, corner brackets, fig caption + concept tag,
// and a flow legend — framing each illustration as a deliberate diagram.
function DiagramFrame({ figId, title, tag, legend, children }: {
  figId: string; title: string; tag: string; legend: string; children: ReactNode;
}) {
  return (
    <div className="diagram-frame">
      <div className="diagram-grid" />
      <span className="dgm-corner tl" />
      <span className="dgm-corner tr" />
      <span className="dgm-corner bl" />
      <span className="dgm-corner br" />
      <div className="dgm-chrome-top">
        <span className="dgm-cap"><span className="dgm-dot" />{figId} — {title}</span>
        <span className="dgm-tag">{tag}</span>
      </div>
      <div className="diagram-canvas">{children}</div>
      <div className="dgm-chrome-bottom">
        <span className="dgm-legend">{legend}</span>
      </div>
    </div>
  );
}

// --- Diagram 01: Saravapos -------------------------------------------------
// Worldview-aware translation. Input text + two persona profiles (source/target)
// converge on a translation engine backed by swappable LLM adapters; the payload
// enters as raw data (square) and leaves reframed (circle) — facts preserved,
// framing adapted.
const SaravaposIllustration = () => {
  const ref = useRef<SVGSVGElement>(null);
  const a = useInView(ref, { amount: 0.35, margin: '0px 0px -8% 0px' });

  const IN = 'M222,360 L378,360';
  const OUT = 'M622,360 L778,360';
  const SRC = 'M390,158 C396,250 416,272 446,308';
  const TGT = 'M650,158 C644,250 584,272 554,308';
  const PROV = 'M500,460 C470,512 384,520 330,560';
  const PROV_O = 'M500,460 L500,560';
  const PROV_L = 'M500,460 C560,512 642,524 670,560';

  return (
    <svg ref={ref} viewBox="0 0 1000 720" xmlns="http://www.w3.org/2000/svg">
      {/* connections */}
      <Wire d={SRC} active={a} delay={0.45} />
      <Wire d={TGT} active={a} delay={0.55} />
      <Wire d={IN} active={a} delay={0.2} />
      <Wire d={OUT} active={a} delay={1.05} />
      <Wire d={PROV} active={a} delay={0.75} />
      <Wire d={PROV_O} active={a} delay={0.8} faint />
      <Wire d={PROV_L} active={a} delay={0.8} faint />

      {/* engine core */}
      <Shape d="M500,258 L622,360 L500,462 L378,360 Z" active={a} delay={0.35} className="dgm-node dgm-node-active" />
      <Shape d="M500,308 L562,360 L500,412 L438,360 Z" active={a} delay={0.6} />
      <FadeG active={a} delay={1}>
        <circle cx="500" cy="360" r="11" className="dgm-accent dgm-pulse" />
        <circle cx="500" cy="360" r="11" className="dgm-glow" fill="none" stroke="#fafafa" strokeWidth="1.5" />
      </FadeG>

      {/* analogy-mapping annotation (chess -> F1) */}
      <FadeG active={a} delay={1.2}>
        <text x="500" y="214" textAnchor="middle" className="dgm-sub dgm-pulse">e4 ↦ DRS · gambit ↦ undercut</text>
      </FadeG>

      {/* input / output */}
      <FadeG active={a} delay={0.15}>
        <Node x={72} y={320} w={150} h={80}>
          <text x="147" y="354" textAnchor="middle" className="dgm-label">input</text>
          <text x="147" y="380" textAnchor="middle" className="dgm-sub">text · stdin</text>
        </Node>
      </FadeG>
      <FadeG active={a} delay={1.15}>
        <Node x={778} y={320} w={150} h={80} active>
          <text x="853" y="354" textAnchor="middle" className="dgm-label">adapted</text>
          <text x="853" y="380" textAnchor="middle" className="dgm-sub">output</text>
        </Node>
        <text x="853" y="430" textAnchor="middle" className="dgm-sub dim">facts preserved ·</text>
        <text x="853" y="452" textAnchor="middle" className="dgm-sub dim">framing adapted</text>
      </FadeG>

      {/* persona profiles */}
      <FadeG active={a} delay={0.35} className="dgm-float">
        <Node x={300} y={60} w={180} h={96}>
          <text x="390" y="92" textAnchor="middle" className="dgm-label">source</text>
          <text x="390" y="116" textAnchor="middle" className="dgm-sub">chess expert</text>
          <line x1="328" y1="134" x2="452" y2="134" className="dgm-wire" />
          <line x1="328" y1="144" x2="416" y2="144" className="dgm-wire dgm-faint" />
        </Node>
      </FadeG>
      <FadeG active={a} delay={0.45} className="dgm-float-2">
        <Node x={560} y={60} w={180} h={96}>
          <text x="650" y="92" textAnchor="middle" className="dgm-label">target</text>
          <text x="650" y="116" textAnchor="middle" className="dgm-sub">f1 fan</text>
          <line x1="588" y1="134" x2="712" y2="134" className="dgm-wire" />
          <line x1="588" y1="144" x2="676" y2="144" className="dgm-wire dgm-faint" />
        </Node>
      </FadeG>

      {/* engine label */}
      <FadeG active={a} delay={0.7}>
        <text x="500" y="502" textAnchor="middle" className="dgm-label">translation engine</text>
      </FadeG>

      {/* LLM adapters */}
      <FadeG active={a} delay={0.8} className="dgm-float-3">
        <Node x={250} y={560} w={160} h={62} active>
          <text x="330" y="589" textAnchor="middle" className="dgm-label">anthropic</text>
          <text x="330" y="610" textAnchor="middle" className="dgm-sub">sonnet 4.6</text>
        </Node>
        <Node x={420} y={560} w={160} h={62} faint>
          <text x="500" y="589" textAnchor="middle" className="dgm-label dim">openai</text>
          <text x="500" y="610" textAnchor="middle" className="dgm-sub dim">gpt-4o</text>
        </Node>
        <Node x={590} y={560} w={160} h={62} faint>
          <text x="670" y="589" textAnchor="middle" className="dgm-label dim">ollama</text>
          <text x="670" y="610" textAnchor="middle" className="dgm-sub dim">local</text>
        </Node>
      </FadeG>

      {/* payload: raw square in, reframed circle out */}
      <Packet path={IN} dur={2.2} active={a} square />
      <Packet path={SRC} dur={3} begin={0.4} active={a} soft r={5} />
      <Packet path={TGT} dur={3} begin={0.9} active={a} soft r={5} />
      <Packet path={PROV} dur={2.4} begin={0.6} active={a} soft r={5} />
      <Packet path={OUT} dur={2.2} begin={1.2} active={a} />
    </svg>
  );
};

// --- Diagram 02: Margana ---------------------------------------------------
// Network-neutral multiplexing. Discord (relay/ws) + Matrix (direct/E2EE) — and
// a ghosted third adapter to show extensibility — fan their events onto one
// unified network.Event bus consumed by a live Bubble Tea TUI, persisted to SQLite.
const MarganaIllustration = () => {
  const ref = useRef<SVGSVGElement>(null);
  const a = useInView(ref, { amount: 0.35, margin: '0px 0px -8% 0px' });

  const D2B = 'M270,196 C330,196 356,214 408,214';
  const M2B = 'M270,360 L408,360';
  const I2B = 'M270,524 C330,524 356,508 408,508';
  const BUS = 'M440,170 L440,560';
  const B2T = 'M472,360 L606,360';
  const B2S = 'M440,580 L440,624';

  return (
    <svg ref={ref} viewBox="0 0 1000 720" xmlns="http://www.w3.org/2000/svg">
      {/* connections */}
      <Wire d={D2B} active={a} delay={0.4} />
      <Wire d={M2B} active={a} delay={0.5} />
      <Wire d={I2B} active={a} delay={0.6} faint />
      <Wire d={B2T} active={a} delay={0.95} />
      <Wire d={B2S} active={a} delay={1.1} faint />

      {/* event bus spine */}
      <Shape d="M408,170 a32,20 0 0 1 64,0 L472,560 a32,20 0 0 1 -64,0 Z" active={a} delay={0.7} className="dgm-node dgm-node-active" />
      <path d={BUS} className={`dgm-flow${a ? ' on' : ''}`} style={{ transitionDelay: a ? '1.4s' : '0s' }} />
      <FadeG active={a} delay={0.7}>
        <text x="440" y="146" textAnchor="middle" className="dgm-label">event bus</text>
        <text x="440" y="602" textAnchor="middle" className="dgm-sub">network.Event</text>
      </FadeG>

      {/* source adapters */}
      <FadeG active={a} delay={0.3} className="dgm-float">
        <Node x={60} y={150} w={210} h={92}>
          <text x="165" y="186" textAnchor="middle" className="dgm-label">discord</text>
          <text x="165" y="212" textAnchor="middle" className="dgm-sub">relay · ws</text>
        </Node>
      </FadeG>
      <FadeG active={a} delay={0.4} className="dgm-float-2">
        <Node x={60} y={314} w={210} h={92}>
          <text x="152" y="350" textAnchor="middle" className="dgm-label">matrix</text>
          <text x="152" y="376" textAnchor="middle" className="dgm-sub">direct · e2ee</text>
          {/* tiny padlock denoting end-to-end encryption */}
          <rect x="222" y="346" width="18" height="14" rx="2" className="dgm-node" />
          <path d="M225,346 v-4 a6,6 0 0 1 12,0 v4" className="dgm-wire" />
        </Node>
      </FadeG>
      <FadeG active={a} delay={0.5} className="dgm-float-3">
        <Node x={60} y={478} w={210} h={92} faint>
          <text x="165" y="514" textAnchor="middle" className="dgm-label dim">irc</text>
          <text x="165" y="540" textAnchor="middle" className="dgm-sub dim">pluggable · soon</text>
        </Node>
      </FadeG>

      {/* terminal TUI — the consumer */}
      <FadeG active={a} delay={0.95}>
        <Node x={606} y={150} w={336} h={420} active rx={12}>
          {/* title bar */}
          <line x1="606" y1="192" x2="942" y2="192" className="dgm-wire" />
          <circle cx="628" cy="171" r="4" className="dgm-node" />
          <circle cx="648" cy="171" r="4" className="dgm-node" />
          <circle cx="668" cy="171" r="4" className="dgm-node" />
          <text x="930" y="177" textAnchor="end" className="dgm-sub">margana · tui</text>
          {/* channel-list divider */}
          <line x1="690" y1="192" x2="690" y2="570" className="dgm-wire dgm-faint" />
          <line x1="636" y1="230" x2="674" y2="230" className="dgm-wire dgm-faint" />
          <line x1="636" y1="258" x2="674" y2="258" className="dgm-wire dgm-faint" />
          <line x1="636" y1="286" x2="674" y2="286" className="dgm-wire dgm-faint" />
          {/* message lines */}
          <line x1="712" y1="232" x2="900" y2="232" className="dgm-wire" />
          <line x1="712" y1="266" x2="858" y2="266" className="dgm-wire dgm-faint" />
          <line x1="712" y1="300" x2="912" y2="300" className="dgm-wire" />
          <line x1="712" y1="334" x2="824" y2="334" className="dgm-wire dgm-faint" />
          {/* live "typing" line */}
          <rect x="712" y="430" width="176" height="7" rx="3.5" className="dgm-accent dgm-type" />
          {/* prompt + blinking cursor */}
          <text x="712" y="528" className="dgm-sub">&gt;</text>
          <rect x="732" y="514" width="13" height="20" className="dgm-accent dgm-blink" />
        </Node>
      </FadeG>

      {/* SQLite store */}
      <FadeG active={a} delay={1.1}>
        <ellipse cx="440" cy="624" rx="42" ry="11" className="dgm-node" />
        <path d="M398,624 v34 a42,11 0 0 0 84,0 v-34" className="dgm-node" />
        <text x="440" y="700" textAnchor="middle" className="dgm-sub">sqlite · fts5</text>
      </FadeG>

      {/* tagged events flowing into the unified stream */}
      <Packet path={D2B} dur={2.4} active={a} square r={6} />
      <Packet path={M2B} dur={2.6} begin={0.7} active={a} square r={6} />
      <Packet path={I2B} dur={3.2} begin={1.4} active={a} soft square r={5} />
      <Packet path={BUS} dur={2.8} begin={0.5} active={a} />
      <Packet path={BUS} dur={2.8} begin={1.9} active={a} />
      <Packet path={B2T} dur={1.8} begin={1} active={a} />
    </svg>
  );
};

// --- Diagram 03: Arthaive --------------------------------------------------
// Source-backed funding pipeline. RSS sources -> crawl -> Claude extraction ->
// entity resolve/dedup -> a confidence gate (>= 0.80) that routes records to the
// verified DB or the review queue. A provenance arc links every verified record
// back to its original source.
const ArthaiveIllustration = () => {
  const ref = useRef<SVGSVGElement>(null);
  const a = useInView(ref, { amount: 0.35, margin: '0px 0px -8% 0px' });

  const S2C = 'M186,400 L214,400';
  const C2E = 'M336,400 L374,400';
  const E2R = 'M516,400 L554,400';
  const R2G = 'M696,400 L742,400';
  const PASS = 'M792,342 C792,292 836,254 866,254';
  const FAIL = 'M792,458 C792,500 838,520 876,520';
  const AUDIT = 'M866,197 C866,96 111,96 111,332';

  return (
    <svg ref={ref} viewBox="0 0 1000 720" xmlns="http://www.w3.org/2000/svg">
      {/* provenance arc — drawn behind everything */}
      <Wire d={AUDIT} active={a} delay={1.3} faint />
      <FadeG active={a} delay={1.6}>
        <text x="488" y="86" textAnchor="middle" className="dgm-sub dim">source-linked · every record</text>
      </FadeG>

      {/* pipeline connections */}
      <Wire d={S2C} active={a} delay={0.25} />
      <Wire d={C2E} active={a} delay={0.4} />
      <Wire d={E2R} active={a} delay={0.55} />
      <Wire d={R2G} active={a} delay={0.7} />
      <Wire d={PASS} active={a} delay={0.95} />
      <Wire d={FAIL} active={a} delay={1.05} faint />

      {/* sources */}
      <FadeG active={a} delay={0.2} className="dgm-float">
        <Node x={36} y={332} w={150} h={136}>
          <text x="111" y="372" textAnchor="middle" className="dgm-label">sources</text>
          <text x="111" y="406" textAnchor="middle" className="dgm-sub">entrackr</text>
          <text x="111" y="430" textAnchor="middle" className="dgm-sub">inc42</text>
          <text x="111" y="454" textAnchor="middle" className="dgm-sub">yourstory</text>
        </Node>
      </FadeG>

      {/* crawl */}
      <FadeG active={a} delay={0.35}>
        <Node x={214} y={360} w={122} h={80}>
          <text x="275" y="396" textAnchor="middle" className="dgm-label">crawl</text>
          <text x="275" y="418" textAnchor="middle" className="dgm-sub">rss</text>
        </Node>
      </FadeG>

      {/* extract */}
      <FadeG active={a} delay={0.5}>
        <Node x={374} y={360} w={142} h={80}>
          <text x="445" y="392" textAnchor="middle" className="dgm-label">extract</text>
          <text x="445" y="416" textAnchor="middle" className="dgm-sub">claude · {'{ }'}</text>
        </Node>
      </FadeG>

      {/* resolve + dedup */}
      <FadeG active={a} delay={0.65}>
        <Node x={554} y={360} w={142} h={80}>
          <text x="625" y="392" textAnchor="middle" className="dgm-label">resolve</text>
          <text x="625" y="416" textAnchor="middle" className="dgm-sub">fuzzy · dedup</text>
        </Node>
      </FadeG>

      {/* confidence gate */}
      <FadeG active={a} delay={0.85}>
        <Shape d="M792,342 L842,400 L792,458 L742,400 Z" active={a} delay={0.85} className="dgm-node dgm-node-active" />
        <text x="792" y="326" textAnchor="middle" className="dgm-sub">confidence</text>
        <text x="792" y="408" textAnchor="middle" className="dgm-sub dgm-accent">≥0.80</text>
      </FadeG>

      {/* verified DB (pass) */}
      <FadeG active={a} delay={1}>
        <ellipse cx="866" cy="210" rx="54" ry="13" className="dgm-node dgm-node-active" />
        <path d="M812,210 v44 a54,13 0 0 0 108,0 v-44" className="dgm-node dgm-node-active" />
        <text x="866" y="218" textAnchor="middle" className="dgm-label">verified</text>
        <text x="866" y="290" textAnchor="middle" className="dgm-sub">supabase · api ↗</text>
      </FadeG>

      {/* review queue (fail) */}
      <FadeG active={a} delay={1.1}>
        <Node x={806} y={520} w={150} h={70} faint>
          <text x="881" y="556" textAnchor="middle" className="dgm-label dim">review</text>
          <text x="881" y="578" textAnchor="middle" className="dgm-sub dim">queue</text>
        </Node>
      </FadeG>

      {/* article payloads flow the pipeline, split at the gate, loop back as provenance */}
      <Packet path={S2C} dur={1.6} active={a} square r={5} />
      <Packet path={C2E} dur={1.6} begin={0.3} active={a} square r={5} />
      <Packet path={E2R} dur={1.6} begin={0.6} active={a} square r={5} />
      <Packet path={R2G} dur={1.4} begin={0.9} active={a} square r={5} />
      <Packet path={PASS} dur={2} begin={0.4} active={a} />
      <Packet path={PASS} dur={2} begin={1.4} active={a} />
      <Packet path={FAIL} dur={3.4} begin={1.2} active={a} soft r={5} />
      <Packet path={AUDIT} dur={6} begin={1} active={a} soft r={5} />
    </svg>
  );
};

// --- Data ---

const projects = [
  {
    id: "01",
    title: "Saravapos",
    tagline: "An open protocol for worldview-aware communication.",
    description: "Saravapos translates ideas between different mental models while preserving factual meaning. It adapts explanations to match a person's expertise, analogies, and cognitive style.",
    highlights: ["Protocol-first architecture", "Portable YAML persona profiles", "Multi-provider LLM support", "Local-first ownership"],
    tech: ["TypeScript", "Node.js", "Anthropic", "Ollama"],
    status: "Alpha",
    github: "https://github.com/Kunthive-Labs/saravapos",
    diagramId: "FIG.01",
    diagramTitle: "Translation Pipeline",
    diagramTag: "worldview-aware",
    diagramLegend: "■ raw  ● reframed  ⋯ live flow",
    illustration: <SaravaposIllustration />
  },
  {
    id: "02",
    title: "Margana",
    tagline: "Terminal-native multi-network realtime chat.",
    description: "Margana unifies multiple communication networks into a single terminal experience. Users interact through one consistent TUI while adapters handle Discord and Matrix.",
    highlights: ["Unified event stream architecture", "Matrix direct integration", "Terminal-first UX", "Pluggable network adapters"],
    tech: ["Go", "Bubble Tea", "Matrix", "Discord"],
    status: "Active Development",
    github: "https://github.com/Kunthive-Labs/margana",
    diagramId: "FIG.02",
    diagramTitle: "Event Multiplexer",
    diagramTag: "network-neutral",
    diagramLegend: "■ event  ⋯ unified stream",
    illustration: <MarganaIllustration />
  },
  {
    id: "03",
    title: "Arthaive",
    tagline: "India's open startup funding intelligence platform.",
    description: "Arthaive is a free, source-backed platform tracking startup funding across India. Every funding record is verified, structured, and linked to original sources.",
    highlights: ["1,600+ verified funding records", "Startup and investor intelligence", "Public REST API", "AI-powered trend summaries"],
    tech: ["Next.js", "TypeScript", "Supabase", "Python"],
    status: "Live",
    github: "https://github.com/Kunthive-Labs/arthaive",
    diagramId: "FIG.03",
    diagramTitle: "Verification Pipeline",
    diagramTag: "source-backed",
    diagramLegend: "■ record  ◇ gate  ⋯ provenance",
    illustration: <ArthaiveIllustration />
  }
];

// --- Animation Variants ---

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

const sectionFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
  }
};

const navFade: Variants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.2, ease: [0.21, 0.45, 0.32, 0.9] }
  }
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.15 } }
};

// --- Main Component ---

function App() {
  const legalPage = getLegalPage();
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [consent, setConsent] = useState(readConsent);
  const [isConsentOpen, setIsConsentOpen] = useState(() => readConsent() === null);
  const [theme, setTheme] = useState(readTheme);
  const consentTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (legalPage) {
      document.title = `${legalPage.title} | Kunthive Labs`;
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://labs.kunthive.in${legalPage.href}`);
      document.querySelector('meta[name="description"]')?.setAttribute('content', `${legalPage.title} for the Kunthive Labs website. Contact labs@kunthive.in with questions.`);
    }
  }, [legalPage]);

  const chooseConsent = (choice: Consent) => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Keep the choice for this visit when browser storage is unavailable.
    }
    setConsent(choice);
    setIsConsentOpen(false);
    if (consent !== null) consentTriggerRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    // Artificial delay to ensure a smooth transition even on fast connections
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && mediaQuery.matches);
      if (isDark) {
        root.classList.add('dark');
        root.style.colorScheme = 'dark';
      } else {
        root.classList.remove('dark');
        root.style.colorScheme = 'light';
      }
    };

    applyTheme();
    try {
      if (consent === 'preferences') localStorage.setItem('theme', theme);
      else localStorage.removeItem('theme');
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }

    if (theme === 'system') {
      mediaQuery.addEventListener('change', applyTheme);
      return () => mediaQuery.removeEventListener('change', applyTheme);
    }
  }, [theme, consent]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  if (legalPage) {
    return (
      <>
        <LegalPage page={legalPage} onCookieSettings={() => setIsConsentOpen(true)} onToggleTheme={() => setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark')} />
        {isConsentOpen && <CookieConsent onChoose={chooseConsent} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] selection:bg-[var(--text-primary)] selection:text-[var(--bg)] font-inter transition-colors duration-300">

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)] transition-colors duration-300"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-6"
            >
              <img src={logo} alt="Loading" className="h-20 w-auto opacity-80" style={{ filter: 'var(--logo-invert)' }} />
              <div className="h-[1px] w-12 bg-[var(--border-subtle)] overflow-hidden relative">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-[var(--text-primary)] opacity-40"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Navigation */}
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={navFade}
              className="fixed top-0 left-0 w-full z-50 py-2 px-6 bg-[var(--header-bg)] border-b border-[var(--border-subtle)] backdrop-blur-md transition-colors duration-300"
            >
              <div className="container-custom flex justify-between items-center">
                <button onClick={() => scrollTo('home')} className="cursor-pointer hover:opacity-80 transition-opacity flex items-center relative z-[60]">
                  <img src={logo} alt="Kunthive Labs" className="h-16 w-auto" style={{ filter: 'var(--logo-invert)' }} />
                </button>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-12 text-[17px] font-semibold text-[var(--text-secondary)]">
                  <button onClick={() => scrollTo('home')} className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">Home</button>
                  <button onClick={() => scrollTo('labs')} className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">Lab</button>
                  <button onClick={() => scrollTo('collaborate')} className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">Collaborate</button>
                  
                  {/* Theme Switcher Segmented Controller */}
                  <div className="flex items-center gap-0.5 ml-4">
                    {(['system', 'light', 'dark'] as const).map((t) => {
                      const isActive = theme === t;
                      const Icon = t === 'light' ? Sun : t === 'dark' ? Moon : Monitor;
                      return (
                        <button
                          key={t}
                          onClick={() => setTheme(t)}
                          className={`relative w-10 h-10 flex items-center justify-center transition-colors cursor-pointer rounded-none z-10 ${
                            isActive
                              ? 'text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                          title={`${t.charAt(0).toUpperCase() + t.slice(1)} Mode`}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="activeTheme"
                              className="absolute inset-0 bg-[var(--theme-active-bg)] rounded-none -z-10"
                              transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            />
                          )}
                          <Icon size={20} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="md:hidden relative z-[60] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Toggle Menu"
                >
                  {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
              </div>

              {/* Mobile Menu Overlay */}
              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-50 bg-[var(--bg)] flex flex-col items-center justify-center gap-8 md:hidden"
                  >
                    <button
                      onClick={() => scrollTo('home')}
                      className="text-4xl font-bold hover:text-[var(--text-secondary)] transition-colors"
                    >
                      Home
                    </button>
                    <button
                      onClick={() => scrollTo('labs')}
                      className="text-4xl font-bold hover:text-[var(--text-secondary)] transition-colors"
                    >
                      Lab
                    </button>
                    <button
                      onClick={() => scrollTo('collaborate')}
                      className="text-4xl font-bold hover:text-[var(--text-secondary)] transition-colors"
                    >
                      Collaborate
                    </button>

                    {/* Mobile Theme Switcher */}
                    <div className="flex items-center gap-0.5 mt-8">
                      {(['system', 'light', 'dark'] as const).map((t) => {
                        const isActive = theme === t;
                        const Icon = t === 'light' ? Sun : t === 'dark' ? Moon : Monitor;
                        return (
                          <button
                            key={t}
                            onClick={() => setTheme(t)}
                            className={`relative px-4 py-2.5 flex items-center gap-2 font-medium text-sm transition-colors cursor-pointer rounded-none z-10 ${
                              isActive
                                ? 'text-[var(--text-primary)]'
                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {isActive && (
                              <motion.div
                                layoutId="activeMobileTheme"
                                className="absolute inset-0 bg-[var(--theme-active-bg)] rounded-none -z-10"
                                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                              />
                            )}
                            <Icon size={18} />
                            <span className="capitalize text-xs">{t}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex gap-8 mt-8">
                      <a href="https://github.com/kunthive-Labs" target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                        <Github size={24} />
                      </a>
                      <a href="mailto:labs@kunthive.in" target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                        <Mail size={24} />
                      </a>
                      <a href="https://discord.gg/kunthive" target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                        <DiscordIcon size={24} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.nav>

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex flex-col justify-center pt-32 pb-24">
              <div className="container-custom">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={stagger}
                  className="space-y-10 text-center md:text-left flex flex-col items-center md:items-start"
                >
                  <motion.h1
                    variants={fadeIn}
                    className="hero-heading font-bold text-[var(--text-primary)] max-w-[1100px] tracking-[-0.04em]"
                  >
                    Building the future of intelligent software.
                  </motion.h1>

                  <motion.p
                    variants={fadeIn}
                    className="text-xl md:text-2xl text-[var(--text-secondary)] font-normal leading-relaxed max-w-[720px]"
                  >
                    Kunthive Labs is an AI research and product collective. We build high-performance systems that bridge the gap between neural reasoning and symbolic logic.
                  </motion.p>
                </motion.div>
              </div>
            </section>

            {/* Projects Section */}
            <section id="labs" className="section-border">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  id={project.title.toLowerCase()}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                  variants={sectionFade}
                  className="section-border first:border-t-0 py-[100px] md:py-[120px]"
                >
                  <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-center">

                      {/* Left Column */}
                      <motion.div
                        variants={stagger}
                        className="space-y-10 flex flex-col items-center lg:items-start text-center lg:text-left"
                      >
                        <motion.div variants={fadeIn} className="flex items-center gap-4 text-xs font-medium tracking-[0.2em] text-[var(--text-muted)] uppercase">
                          <span>{project.id}</span>
                          <div className="w-1 h-1 bg-[var(--border-subtle)] rounded-full" />
                          <span>{project.status}</span>
                        </motion.div>

                        <div className="space-y-6 flex flex-col items-center lg:items-start">
                          <div className="space-y-2">
                            <motion.h3 variants={fadeIn} className="text-3xl md:text-4xl font-semibold tracking-tight">{project.title}</motion.h3>
                            <motion.p variants={fadeIn} className="text-sm text-[var(--text-muted)] font-medium uppercase tracking-wider">{project.tagline}</motion.p>
                          </div>

                          <motion.p variants={fadeIn} className="text-lg text-[var(--text-secondary)] leading-relaxed font-normal max-w-[540px]">
                            {project.description}
                          </motion.p>

                          <motion.ul variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-[var(--text-soft)] text-left">
                            {project.highlights.map((highlight, index) => (
                              <motion.li key={index} variants={fadeIn} className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-[var(--text-muted)] rounded-full" />
                                {highlight}
                              </motion.li>
                            ))}
                          </motion.ul>
                        </div>

                        <motion.div variants={fadeIn} className="pt-4">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 text-sm font-medium text-[var(--text-primary)] transition-all"
                          >
                            <Github size={18} className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors" />
                            <span className="link-underline">View Project</span>
                            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                          </a>
                        </motion.div>
                      </motion.div>

                      {/* Right Column: Architecture Diagram */}
                      <motion.div
                        variants={fadeIn}
                        className="h-[440px] sm:h-[500px] md:h-[580px] lg:h-[640px] flex items-center justify-center relative group/illustration"
                      >
                        <motion.div
                          whileHover={{ scale: 1.015 }}
                          transition={{ duration: 0.6, ease: [0.21, 0.45, 0.32, 0.9] }}
                          className="relative w-full h-full"
                        >
                          <DiagramFrame
                            figId={project.diagramId}
                            title={project.diagramTitle}
                            tag={project.diagramTag}
                            legend={project.diagramLegend}
                          >
                            {project.illustration}
                          </DiagramFrame>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </section>

            {/* Collaborate Section */}
            <section id="collaborate" className="section-border py-48 md:py-64">
              <div className="container-custom text-center">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, margin: "-100px" }}
                  variants={stagger}
                  className="space-y-16 max-w-[800px] mx-auto"
                >
                  <motion.h2
                    variants={fadeIn}
                    className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)]"
                  >
                    Build with us.
                  </motion.h2>

                  <motion.p
                    variants={fadeIn}
                    className="text-xl md:text-2xl text-[var(--text-secondary)] leading-relaxed font-normal"
                  >
                    We are actively seeking collaborators for open-source AI initiatives, research explorations, and experimental tool development.
                  </motion.p>

                  <motion.div
                    variants={fadeIn}
                    className="flex justify-center gap-12 sm:gap-20 pt-8"
                  >
                    <a
                      href="https://github.com/kunthive-Labs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-300 hover:scale-110"
                      aria-label="GitHub"
                    >
                      <Github size={32} />
                    </a>

                    <a
                      href="mailto:labs@kunthive.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-300 hover:scale-110"
                      aria-label="Email"
                    >
                      <Mail size={32} />
                    </a>

                    <a
                      href="https://discord.gg/kunthive" // Placeholder link
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-300 hover:scale-110"
                      aria-label="Discord"
                    >
                      <DiscordIcon size={32} />
                    </a>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Minimal Footer */}
            <motion.footer
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              variants={fadeIn}
              className="section-border py-12"
            >
              <div className="container-custom site-footer-grid">
                <span className="site-footer-copyright">Kunthive Labs © 2026</span>
                <nav className="site-footer-projects" aria-label="Projects">
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => scrollTo(project.title.toLowerCase())}
                      className="cursor-pointer"
                    >
                      {project.title}
                    </button>
                  ))}
                </nav>
                <nav className="site-footer-legal" aria-label="Legal">
                  {legalLinks.map((link) => <a key={link.href} href={link.href}>{link.title}</a>)}
                  <button
                    ref={consentTriggerRef}
                    type="button"
                    onClick={() => setIsConsentOpen(true)}
                    aria-expanded={isConsentOpen}
                    className="cookie-settings-link"
                  >
                    Cookie settings
                  </button>
                </nav>
                <a className="site-footer-contact" href="mailto:labs@kunthive.in">labs@kunthive.in</a>
              </div>
            </motion.footer>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && isConsentOpen && <CookieConsent onChoose={chooseConsent} />}

    </div>
  );
}

export default App;
