// Authoritative Server-Side Naira (NGN) Catalog & Pricing Rules
// Never trust prices, totals, or shipping fees sent by the browser.

export const FREE_SHIPPING_THRESHOLD_NGN = 500000;
export const GIFT_WRAP_FEE_NGN = 15000;

export const SERVER_COURIERS = {
  'shipbubble-express': {
    id: 'shipbubble-express',
    name: 'Express Air Delivery',
    basePriceNgn: 18000,
    eta: 'Next-Day Delivery (24 hrs)',
  },
  'shipbubble-standard': {
    id: 'shipbubble-standard',
    name: 'Standard Doorstep Delivery',
    basePriceNgn: 9500,
    eta: '2 - 3 Business Days',
  },
  'shipbubble-whiteglove': {
    id: 'shipbubble-whiteglove',
    name: 'White-Glove VIP Concierge',
    basePriceNgn: 32000,
    eta: 'Scheduled Same-Day Slot',
  },
};

const SIZE_DELTAS_NGN = {
  L: 10000,
  XL: 20000,
  XXL: 25000,
  'EU 43': 15000,
  'EU 44': 15000,
  'EU 45': 20000,
};

export const SERVER_PRODUCTS = {
  'grompy-01': { id: 'grompy-01', name: 'Sculptural Heavyweight Cashmere Pullover', priceNgn: 340000, colors: ['Olive Sage', 'Obsidian Black', 'Raw Alabaster'], sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  'grompy-02': { id: 'grompy-02', name: 'Milano Lug-Sole Derby Shoes', priceNgn: 490000, colors: ['Gloss Obsidian', 'Oxblood Cordovan'], sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'] },
  'grompy-03': { id: 'grompy-03', name: 'Atelier Folded Leather Crossbody Bag', priceNgn: 680000, colors: ['Noir Nappa', 'Cognac Saddle'], sizes: ['One Size (30 x 18 x 10 cm)'] },
  'grompy-04': { id: 'grompy-04', name: 'Double-Breasted Wool Atelier Coat', priceNgn: 950000, colors: ['Charcoal Heather', 'Camel Hair'], sizes: ['S', 'M', 'L', 'XL'] },
  'grompy-05': { id: 'grompy-05', name: 'Architectural Acetate Sunglasses', priceNgn: 260000, colors: ['Onyx Black', 'Smoky Tortoise'], sizes: ['Standard 52-20-145'] },
  'grompy-06': { id: 'grompy-06', name: 'Raw-Edge Wool Serge Trousers', priceNgn: 360000, colors: ['Deep Slate', 'Jet Black'], sizes: ['28', '30', '32', '34', '36'] },
  'grompy-07': { id: 'grompy-07', name: 'Suede Architectural Chelsea Boots', priceNgn: 540000, colors: ['Tobacco Suede', 'Slate Black'], sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'] },
  'grompy-08': { id: 'grompy-08', name: 'Heavyweight Merino Ribbed Cardigan', priceNgn: 410000, colors: ['Oatmeal Melange', 'Espresso'], sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  'grompy-09': { id: 'grompy-09', name: 'Brushed Mohair Gradient Knit Cardigan', priceNgn: 420000, colors: ['Sunset Charcoal', 'Moss Mist'], sizes: ['S', 'M', 'L', 'XL'] },
  'grompy-10': { id: 'grompy-10', name: 'Minimalist Leather Low-Top Runners', priceNgn: 440000, colors: ['Triple White', 'Chalk & Gum'], sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'] },
  'grompy-11': { id: 'grompy-11', name: 'Box-Calfskin Atelier Weekender Tote', priceNgn: 1120000, colors: ['Obsidian Grain', 'Deep Chestnut'], sizes: ['One Size (52 x 32 x 22 cm)'] },
  'grompy-12': { id: 'grompy-12', name: 'Hand-Brushed Brass Cuff Bracelet', priceNgn: 160000, colors: ['Aged Brass', 'Antique Silver'], sizes: ['S/M', 'M/L'] },
};

export function computeServerVariantPriceNgn(productId, colorName, size) {
  const product = SERVER_PRODUCTS[productId];
  if (!product) return null;

  let colorDelta = 0;
  const colorIdx = product.colors.indexOf(colorName);
  if (colorIdx === 1) colorDelta = 15000;
  else if (colorIdx >= 2) colorDelta = 25000;

  const sizeDelta = SIZE_DELTAS_NGN[size] || 0;
  return product.priceNgn + colorDelta + sizeDelta;
}
