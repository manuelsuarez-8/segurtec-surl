    (function() {
    // Esperar a que el DOM esté listo (ya estamos al final del body, no es estrictamente necesario pero seguro)
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }

    function init() {
      // ========== MENÚ MÓVIL ==========
      const menuButton = document.querySelector('button.lg\\:hidden'); // botón con clase lg:hidden
      const mobileMenu = document.querySelector('.max-h-0'); // contenedor del menú con max-h-0

      if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
          const isOpen = mobileMenu.classList.contains('max-h-0');
          if (isOpen) {
            mobileMenu.classList.remove('max-h-0');
            mobileMenu.classList.add('max-h-96');
            menuButton.setAttribute('aria-expanded', 'true');
          } else {
            mobileMenu.classList.add('max-h-0');
            mobileMenu.classList.remove('max-h-96');
            menuButton.setAttribute('aria-expanded', 'false');
          }
        });

        // Cerrar menú al hacer clic en un enlace
        mobileMenu.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => {
            mobileMenu.classList.add('max-h-0');
            mobileMenu.classList.remove('max-h-96');
            menuButton.setAttribute('aria-expanded', 'false');
          });
        });
      }

      // ========== SLIDER DEL HÉROE ==========
      const slidesContent = [
        {
          badge: 'Seguridad Profesional',
          title: 'Aumente la Seguridad de su Negocio',
          subtitle: 'Soluciones integrales en sistemas de seguridad y energía',
          description: 'Proteja sus activos con tecnología de vanguardia y el respaldo de expertos certificados'
        },
        {
          badge: 'Tecnología de Punta',
          title: 'Monitoreo Inteligente 24/7',
          subtitle: 'Sistemas CCTV con análisis en tiempo real',
          description: 'Acceda desde cualquier lugar a sus cámaras y reciba alertas instantáneas en su móvil'
        },
        {
          badge: 'Energía Renovable',
          title: 'Independencia Energética',
          subtitle: 'Paneles solares y sistemas híbridos',
          description: 'Ahorre costos y proteja el medio ambiente con nuestras soluciones de energía limpia'
        }
      ];

      const heroSection = document.querySelector('#inicio');
      if (!heroSection) return;

      const slides = heroSection.querySelectorAll('[data-hero-slides] > div.transition-all.duration-700');
      const prevBtn = heroSection.querySelector('button[aria-label="Anterior"]');
      const nextBtn = heroSection.querySelector('button[aria-label="Siguiente"]');
      const dots = heroSection.querySelectorAll('button[aria-label^="Ir a slide"]');

      if (slides.length < 3) return; // necesitamos los 3 slides

      // Clonar el contenido del primer slide en los otros dos (vacíos inicialmente)
      const template = slides[0].cloneNode(true);
      slides[1].innerHTML = template.innerHTML;
      slides[2].innerHTML = template.innerHTML;

      let currentSlide = 0;
      let autoSlideTimer;

      function showSlide(index) {
        currentSlide = (index + slidesContent.length) % slidesContent.length;

        slides.forEach((slide, i) => {
          const data = slidesContent[i];
          // Actualizar contenido textual
          const badgeSpan = slide.querySelector('.inline-flex.items-center span:last-child');
          const title = slide.querySelector('h1');
          const subtitle = slide.querySelector('p.text-xl');
          const desc = slide.querySelector('p.text-white\\/70');

          if (badgeSpan) badgeSpan.textContent = data.badge;
          if (title) title.textContent = data.title;
          if (subtitle) subtitle.textContent = data.subtitle;
          if (desc) desc.textContent = data.description;

          // Mostrar solo el slide actual, ocultar los demás
          if (i === currentSlide) {
            slide.classList.remove('opacity-0', 'translate-y-8', 'pointer-events-none');
            slide.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
          } else {
            slide.classList.add('opacity-0', 'translate-y-8', 'pointer-events-none');
            slide.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
          }
        });

        // Actualizar dots
        dots.forEach((dot, i) => {
          if (i === currentSlide) {
            dot.classList.add('bg-[#a00000]', 'w-8');
            dot.classList.remove('bg-white/30', 'hover:bg-white/50', 'w-3');
          } else {
            dot.classList.remove('bg-[#a00000]', 'w-8');
            dot.classList.add('bg-white/30', 'hover:bg-white/50', 'w-3');
          }
        });
      }

      showSlide(0);

      function startAutoSlide() {
        autoSlideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
      }

      function resetAutoSlide() {
        clearInterval(autoSlideTimer);
        startAutoSlide();
      }

      startAutoSlide();

      // Controles manuales
      prevBtn?.addEventListener('click', () => { showSlide(currentSlide - 1); resetAutoSlide(); });
      nextBtn?.addEventListener('click', () => { showSlide(currentSlide + 1); resetAutoSlide(); });
      dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); resetAutoSlide(); }));

      // ========== DESPLAZAMIENTO SUAVE ==========
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          const targetId = this.getAttribute('href');
          if (targetId === '#') return;
          const target = document.querySelector(targetId);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            history.pushState(null, null, targetId);
          }
        });
      });

      // ========== EFECTO SCROLL DEL HEADER ==========
      const header = document.querySelector('header');
      window.addEventListener('scroll', () => {
        if (header) {
          header.classList.toggle('shadow-xl', window.scrollY > 50);
          header.classList.toggle('bg-[#7a0000]/95', window.scrollY > 50);
        }
      });

      // ========== FORMULARIO DE CONTACTO ==========
      const contactForm = document.querySelector('#contacto form');
      if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
          e.preventDefault();
          const nombre = document.getElementById('nombre')?.value.trim();
          const telefono = document.getElementById('telefono')?.value.trim();
          const servicio = document.getElementById('servicio')?.value;
          const mensaje = document.getElementById('mensaje')?.value.trim();
          const status = document.getElementById('form-status');

          if (!nombre || !telefono || !servicio || !mensaje) {
            if (status) status.textContent = 'Complete nombre, teléfono, servicio y mensaje para continuar.';
            return;
          }

          const subject = encodeURIComponent(`Solicitud de información — ${servicio}`);
          const body = encodeURIComponent(
            `Nombre: ${nombre}\nTeléfono: ${telefono}\nServicio: ${servicio}\n\nMensaje:\n${mensaje}`
          );
          if (status) status.textContent = 'Solicitud preparada. Se abrirá su aplicación de correo.';
          window.location.href = `mailto:segurtecsurl@gmail.com?subject=${subject}&body=${body}`;
        });
      }

      // ========== BOTONES ADICIONALES ==========
      // Botón "Contáctenos" (primer botón del héroe)
      const heroButtons = heroSection.querySelectorAll('.flex.flex-wrap.gap-4 button');
      if (heroButtons.length >= 1) {
        heroButtons[0].addEventListener('click', () => {
          document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
        });
      }

      // Botón "Nuestros Servicios" (segundo botón del héroe)
      if (heroButtons.length >= 2) {
        heroButtons[1].addEventListener('click', () => {
          document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' });
        });
      }

      // Botón "Conocer Más" del producto destacado
      const conocerMasBtn = document.querySelector('#soluciones button');
      if (conocerMasBtn && conocerMasBtn.textContent.includes('Conocer Más')) {
        conocerMasBtn.addEventListener('click', () => {
          document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    }
  })();
