export type ProductId = 'mug' | 'bowl' | 'vase';
export type MugColour = 'white' | 'blue' | 'red';

export interface Order {
  product: ProductId;
  mugColour: MugColour;
}

export const mugColours: MugColour[] = ['white', 'blue', 'red'];

export const products: { id: ProductId; price: number }[] = [
  { id: 'mug', price: 49 },
  { id: 'bowl', price: 79 },
  { id: 'vase', price: 129 },
];
