// All the product information lives here.
// To add a product: copy one block, change the code, and edit the text.
// The code becomes part of the web address in the QR code, so never change it
// after a label has been printed.

const products = [
  {
    code: 'KF-101',
    name: 'Rhubarb and ginger',
    intro: 'Tart rhubarb, a little ginger heat, lightly sparkling.',
    size: '330 ml can',
    colour: '#F47C8E',
    ink: '#3B0A1E',
    pattern: 'stripes',
    recycling: [
      { part: 'Can', material: 'Aluminium', action: 'Empty it, then recycle with metal' },
      { part: 'Four-pack sleeve', material: 'Cardboard', action: 'Flatten it, then recycle with paper' }
    ],
    ingredients: 'Carbonated water, rhubarb juice (9%), sugar, ginger extract, citric acid.',
    allergens: 'None',
    nutrition: { Energy: '82 kJ / 19 kcal', Fat: '0 g', Carbohydrate: '4.8 g', 'of which sugars': '4.6 g', Protein: '0 g', Salt: '0.01 g' }
  },
  {
    code: 'KF-102',
    name: 'Cucumber and mint',
    intro: 'Cool cucumber and garden mint. The least sweet of the three.',
    size: '330 ml can',
    colour: '#9BD65C',
    ink: '#12351B',
    pattern: 'rings',
    recycling: [
      { part: 'Can', material: 'Aluminium', action: 'Empty it, then recycle with metal' },
      { part: 'Four-pack sleeve', material: 'Cardboard', action: 'Flatten it, then recycle with paper' }
    ],
    ingredients: 'Carbonated water, cucumber juice (7%), sugar, lime juice, mint extract.',
    allergens: 'None',
    nutrition: { Energy: '61 kJ / 14 kcal', Fat: '0 g', Carbohydrate: '3.6 g', 'of which sugars': '3.5 g', Protein: '0 g', Salt: '0.01 g' }
  },
  {
    code: 'KF-103',
    name: 'Blood orange',
    intro: 'Sharp, deep orange with a bitter edge. Good over ice.',
    size: '750 ml glass bottle',
    colour: '#FF8A3D',
    ink: '#3A1200',
    pattern: 'slices',
    recycling: [
      { part: 'Bottle', material: 'Clear glass', action: 'Rinse it, then recycle with glass' },
      { part: 'Cap', material: 'Steel', action: 'Take it off, then recycle with metal' },
      { part: 'Label', material: 'Paper', action: 'Leave it on the bottle' }
    ],
    ingredients: 'Carbonated water, blood orange juice (14%), sugar, orange peel extract, preservative (sodium metabisulphite).',
    allergens: 'Sulphites',
    nutrition: { Energy: '94 kJ / 22 kcal', Fat: '0 g', Carbohydrate: '5.5 g', 'of which sugars': '5.3 g', Protein: '0 g', Salt: '0.02 g' }
  }
];
