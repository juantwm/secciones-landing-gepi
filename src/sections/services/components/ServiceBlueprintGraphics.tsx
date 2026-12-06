import { useId } from 'react';

export interface ServiceBlueprintGraphicProps {
  readonly serviceId: string;
}

export function ServiceBlueprintGraphic({
  serviceId,
}: ServiceBlueprintGraphicProps) {
  const uid = useId().replace(/:/g, '');
  const gridId = `service-grid-${uid}`;

  return (
    <svg
      viewBox="0 0 420 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <pattern
          id={gridId}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 28 0 L 0 0 0 28"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.14"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>

      {/* Structured deep blueprint canvas (never a blank dark box) */}
      <rect width="420" height="520" fill="rgb(var(--color-surface-deep))" />
      <rect width="420" height="520" fill={`url(#${gridId})`} />

      {/* Precision corner registration ticks */}
      <path
        d="M 18 34 V 18 H 34 M 386 18 H 402 V 34 M 18 486 V 502 H 34 M 386 502 H 402 V 486"
        stroke="rgb(var(--color-accent-cyan))"
        strokeOpacity="0.45"
        strokeWidth="1.15"
      />

      {serviceId === 'service-custom-platforms' && (
        <g>
          {/* Modular architecture stack with central core */}
          <text
            x="388"
            y="44"
            textAnchor="end"
            fill="rgb(var(--color-accent-cyan))"
            fillOpacity="0.75"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="1.4"
          >
            ARQ // MOD-01
          </text>

          {/* Vertical architectural spine */}
          <line
            x1="210"
            y1="96"
            x2="210"
            y2="348"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />

          {/* 3 modular layers */}
          {[
            { y: 104, code: 'L-01', title: 'PERMISOS Y ROLES' },
            { y: 178, code: 'L-02', title: 'NÚCLEO OPERATIVO' },
            { y: 252, code: 'L-03', title: 'TRAZABILIDAD Y AUDITORÍA' },
          ].map((layer, idx) => (
            <g key={layer.code}>
              <path
                d={`M 48 ${layer.y} H 358 L 372 ${layer.y + 14} V ${layer.y + 52} H 48 Z`}
                fill={
                  idx === 1
                    ? 'rgb(var(--color-surface-blueprint))'
                    : 'rgb(var(--color-surface-carbon))'
                }
                fillOpacity={idx === 1 ? '0.95' : '0.68'}
                stroke={
                  idx === 1
                    ? 'rgb(var(--color-ink-on-blueprint))'
                    : 'rgb(var(--color-accent-cyan))'
                }
                strokeOpacity={idx === 1 ? '0.95' : '0.5'}
                strokeWidth="1.25"
              />
              <text
                x="64"
                y={layer.y + 22}
                fill="rgb(var(--color-accent-cyan))"
                fontFamily="var(--font-mono)"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="1.2"
              >
                {layer.code}
              </text>
              <text
                x="64"
                y={layer.y + 40}
                fill="rgb(var(--color-ink-on-blueprint))"
                fontFamily="var(--font-mono)"
                fontSize="11"
                fontWeight="500"
                letterSpacing="0.8"
              >
                {layer.title}
              </text>
              {/* Status pin */}
              <rect
                x="336"
                y={layer.y + 22}
                width="16"
                height="16"
                rx="2"
                stroke="rgb(var(--color-accent-cyan))"
                strokeWidth="1"
              />
              <rect
                x="341"
                y={layer.y + 27}
                width="6"
                height="6"
                fill="rgb(var(--color-accent-cyan))"
              />
            </g>
          ))}

          {/* Bottom data bus bar */}
          <rect
            x="48"
            y="328"
            width="324"
            height="28"
            rx="3"
            fill="rgb(var(--color-surface-blueprint))"
            fillOpacity="0.55"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <text
            x="210"
            y="346"
            textAnchor="middle"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            letterSpacing="1.3"
          >
            REGLAS DE NEGOCIO · 100% A MEDIDA
          </text>
        </g>
      )}

      {serviceId === 'service-automation' && (
        <g>
          {/* Bidirectional ERP/CRM integration bus */}
          <text
            x="388"
            y="44"
            textAnchor="end"
            fill="rgb(var(--color-accent-cyan))"
            fillOpacity="0.75"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="1.4"
          >
            SYNC // AUTO-02
          </text>

          {/* Outer orbital bus ring */}
          <rect
            x="76"
            y="128"
            width="268"
            height="196"
            rx="4"
            stroke="rgb(var(--color-accent-cyan))"
            strokeOpacity="0.35"
            strokeDasharray="5 5"
            strokeWidth="1.2"
          />

          {/* Central API orchestration hub */}
          <path
            d="M 154 190 H 254 L 266 202 V 262 H 154 Z"
            fill="rgb(var(--color-surface-blueprint))"
            stroke="rgb(var(--color-ink-on-blueprint))"
            strokeWidth="1.4"
          />
          <text
            x="210"
            y="222"
            textAnchor="middle"
            fill="rgb(var(--color-ink-on-blueprint))"
            fontFamily="var(--font-mono)"
            fontSize="11"
            fontWeight="600"
            letterSpacing="1"
          >
            API BUS
          </text>
          <text
            x="210"
            y="241"
            textAnchor="middle"
            fill="rgb(var(--color-accent-cyan))"
            fontFamily="var(--font-mono)"
            fontSize="9"
            letterSpacing="1"
          >
            BIDIRECCIONAL
          </text>

          {/* 4 connected enterprise endpoints */}
          {[
            { x: 42, y: 106, label: 'ERP', lx: 112, ly: 130, tx: 164, ty: 190 },
            { x: 288, y: 106, label: 'CRM', lx: 288, ly: 130, tx: 256, ty: 190 },
            { x: 42, y: 298, label: 'FACT.', lx: 112, ly: 320, tx: 164, ty: 262 },
            { x: 288, y: 298, label: 'OPS', lx: 288, ly: 320, tx: 256, ty: 262 },
          ].map((node) => (
            <g key={node.label}>
              <line
                x1={node.lx}
                y1={node.ly}
                x2={node.tx}
                y2={node.ty}
                stroke="rgb(var(--color-accent-cyan))"
                strokeWidth="1.35"
              />
              <circle
                cx={node.tx}
                cy={node.ty}
                r="3.5"
                fill="rgb(var(--color-ink-on-blueprint))"
              />
              <rect
                x={node.x}
                y={node.y}
                width="90"
                height="44"
                rx="4"
                fill="rgb(var(--color-surface-carbon))"
                fillOpacity="0.82"
                stroke="rgb(var(--color-accent-cyan))"
                strokeWidth="1.2"
              />
              <text
                x={node.x + 45}
                y={node.y + 26}
                textAnchor="middle"
                fill="rgb(var(--color-ink-on-blueprint))"
                fontFamily="var(--font-mono)"
                fontSize="11"
                fontWeight="600"
                letterSpacing="1"
              >
                {node.label}
              </text>
            </g>
          ))}
        </g>
      )}

      {serviceId !== 'service-custom-platforms' &&
        serviceId !== 'service-automation' && (
          <g>
            {/* Real-time telemetry dashboard & B2B portal blueprint */}
            <text
              x="388"
              y="44"
              textAnchor="end"
              fill="rgb(var(--color-accent-cyan))"
              fillOpacity="0.75"
              fontFamily="var(--font-mono)"
              fontSize="10"
              letterSpacing="1.4"
            >
              KPI // DATA-03
            </text>

            {/* Top executive metric strip */}
            {[
              { x: 46, label: 'SLA', val: '99.4%' },
              { x: 158, label: 'CICLO', val: '-42%' },
              { x: 270, label: 'SYNC', val: 'LIVE' },
            ].map((item) => (
              <g key={item.label}>
                <rect
                  x={item.x}
                  y="100"
                  width="104"
                  height="60"
                  rx="4"
                  fill="rgb(var(--color-surface-carbon))"
                  fillOpacity="0.75"
                  stroke="rgb(var(--color-accent-cyan))"
                  strokeOpacity="0.5"
                  strokeWidth="1.1"
                />
                <text
                  x={item.x + 12}
                  y="121"
                  fill="rgb(var(--color-accent-cyan))"
                  fontFamily="var(--font-mono)"
                  fontSize="9"
                  letterSpacing="1.2"
                >
                  {item.label}
                </text>
                <text
                  x={item.x + 12}
                  y="146"
                  fill="rgb(var(--color-ink-on-blueprint))"
                  fontFamily="var(--font-mono)"
                  fontSize="14"
                  fontWeight="600"
                >
                  {item.val}
                </text>
              </g>
            ))}

            {/* Telemetry chart panel */}
            <path
              d="M 46 180 H 360 L 374 194 V 348 H 46 Z"
              fill="rgb(var(--color-surface-blueprint))"
              fillOpacity="0.7"
              stroke="rgb(var(--color-ink-on-blueprint))"
              strokeOpacity="0.85"
              strokeWidth="1.25"
            />
            {/* Structured bar columns */}
            {[
              { x: 74, h: 48 },
              { x: 112, h: 66 },
              { x: 150, h: 58 },
              { x: 188, h: 86 },
              { x: 226, h: 98 },
              { x: 264, h: 112 },
              { x: 302, h: 126 },
            ].map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={324 - bar.h}
                width="20"
                height={bar.h}
                rx="2"
                fill="rgb(var(--color-accent-cyan))"
                fillOpacity="0.28"
                stroke="rgb(var(--color-accent-cyan))"
                strokeWidth="1"
              />
            ))}
            {/* Precision trend line */}
            <path
              d="M 84 264 L 122 246 L 160 254 L 198 226 L 236 214 L 274 200 L 312 188"
              stroke="rgb(var(--color-ink-on-blueprint))"
              strokeWidth="2"
            />
            <circle
              cx="312"
              cy="188"
              r="4.5"
              fill="rgb(var(--color-accent-cyan))"
              stroke="rgb(var(--color-surface-deep))"
              strokeWidth="1.5"
            />
          </g>
        )}
    </svg>
  );
}
