export function hero() {
  return `<!-- Portada principal de ancho completo con foto panorámica y etiquetas visibles -->
  <main id="contenido"><section class="hero" aria-labelledby="hero-title">
    <div class="hero-frame reveal">
      <div class="hero-image-pane" aria-label="Gama de etiquetas personalizadas EMPAQ">
        <img src="./assets/banners/portada%20pagina%20web%20empaq.png?v=3.7" alt="Rollos de etiquetas personalizadas EMPAQ, impresora térmica, cintas y película stretch" fetchpriority="high" width="1584" height="672">
      </div>
      <div class="container hero-container">
        <div class="hero-content">
          <h1 id="hero-title" class="hero-heading">
            Fabricante de etiquetas adhesivas para la <span class="hero-accent">industria y el comercio</span>
          </h1>
          <p class="hero-subheading">
            Fabricamos etiquetas adhesivas personalizadas en rollo para alimentos, lácteos, bebidas, textiles, logística e industria.
          </p>
          <ul class="hero-benefits" aria-label="Beneficios principales">
            <li><i data-lucide="check-circle-2"></i><span>Impresión personalizada</span></li>
            <li><i data-lucide="check-circle-2"></i><span>Entregas a nivel nacional</span></li>
            <li><i data-lucide="check-circle-2"></i><span>Etiquetas térmicas y a color</span></li>
            <li><i data-lucide="check-circle-2"></i><span>Producción rápida</span></li>
          </ul>
          <div class="hero-cta-wrapper">
            <a href="#" class="hero-pill-btn whatsapp-link" target="_blank" rel="noopener noreferrer">
              <span>Solicita tu cotización</span>
              <span class="btn-arrow"><i data-lucide="arrow-up-right"></i></span>
            </a>
          </div>
          <div class="hero-social-proof">
            <div class="proof-avatars">
              <img src="./assets/avatars/avatar-1.svg" alt="" class="avatar-item" width="34" height="34">
              <img src="./assets/avatars/avatar-2.svg" alt="" class="avatar-item" width="34" height="34">
              <img src="./assets/avatars/avatar-3.svg" alt="" class="avatar-item" width="34" height="34">
              <img src="./assets/avatars/avatar-4.svg" alt="" class="avatar-item" width="34" height="34">
            </div>
            <div class="proof-caption">
              <strong>+500 empresas</strong>
              <span>confían en nuestras etiquetas personalizadas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section></main>`;
}
