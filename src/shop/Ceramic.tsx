import { useId } from 'react';
import type { MugColour, ProductId } from './products';

export const mugGlazes: Record<MugColour, { glaze: string; shade: string; inside: string }> = {
  white: { glaze: '#fbfaf5', shade: '#d5d6d8', inside: '#b9bcc4' },
  blue: { glaze: '#2447d8', shade: '#15299a', inside: '#0e1c6e' },
  red: { glaze: '#d8392b', shade: '#9c1f1a', inside: '#6e1212' },
};

const clay = '#d8a07c';
const clayShade = '#b3775a';

function Mug({ colour }: { colour: MugColour }) {
  const clipId = useId();
  const { glaze, shade, inside } = mugGlazes[colour];
  const body = 'M38 42 L47 178 Q49 206 78 208 L142 208 Q171 206 173 178 L182 42 Z';
  return (
    <svg viewBox="0 0 244 222" aria-hidden="true">
      <clipPath id={clipId}><path d={body} /></clipPath>
      <path d="M178 74 C238 62 240 158 168 156" fill="none" stroke={shade} strokeWidth="19" strokeLinecap="round" />
      <path d="M178 71 C230 62 234 146 172 151" fill="none" stroke={glaze} strokeWidth="9" strokeLinecap="round" />
      <path d={body} fill={clay} />
      <g clipPath={`url(#${clipId})`}>
        <path d="M20 30 H200 V160 C184 176 176 158 160 164 C142 172 138 188 120 178 C104 168 96 164 82 174 C66 184 60 166 20 170 Z" fill={glaze} />
        <path d="M140 30 H200 V220 H128 C146 170 150 100 140 30 Z" fill={shade} opacity=".72" />
        <path d="M58 62 C60 100 63 128 68 152" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".55" />
      </g>
      <ellipse cx="110" cy="42" rx="72" ry="17" fill={glaze} />
      <ellipse cx="110" cy="44" rx="63" ry="12" fill={inside} />
    </svg>
  );
}

function Bowl() {
  const clipId = useId();
  const body = 'M14 48 C20 118 74 152 98 154 L162 154 C186 152 240 118 246 48 Z';
  return (
    <svg viewBox="0 0 260 176" aria-hidden="true">
      <clipPath id={clipId}><path d={body} /></clipPath>
      <path d="M94 148 H166 L161 168 H99 Z" fill={clayShade} />
      <path d={body} fill={clay} />
      <g clipPath={`url(#${clipId})`}>
        <path d="M0 30 H260 V96 C230 116 214 98 190 108 C164 120 150 104 126 112 C100 122 84 100 60 106 C40 110 20 92 0 90 Z" fill="#ef6f8e" />
        <path d="M178 30 H260 V170 H140 C172 130 184 90 178 30 Z" fill="#a83358" opacity=".6" />
        <path d="M40 76 C46 92 56 104 68 114" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".5" />
      </g>
      <ellipse cx="130" cy="48" rx="116" ry="25" fill="#ef6f8e" />
      <ellipse cx="130" cy="51" rx="104" ry="19" fill="#8f2649" />
      <path d="M40 58 C74 74 186 74 220 58 C196 70 64 70 40 58 Z" fill="#ffc2d0" opacity=".7" />
    </svg>
  );
}

function Vase() {
  const clipId = useId();
  const body = 'M68 112 C73 150 65 172 44 198 C14 236 16 296 50 346 Q58 358 74 358 L106 358 Q122 358 130 346 C164 296 166 236 136 198 C115 172 107 150 112 112 Z';
  const berries = [[52, 34], [70, 14], [98, 26], [120, 8], [132, 40], [82, 52], [112, 62], [60, 66]];
  return (
    <svg viewBox="0 0 180 372" aria-hidden="true">
      <clipPath id={clipId}><path d={body} /></clipPath>
      <g fill="none" stroke="#5b3a2c" strokeWidth="4" strokeLinecap="round">
        <path d="M90 118 C88 84 78 52 70 16 M88 84 C80 70 66 56 52 36 M90 100 C98 74 112 44 120 10 M100 72 C112 62 124 52 132 42 M84 66 L98 28 M88 92 L60 68 M94 88 L112 64" />
      </g>
      {berries.map(([horizontal, vertical]) => (
        <circle key={`${horizontal}-${vertical}`} cx={horizontal} cy={vertical} r="7" fill="#e23b2e" />
      ))}
      <path d={body} fill={clay} />
      <g clipPath={`url(#${clipId})`}>
        <path d="M0 100 H180 V286 C160 302 146 284 124 296 C104 306 92 284 68 292 C44 300 30 282 0 288 Z" fill="#1f8a78" />
        <path d="M98 100 H180 V370 H96 C132 300 130 230 104 188 C96 160 98 130 98 100 Z" fill="#0d5349" opacity=".68" />
        <path d="M50 218 C38 242 38 266 46 290" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".5" />
      </g>
      <ellipse cx="90" cy="112" rx="22" ry="6" fill="#1f8a78" />
      <ellipse cx="90" cy="113" rx="17" ry="3.6" fill="#08352e" />
      <path d="M90 118 C90 108 89 100 88 90" fill="none" stroke="#5b3a2c" strokeWidth="4" />
    </svg>
  );
}

export function Ceramic({ product, colour }: { product: ProductId; colour: MugColour }) {
  if (product === 'mug') return <Mug colour={colour} />;
  if (product === 'bowl') return <Bowl />;
  return <Vase />;
}
