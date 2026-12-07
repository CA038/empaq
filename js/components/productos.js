export const products = [
  {
    key: 'etiquetas',
    name: 'Etiquetas Adhesivas',
    desc: 'Personalizadas en rollo, catálogo completo de medidas en stock.',
    img: 'etiquetas.jpg',
    stockImg: 'etiquetas-stock.jpg',
    stockTag: 'Etiquetas EMPAQ'
  },
  {
    key: 'stretch',
    name: 'Película Strech Film',
    desc: 'Film estirable manual de 3 capas y preestirado ecológico para paletizar cargas.',
    img: 'stretch.jpg',
    stockImg: 'stretch-stock.jpg',
    stockTag: 'Strech Film'
  },
  {
    key: 'cintas',
    name: 'Cintas de Empaque',
    desc: 'Transparentes, avana café, masking tape general y automotriz.',
    img: 'cintas.jpg',
    stockImg: 'cintas-stock.jpg',
    stockTag: 'Cintas adhesivas'
  },
  {
    key: 'papel-pos',
    name: 'Papel Térmico y POS',
    desc: 'Papel térmico, rollos químicos autocopiantes (2 y 3 copias) y rollos personalizados para cajas.',
    img: 'papel-pos.jpg?v=2.9',
    stockImg: 'papel-pos-stock.jpg?v=2.9',
    stockTag: 'Papel térmico y POS'
  },
  {
    key: 'impresoras',
    name: 'Impresoras de Etiquetas',
    desc: 'Equipos térmicos directos y de transferencia, industriales y de escritorio.',
    img: 'impresoras.jpg',
    stockImg: 'impresoras-stock.jpg',
    stockTag: 'Impresoras térmicas'
  },
  {
    key: 'ribbons',
    name: 'Ribbons Térmicos',
    desc: 'Ribbons térmicos para impresoras de etiquetas en bobina con mandril estándar.',
    img: 'ribbons.jpg',
    stockImg: 'ribbons-stock.jpg',
    stockTag: 'Ribbons EMPAQ'
  }
];

export function productos() {
  return `<!-- Sección principal de productos con acceso a catálogo detallado, troqueles y medidas por ventana emergente. -->
  <section class="section featured" id="productos"><div class="container">
    <div class="section-heading reveal"><span class="orange-line"></span><h2>Nuestros Productos</h2></div>
    <div class="product-grid">${products.map((p, i) => `
      <article class="product-card reveal" style="--delay:${i * 60}ms">
        <div class="product-card-media" data-category-key="${p.key}" role="button" tabindex="0" title="Haz clic para ver opciones y medidas">
          <img class="img-product" src="./assets/productos/${p.img}" alt="${p.name}" loading="lazy" width="320" height="240">
          <img class="img-stock" src="./assets/stock/${p.stockImg}" alt="${p.name} en uso" loading="lazy" width="320" height="240">
          <span class="stock-pill"><i data-lucide="eye"></i> En uso: ${p.stockTag}</span>
          <span class="product-badge"><i data-lucide="layers"></i> Ver catálogo completo</span>
        </div>
        <div class="product-info">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="product-actions">
            <button type="button" class="btn-sheet" data-category-key="${p.key}"><i data-lucide="list"></i> Ver opciones y medidas</button>
            <a class="product-quote" href="#" data-product="${p.name}" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle"></i> Cotizar</a>
          </div>
        </div>
      </article>`).join('')}</div>
  </div></section>`;
}
