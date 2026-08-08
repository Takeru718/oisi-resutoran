const loadingAreaBlue = document.querySelector('#loading');
const loadingAreaGreen = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');
window.addEventListener('load', () => {
loadingAreaBlue.animate(
  {
    opacity: [1, 0],
    visibility: 'hidden',
  },
  {
    duration: 2000,
    delay: 1200,
    easing: 'ease',
    fill: 'forwards',
  }
);
loadingAreaGreen.animate(
  {
    translate: ['0 100vh', '0 0', '0 -100vh']
  },
  {
    duration: 2000,
    delay: 800,
    easing: 'ease',
    fill: 'forwards',   
  }
);
loadingText.animate(
  [
    {
      opacity: 1,
      offset: .8
    },
    {
      opacity: 0,
      offset: 1
    },
  ],
  {
    duration: 1200,
    easing: 'ease',
    fill: 'forwards',
  }
);
});

const animateFade = (entries, obs) => {
  entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.animate(
          {
            opacity: [0, 1],
            filter: ['blur(.4rem)', 'blur(0)'],
            translate: ['0 4rem', 0],
          },
          {
            duration: 2000,
            easing: 'ease',
            fill: 'forwards',
          }
        );
        obs.unobserve(entry.target);
     }
  });
};
const fadeObserver = new IntersectionObserver(animateFade);
const fadeElements = document.querySelectorAll('.fadein');
fadeElements.forEach((fadeElement) => {
  fadeObserver.observe(fadeElement);
});

const animateMenu = (entries, obs) => {
  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      entry.target.animate(
        {
          opacity: [0, 1],
          transform: ['0 100vh', '0 0', '0 -100vh']
        },
        {
          duration: 1000,
          easing: "ease",
          fill: "forwards"
        }
      );
      obs.unobserve(entry.target);
    }
  });
};

const menuObserver = new IntersectionObserver(animateMenu);
const menuCards = document.querySelectorAll(".fadein");

menuCards.forEach((card) => {
  menuObserver.observe(card);
});

const animateAcorn = (entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {

      entry.target.animate(
        [
          {
            opacity: 0,
            transform: "translateY(50px)"
          },
          {
            opacity: 1,
            transform: "translateY(0px)"
          }
        ],
        {
          duration: 1000,
          easing: "ease-out",
          fill: "forwards"
        }
      );
      obs.unobserve(entry.target);
    }
  });
};

const acornObserver = new IntersectionObserver(animateAcorn);
const acorns = document.querySelectorAll(".acorn");

acorns.forEach((acorn) => {
  acornObserver.observe(acorn);
});