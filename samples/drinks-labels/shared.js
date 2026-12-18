// Code used by both the product list and the product page.

// The public web address of one product. This is what the QR code holds.
function productAddress(product) {
  return new URL('product.html?code=' + product.code, location.href).href;
}

// Draws the can or bottle. Colours come from the product's own data.
function drawPack(product) {
  const patterns = {
    stripes: [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${22 + i * 24}" y="0" width="11" height="400"/>`).join(''),
    rings: [[60, 110, 34], [146, 150, 46], [66, 236, 48], [150, 290, 34], [100, 350, 30]]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${product.ink}" stroke-width="10"/>`).join(''),
    slices: [[100, 182], [72, 312], [136, 354]]
      .map(([x, y]) => `<path d="M${x - 42} ${y}a42 42 0 0 1 84 0z"/><path d="M${x} ${y}v-40M${x} ${y}l-28-28M${x} ${y}l28-28" stroke="${product.colour}" stroke-width="5"/>`).join('')
  };
  const isBottle = product.size.includes('bottle');
  const body = isBottle
    ? 'M82 22h36v62c0 26 42 34 42 76v196a14 14 0 0 1-14 14H54a14 14 0 0 1-14-14V160c0-42 42-50 42-76z'
    : 'M48 34h104l16 26v278l-16 28H48l-16-28V60z';
  const top = isBottle
    ? `<rect x="78" y="10" width="44" height="18" rx="4" fill="${product.ink}"/>`
    : `<path d="M48 34h104l-5-10H53z" fill="#fff"/><path d="M84 24h32" stroke="${product.ink}" stroke-width="5" stroke-linecap="round"/>`;
  return `
    <svg class="pack" viewBox="0 0 200 384" aria-hidden="true">
      <clipPath id="pack-${product.code}"><path d="${body}"/></clipPath>
      <path d="${body}" fill="#fff"/>
      <g clip-path="url(#pack-${product.code})" fill="${product.ink}">${patterns[product.pattern]}</g>
      <rect x="32" y="${isBottle ? 196 : 168}" width="136" height="60" fill="#fff" clip-path="url(#pack-${product.code})"/>
      <text x="100" y="${isBottle ? 234 : 206}" text-anchor="middle" font-family="'Bowlby One', Impact, sans-serif" font-size="${isBottle ? 19 : 22}" fill="${product.ink}">Kitefield</text>
      <path d="${body}" fill="none" stroke="${product.ink}" stroke-width="6" stroke-linejoin="round"/>
      ${top}
    </svg>`;
}
