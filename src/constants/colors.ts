import type { PaintColor } from '@/types';

export const PAINT_COLORS: PaintColor[] = [
  { id: 'red', name: 'Red', hex: '#E53E3E', rgb: { r: 229, g: 62, b: 62 } },
  { id: 'orange', name: 'Orange', hex: '#ED8936', rgb: { r: 237, g: 137, b: 54 } },
  { id: 'yellow', name: 'Yellow', hex: '#ECC94B', rgb: { r: 236, g: 201, b: 75 } },
  { id: 'green', name: 'Green', hex: '#38A169', rgb: { r: 56, g: 161, b: 105 } },
  { id: 'cyan', name: 'Cyan', hex: '#00ACC1', rgb: { r: 0, g: 172, b: 193 } },
  { id: 'blue', name: 'Blue', hex: '#3182CE', rgb: { r: 49, g: 130, b: 206 } },
  { id: 'purple', name: 'Purple', hex: '#805AD5', rgb: { r: 128, g: 90, b: 213 } },
  { id: 'pink', name: 'Pink', hex: '#D53F8C', rgb: { r: 213, g: 63, b: 140 } },
  { id: 'brown', name: 'Brown', hex: '#A0522D', rgb: { r: 160, g: 82, b: 45 } },
  { id: 'white', name: 'White', hex: '#F7F7F7', rgb: { r: 247, g: 247, b: 247 } },
  { id: 'grey', name: 'Grey', hex: '#718096', rgb: { r: 113, g: 128, b: 150 } },
  { id: 'black', name: 'Black', hex: '#2D3748', rgb: { r: 45, g: 55, b: 72 } },
];

export function mixColors(
  color1: PaintColor,
  color2: PaintColor,
  ratio: number // 0-100, percentage of color1
): { hex: string; rgb: { r: number; g: number; b: number } } {
  const r1 = ratio / 100;
  const r2 = 1 - r1;

  const mixed = {
    r: Math.round(color1.rgb.r * r1 + color2.rgb.r * r2),
    g: Math.round(color1.rgb.g * r1 + color2.rgb.g * r2),
    b: Math.round(color1.rgb.b * r1 + color2.rgb.b * r2),
  };

  const hex = '#' + [mixed.r, mixed.g, mixed.b]
    .map(v => v.toString(16).padStart(2, '0').toUpperCase())
    .join('');

  return { hex, rgb: mixed };
}

export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0').toUpperCase()).join('');
}
