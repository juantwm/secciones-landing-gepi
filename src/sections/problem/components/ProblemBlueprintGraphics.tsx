import { useId } from 'react';

export interface ManifestoGraphicProps {
  readonly cardId: string;
}

export interface PainPointGraphicProps {
  readonly painId: string;
  readonly stepLabel: string;
}

export function ManifestoBlueprintGraphic({ cardId }: ManifestoGraphicProps) {
  const uid = useId().replace(/:/g, '');
  const gridId = `manifesto-grid-${uid}`;

  return (
    <svg
      viewBox="0 0 320 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <pattern
          id={gridId}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.16"
            strokeWidth="0.75"
          />
        </pattern>
      </defs>

      {/* Blueprint canvas */}
      <rect width="320" height="240" fill="rgb(var(--color-surface-deep))" />
      <rect width="320" height="240" fill={`url(#${gridId})`} />

      {/* Outer technical registration frame */}
      <rect
        x="10"
        y="10"
        width="300"
        height="220"
        stroke="rgb(var(--color-accent-cyan))"
        strokeOpacity="0.3"
        strokeWidth="1"
      />
      <path
        d="M 10 24 V 10 H 24 M 296 10 H 310 V 24 M 10 216 V 230 H 24 M 296 230 H 310 V 216"
        stroke="rgb(var(--color-ink-on-blueprint))"
        strokeOpacity="0.7"
        strokeWidth="1.25"
      />

      {cardId === 'manifesto-card-1' && (
        <g>
          {/* Procesos fragmentados: 3 módulos aislados con enlaces rotos */}
          <rect
            x="32"
            y="46"
            width="76"
            height="54"
            rx="3"
            fill="rgb(var(--color-surface-blueprint))"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="1.2"
          />
          <line
            x1="44"
            y1="66"
            x2="94"
            y2="66"
            stroke="rgb(var(--color-accent-cyan))"
            strokeWidth="1.5"
          />
          <line
            x1="44"
            y1="80"
            x2="78"
            y2="80"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />

          <rect
            x="212"
            y="46"
            width="76"
            height="54"
            rx="3"
            fill="rgb(var(--color-surface-blueprint))"
            stroke="rgb(var(--color-accent-cyan))"
            strokeWidth="1.2"
          />
          <line
            x1="224"
            y1="66"
            x2="274"
            y2="66"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="1.5"
          />
          <line
            x1="224"
            y1="80"
            x2="260"
            y2="80"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />

          <rect
            x="116"
            y="142"
            width="88"
            height="54"
            rx="3"
            fill="rgb(var(--color-surface-blueprint))"
            stroke="rgb(var(--color-accent-cyan))"
            strokeWidth="1.2"
          />
          <line
            x1="130"
            y1="162"
            x2="190"
            y2="162"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="1.5"
          />
          <line
            x1="130"
            y1="176"
            x2="174"
            y2="176"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />

          {/* Severed sync vectors */}
          <path
            d="M 108 73 H 146 M 174 73 H 212"
            stroke="rgb(var(--color-accent-cyan))"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <path
            d="M 154 67 L 166 79 M 166 67 L 154 79"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="1.5"
          />
          <path
            d="M 70 100 V 169 H 104 M 250 100 V 169 H 216"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.55"
            strokeDasharray="3 4"
            strokeWidth="1.1"
          />
          <text
            x="24"
            y="32"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="9"
            letterSpacing="1.2"
          >
            MOD-01 // SIN ENLACE
          </text>
        </g>
      )}

      {cardId === 'manifesto-card-2' && (
        <g>
          {/* Planillas paralelas: 3 capas superpuestas desfasadas */}
          <rect
            x="40"
            y="42"
            width="156"
            height="104"
            rx="3"
            fill="rgb(var(--color-surface-carbon))"
            fillOpacity="0.55"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <rect
            x="78"
            y="66"
            width="156"
            height="104"
            rx="3"
            fill="rgb(var(--color-surface-blueprint))"
            stroke="rgb(var(--color-accent-cyan))"
            strokeWidth="1.1"
          />
          <rect
            x="116"
            y="92"
            width="164"
            height="108"
            rx="3"
            fill="rgb(var(--color-surface-deep))"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="1.3"
          />
          {/* Spreadsheet cells inside front sheet */}
          <path
            d="M 116 116 H 280 M 116 142 H 280 M 116 168 H 280 M 168 92 V 200 M 224 92 V 200"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.4"
            strokeWidth="0.9"
          />
          <rect
            x="170"
            y="118"
            width="52"
            height="22"
            fill="rgb(var(--color-accent-cyan))"
            fillOpacity="0.22"
          />
          <text
            x="126"
            y="108"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="0.8"
          >
            V3_FINAL
          </text>
          <text
            x="24"
            y="32"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="9"
            letterSpacing="1.2"
          >
            XLS-DUP // 3 VERSIONES
          </text>
        </g>
      )}

      {cardId === 'manifesto-card-3' && (
        <g>
          {/* Demoras en reportes: señal rezagada + brecha de latencia */}
          <line
            x1="34"
            y1="186"
            x2="286"
            y2="186"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />
          <line
            x1="34"
            y1="62"
            x2="34"
            y2="186"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />
          {/* Target real-time curve */}
          <path
            d="M 34 156 L 86 138 L 136 116 L 188 86 L 240 94 L 284 70"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
            strokeWidth="1.25"
          />
          {/* Lagging reported step line */}
          <path
            d="M 34 166 H 112 V 144 H 196 V 126 H 264"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="1.8"
          />
          <circle
            cx="264"
            cy="126"
            r="4"
            fill="rgb(var(--color-accent-cyan))"
          />
          <line
            x1="264"
            y1="76"
            x2="264"
            y2="122"
            stroke="rgb(var(--color-accent-cyan))"
            strokeDasharray="2 3"
            strokeWidth="1.2"
          />
          <text
            x="24"
            y="32"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="9"
            letterSpacing="1.2"
          >
            REP-LAG // +48H DESFASE
          </text>
        </g>
      )}

      {cardId !== 'manifesto-card-1' &&
        cardId !== 'manifesto-card-2' &&
        cardId !== 'manifesto-card-3' && (
          <g>
            {/* Sistemas desconectados: nodos periféricos sin bus central */}
            <circle
              cx="160"
              cy="126"
              r="22"
              stroke="rgb(var(--color-accent-cyan))"
              strokeDasharray="4 4"
              strokeWidth="1.25"
            />
            <path
              d="M 153 119 L 167 133 M 167 119 L 153 133"
              stroke="rgb(var(--color-ink-on-blueprint))"
              strokeWidth="1.5"
            />
            {[
              { x: 42, y: 52, label: 'ERP' },
              { x: 222, y: 52, label: 'CRM' },
              { x: 42, y: 170, label: 'OPS' },
              { x: 222, y: 170, label: 'FIN' },
            ].map((node) => (
              <g key={node.label}>
                <rect
                  x={node.x}
                  y={node.y}
                  width="56"
                  height="34"
                  rx="3"
                  fill="rgb(var(--color-surface-blueprint))"
                  stroke="rgb(var(--color-ink-on-blueprint))"
                  strokeWidth="1.2"
                />
                <text
                  x={node.x + 28}
                  y={node.y + 21}
                  textAnchor="middle"
                  fill="rgb(var(--color-ink-on-blueprint))"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                  fontWeight="600"
                >
                  {node.label}
                </text>
              </g>
            ))}
            <path
              d="M 98 69 L 132 104 M 222 69 L 188 104 M 98 187 L 132 148 M 222 187 L 188 148"
              stroke="rgb(var(--color-accent-cyan))"
              strokeOpacity="0.55"
              strokeDasharray="3 4"
              strokeWidth="1.15"
            />
            <text
              x="24"
              y="32"
              fill="rgb(var(--color-accent-cyan))"
              fontFamily="var(--font-mono)"
              fontSize="9"
              letterSpacing="1.2"
            >
              BUS-00 // NODOS AISLADOS
            </text>
          </g>
        )}
    </svg>
  );
}

export function PainPointBlueprintGraphic({
  painId,
  stepLabel,
}: PainPointGraphicProps) {
  const uid = useId().replace(/:/g, '');
  const gridId = `pain-grid-${uid}`;
  const hatchId = `pain-hatch-${uid}`;

  return (
    <svg
      viewBox="0 0 640 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <pattern
          id={gridId}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 32 0 L 0 0 0 32"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.14"
            strokeWidth="0.9"
          />
        </pattern>
        <pattern
          id={hatchId}
          width="10"
          height="10"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="10"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Architectural blueprint canvas */}
      <rect width="640" height="480" fill="rgb(var(--color-surface-deep))" />
      <rect width="640" height="480" fill={`url(#${gridId})`} />

      {/* Precision frame & 45-degree chamfered corner accent */}
      <path
        d="M 20 20 H 596 L 620 44 V 460 H 20 Z"
        stroke="rgb(var(--color-accent-cyan))"
        strokeOpacity="0.38"
        strokeWidth="1.15"
      />
      {/* Technical header bar */}
      <line
        x1="20"
        y1="60"
        x2="620"
        y2="60"
        stroke="rgb(var(--color-accent-cyan))"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <text
        x="38"
        y="44"
        fill="rgb(var(--color-accent-cyan))"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fontWeight="600"
        letterSpacing="1.6"
      >
        DIAGNÓSTICO OPERATIVO // {stepLabel}
      </text>

      {painId === 'pain-fragmented-ops' && (
        <g>
          {/* 4 disconnected tool silos with manual copy loops */}
          <text
            x="582"
            y="44"
            textAnchor="end"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="1.2"
          >
            SILOS: 04 · SYNC: MANUAL
          </text>

          {[
            { x: 56, y: 102, code: 'SYS-A', name: 'ERP LEGACY', rows: 3 },
            { x: 374, y: 102, code: 'SYS-B', name: 'PLANILLAS XLS', rows: 3 },
            { x: 56, y: 278, code: 'SYS-C', name: 'CORREO / CHAT', rows: 2 },
            { x: 374, y: 278, code: 'SYS-D', name: 'FACTURACIÓN', rows: 2 },
          ].map((silo) => (
            <g key={silo.code}>
              <rect
                x={silo.x}
                y={silo.y}
                width="210"
                height="112"
                rx="4"
                fill="rgb(var(--color-surface-blueprint))"
                stroke="rgb(var(--color-ink-on-blueprint))"
                strokeOpacity="0.85"
                strokeWidth="1.25"
              />
              <line
                x1={silo.x}
                y1={silo.y + 32}
                x2={silo.x + 210}
                y2={silo.y + 32}
                stroke="rgb(var(--color-accent-cyan))"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <text
                x={silo.x + 14}
                y={silo.y + 21}
                fill="rgb(var(--color-accent-cyan))"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="600"
                letterSpacing="1.1"
              >
                {silo.code} — {silo.name}
              </text>
              <line
                x1={silo.x + 14}
                y1={silo.y + 56}
                x2={silo.x + 178}
                y2={silo.y + 56}
                stroke="rgb(var(--color-ink-on-blueprint))"
                strokeOpacity="0.65"
                strokeWidth="2"
              />
              <line
                x1={silo.x + 14}
                y1={silo.y + 76}
                x2={silo.x + 142}
                y2={silo.y + 76}
                stroke="rgb(var(--color-accent-cyan))"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              {silo.rows > 2 && (
                <line
                  x1={silo.x + 14}
                  y1={silo.y + 94}
                  x2={silo.x + 114}
                  y2={silo.y + 94}
                  stroke="rgb(var(--color-accent-cyan))"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
              )}
            </g>
          ))}

          {/* Broken center hub */}
          <rect
            x="278"
            y="214"
            width="84"
            height="52"
            rx="4"
            fill="rgb(var(--color-surface-carbon))"
            stroke="rgb(var(--color-accent-cyan))"
            strokeDasharray="4 4"
            strokeWidth="1.25"
          />
          <text
            x="320"
            y="237"
            textAnchor="middle"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fontWeight="600"
          >
            3× CARGA
          </text>
          <text
            x="320"
            y="253"
            textAnchor="middle"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="0.8"
          >
            DUPLICADA
          </text>

          {/* Dashed disconnected paths */}
          <path
            d="M 266 158 H 320 V 214 M 374 158 H 320 M 266 334 H 320 V 266 M 374 334 H 320"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.65"
            strokeDasharray="5 5"
            strokeWidth="1.25"
          />
        </g>
      )}

      {painId === 'pain-bottlenecks' && (
        <g>
          {/* Throughput funnel choke point */}
          <text
            x="582"
            y="44"
            textAnchor="end"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="1.2"
          >
            FLUJO: SATURADO · COLA MANUAL
          </text>

          {/* Incoming parallel demand streams */}
          {[126, 174, 222, 270, 318].map((y, idx) => (
            <g key={y}>
              <rect
                x="48"
                y={y - 12}
                width="108"
                height="24"
                rx="3"
                fill="rgb(var(--color-surface-blueprint))"
                stroke="rgb(var(--color-accent-cyan))"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <text
                x="60"
                y={y + 4}
                fill="rgb(var(--color-ink-on-blueprint))"
                fontFamily="var(--font-mono)"
                fontSize="9.5"
              >
                PEDIDO 0{idx + 1}
              </text>
              <path
                d={`M 156 ${y} C 216 ${y}, 228 222, 276 222`}
                stroke="rgb(var(--color-accent-cyan))"
                strokeOpacity="0.7"
                strokeWidth="1.35"
              />
            </g>
          ))}

          {/* Constricted manual gate */}
          <rect
            x="276"
            y="174"
            width="124"
            height="96"
            rx="4"
            fill="rgb(var(--color-surface-carbon))"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="1.5"
          />
          <rect
            x="284"
            y="182"
            width="108"
            height="80"
            fill={`url(#${hatchId})`}
          />
          <text
            x="338"
            y="214"
            textAnchor="middle"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fontWeight="600"
            letterSpacing="1"
          >
            APROBACIÓN
          </text>
          <text
            x="338"
            y="234"
            textAnchor="middle"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="1"
          >
            100% MANUAL
          </text>

          {/* Constricted single trickle output */}
          <path
            d="M 400 222 H 580"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeDasharray="6 6"
            strokeWidth="1.6"
          />
          <rect
            x="456"
            y="196"
            width="126"
            height="52"
            rx="4"
            fill="rgb(var(--color-surface-blueprint))"
            stroke="rgb(var(--color-accent-cyan))"
            strokeWidth="1.2"
          />
          <text
            x="519"
            y="219"
            textAnchor="middle"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fontWeight="600"
          >
            ENTREGA LENTA
          </text>
          <text
            x="519"
            y="236"
            textAnchor="middle"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="9"
          >
            COSTO ↑ ESCALA ↓
          </text>

          {/* Bottom capacity meter */}
          <rect
            x="48"
            y="386"
            width="534"
            height="42"
            rx="3"
            fill="rgb(var(--color-surface-blueprint))"
            fillOpacity="0.45"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <rect
            x="56"
            y="394"
            width="412"
            height="26"
            rx="2"
            fill="rgb(var(--color-accent-cyan))"
            fillOpacity="0.22"
          />
          <text
            x="68"
            y="411"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="1"
          >
            CARGA OPERATIVA EN ESPERA · 78% TIEMPO EN REPROCESO
          </text>
        </g>
      )}

      {painId !== 'pain-fragmented-ops' && painId !== 'pain-bottlenecks' && (
        <g>
          {/* Decisiones sin visibilidad en tiempo real: telemetría fragmentada */}
          <text
            x="582"
            y="44"
            textAnchor="end"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="1.2"
          >
            TELEMETRÍA: CIEGA · T+72H
          </text>

          {/* Telemetry plot frame */}
          <rect
            x="48"
            y="96"
            width="544"
            height="244"
            rx="4"
            fill="rgb(var(--color-surface-blueprint))"
            fillOpacity="0.4"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.4"
            strokeWidth="1.15"
          />

          {/* Blind-spot hatched region */}
          <rect
            x="356"
            y="97"
            width="235"
            height="242"
            fill={`url(#${hatchId})`}
          />
          <line
            x1="356"
            y1="96"
            x2="356"
            y2="340"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeDasharray="4 4"
            strokeWidth="1.25"
          />
          <text
            x="474"
            y="132"
            textAnchor="middle"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fontWeight="600"
            letterSpacing="1.2"
          >
            ZONA SIN DATOS
          </text>
          <text
            x="474"
            y="150"
            textAnchor="middle"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            letterSpacing="1"
          >
            CIERRE DIFERIDO T+72H
          </text>

          {/* Historical trace ending at cutoff */}
          <path
            d="M 64 288 L 116 254 L 168 268 L 222 214 L 278 232 L 356 176"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="2.2"
          />
          <circle
            cx="356"
            cy="176"
            r="5"
            fill="rgb(var(--color-accent-cyan))"
            stroke="rgb(var(--color-surface-deep))"
            strokeWidth="2"
          />

          {/* Unknown projected drift */}
          <path
            d="M 356 176 L 430 226 L 502 204 L 574 282"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.65"
            strokeDasharray="6 6"
            strokeWidth="1.5"
          />

          {/* Bottom KPI cards showing missing live metrics */}
          {[
            { x: 48, label: 'INVENTARIO', value: 'SIN SYNC' },
            { x: 236, label: 'MARGEN REAL', value: 'ESTIMADO' },
            { x: 424, label: 'SLA ENTREGA', value: 'REACTIVO' },
          ].map((metric) => (
            <g key={metric.label}>
              <rect
                x={metric.x}
                y="366"
                width="168"
                height="66"
                rx="4"
                fill="rgb(var(--color-surface-carbon))"
                fillOpacity="0.7"
                stroke="rgb(var(--color-accent-cyan))"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <text
                x={metric.x + 14}
                y="390"
                fill="rgb(var(--color-accent-cyan))"
                fontFamily="var(--font-mono)"
                fontSize="9.5"
                letterSpacing="1.1"
              >
                {metric.label}
              </text>
              <text
                x={metric.x + 14}
                y="416"
                fill="rgb(var(--color-ink-on-blueprint))"
                fontFamily="var(--font-mono)"
                fontSize="13"
                fontWeight="600"
                letterSpacing="0.8"
              >
                {metric.value}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
