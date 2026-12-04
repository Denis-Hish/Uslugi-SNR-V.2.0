'use strict';

//* GSAP *//
document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  document.fonts.ready.then(() => {
    const animationMedia = gsap.matchMedia();

    animationMedia.add('(prefers-reduced-motion: no-preference)', () => {
      // Hero section
      gsap.to('.hero .hero-card', {
        duration: 1,
        autoAlpha: 1,
        scale: 1,
      });

      gsap.to('.hero .subtitle', {
        duration: 0.5,
        y: 0,
        autoAlpha: 1,
      });

      SplitText.create('.hero .title', {
        type: 'lines, words',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.words, {
            duration: 1,
            delay: 0.2,
            y: 100,
            autoAlpha: 0,
            stagger: 0.05,
          });
        },
      });

      SplitText.create('.hero .box-description p', {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            duration: 1,
            delay: 0.4,
            y: 100,
            autoAlpha: 0,
            stagger: 0.05,
          });
        },
      });

      gsap.to('.hero .box-actions', {
        duration: 0.5,
        delay: 1,
        scale: 1,
        autoAlpha: 1,
      });

      gsap.to('.hero .hero-logo', {
        duration: 0.5,
        delay: 1.2,
        scale: 1,
        autoAlpha: 1,
      });

      // Title
      gsap.utils.toArray('.animation-title').forEach(block => {
        SplitText.create(block.querySelector('.title'), {
          type: 'lines, words',
          mask: 'lines',
          autoSplit: true,

          onSplit(self) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: block,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            });

            tl.fromTo(
              block.querySelector('.subtitle'),
              { autoAlpha: 0, y: 40 },
              { duration: 0.5, autoAlpha: 1, y: 0 },
            )
              .fromTo(
                self.words,
                { autoAlpha: 0, y: 40 },
                {
                  duration: 0.5,
                  autoAlpha: 1,
                  y: 0,
                  stagger: 0.05,
                },
                '-=0.25',
              )
              .fromTo(
                block.querySelector('.description-container'),
                { autoAlpha: 0, x: 40 },
                { duration: 0.5, autoAlpha: 1, x: 0 },
                '-=0.25',
              );

            return tl;
          },
        });
      });

      // Services cards
      gsap.set('.animation-card', { opacity: 0, y: 50 });

      ScrollTrigger.batch('.animation-card', {
        start: 'top 90%',
        onEnter: cards => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power4.out',
            overwrite: true,
          });
        },

        onLeaveBack: cards => {
          gsap.to(cards, {
            opacity: 0,
            y: 50,
            duration: 0.5,
            overwrite: true,
          });
        },
      });

      // About
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.about .mission',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      aboutTl.to('.about .mission .mission-title', {
        duration: 0.5,
        autoAlpha: 1,
        x: 0,
      });

      aboutTl.to(
        '.about .mission .mission-description',
        {
          duration: 0.5,
          autoAlpha: 1,
          x: 0,
        },
        0,
      );

      // Contacts
      const contactsTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.contact .contacts',
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      });

      contactsTimeline.to('.contact .contacts', {
        duration: 0.5,
        autoAlpha: 1,
        y: 0,
      });
    });

    // Menu
    (function menuAnimation() {
      if (!menuToggle || !nav || !menuLabel) return;

      let timeline = null;

      menuAnimator = {
        open() {
          if (!timeline) {
            timeline = gsap
              .timeline({ paused: true })
              .to(nav, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' })
              .fromTo(
                navLinks,
                { autoAlpha: 0, y: 30 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.5,
                  stagger: 0.1,
                  ease: 'power3.out',
                },
                '-=0.15',
              );
          }
          timeline.timeScale(1).play();
        },
        close() {
          if (timeline) timeline.timeScale(1.6).reverse();
        },
        reset() {
          if (!timeline) return;
          timeline.kill();
          timeline = null;
          gsap.set([nav, ...navLinks], {
            clearProps: 'opacity,visibility,transform',
          });
        },
      };
    })();
  });

  /* Flip card */
  let flippedCard = null;
  document.querySelectorAll('.animation-card--flip .card').forEach(card => {
    card.querySelectorAll('.card-swap-icon').forEach(btn => {
      btn.addEventListener('click', () => {
        if (flippedCard && flippedCard !== card) {
          gsap.to(flippedCard, {
            duration: 1,
            rotationY: 0,
            overwrite: true,
          });
        }

        const flipped = flippedCard !== card;
        flippedCard = flipped ? card : null;

        gsap.to(card, {
          duration: 1,
          rotationY: flipped ? 180 : 0,
          overwrite: true,
        });
      });
    });
  });

  //* Оборачивание всегда в одну сторону //
  /* Flip card */
  // let activeFlip = null;

  // document.querySelectorAll('.animation-card--flip .card').forEach(card => {
  //   let rotation = 0;
  //   const flip = () => {
  //     rotation += 180;
  //     gsap.to(card, {
  //       duration: 1,
  //       rotationY: rotation,
  //       overwrite: true,
  //     });
  //   };

  //   card.querySelectorAll('.card-swap-icon').forEach(btn => {
  //     btn.addEventListener('click', () => {
  //       if (activeFlip && activeFlip !== flip) {
  //         activeFlip();
  //       }

  //       activeFlip = activeFlip === flip ? null : flip;
  //       flip();
  //     });
  //   });
  // });
});
