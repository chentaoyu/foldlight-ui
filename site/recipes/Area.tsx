import { useId, useState } from 'react'

export default function Example() {
  const [i, set] = useState(3)
  const values = [36000, 61000, 51000, 86420, 73000, 94000]
  const id = useId()
  return (
    <svg
      viewBox="0 0 400 236"
      style={{ width: '100%', display: 'block', color: 'var(--vc-ink)' }}
      role="img"
      aria-label="月访问量，移动指针查看数值"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="var(--vc-accent)" stopOpacity=".44" />
          <stop offset="1" stopColor="var(--vc-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 20, 40, 60, 80, 100, 120].map((n) => (
        <g key={n}>
          <path
            d={'M66 ' + (195 - n * 1.3) + 'h310'}
            stroke="currentColor"
            strokeOpacity=".11"
            strokeDasharray="3 4"
          />
          <text x="56" y={199 - n * 1.3} textAnchor="end" fill="currentColor" fontSize={11}>
            {(n * 1000).toLocaleString('en-US')}
          </text>
        </g>
      ))}
      {['fill', 'line'].map((mode, j) => (
        <path
          key={mode}
          d={
            'M66 148.2 C88 140 102 115.7 128 115.7 S165 128.7 190 128.7 S228 82.65 252 82.65 S293 100.1 314 100.1 S357 75 376 72.8' +
            (j ? '' : ' V195 H66Z')
          }
          fill={j ? 'none' : 'url(#' + id + ')'}
          stroke={j ? 'var(--vc-accent)' : 'none'}
          strokeWidth="2.8"
        />
      ))}
      {values.map((v, k) => (
        <g
          key={k}
          transform={'translate(' + (66 + k * 62) + ' 0)'}
          onPointerEnter={() => set(k)}
          onFocus={() => set(k)}
          tabIndex={0}
          aria-label={k + 1 + ' 月 ' + v}
        >
          <rect y="15" x="-28" width="55" height="209" fill="transparent" />
          <text y="218" textAnchor="middle" fontSize="12" fill="currentColor">
            {k + 1}月
          </text>
          {k === i && (
            <g transform={'translate(0 ' + (195 - v * 0.0013) + ')'}>
              <path
                d={'M0 0V' + v * 0.0013}
                stroke="var(--vc-accent)"
                strokeDasharray="3 3"
                opacity=".5"
              />
              <circle r="6" stroke="var(--vc-surface)" fill="var(--vc-accent)" strokeWidth="2" />
              <g transform={i === 5 ? 'translate(-17 0)' : undefined}>
                <rect x="-36" y="-48" width="72" height="32" rx="8" fill="var(--vc-surface)" />
                <text
                  y="-27"
                  fill="var(--vc-ink)"
                  fontSize={14}
                  fontWeight={700}
                  textAnchor="middle"
                >
                  {v.toLocaleString('en-US')}
                </text>
              </g>
            </g>
          )}
        </g>
      ))}
    </svg>
  )
}
