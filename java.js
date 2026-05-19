// LOADER

window.addEventListener("load", () => {

  setTimeout(() => {

    document.getElementById("loader")
    .style.display = "none";

  }, 2500);

});

// ROTATING QUOTES

const quotes = [

"Some hearts write poetry simply by surviving.",

"Romanticizing your life is emotional rebellion.",

"A girl can be soft and still deeply intelligent.",

"Softness is intentional tenderness."

];

let quoteIndex = 0;

const quoteElement =
document.getElementById("rotating-quote");

function changeQuote(){

  quoteElement.innerText =
  quotes[quoteIndex];

  quoteIndex++;

  if(quoteIndex >= quotes.length){

    quoteIndex = 0;

  }

}

changeQuote();

setInterval(changeQuote, 4000);

// FLOATING PARTICLES

const particles =
document.querySelector(".particles");

for(let i=0;i<40;i++){

  const sparkle =
  document.createElement("div");

  sparkle.classList.add("sparkle-particle");

  sparkle.innerHTML = "✦";

  sparkle.style.left =
  Math.random()*100 + "vw";

  sparkle.style.top =
  Math.random()*100 + "vh";

  sparkle.style.animationDuration =
  3 + Math.random()*5 + "s";

  particles.appendChild(sparkle);

}

  // —————— Template navigation & accessibility helpers ——————

  document.addEventListener("DOMContentLoaded", () => {

    // smooth scroll when clicking hero buttons
    const enterBtn = document.getElementById('enter-diary');
    const exploreBtn = document.getElementById('explore-aesthetics');

    if(enterBtn){
      enterBtn.addEventListener('click', () => {
        document.getElementById('templates')?.scrollIntoView({behavior:'smooth'});
      });
    }

    if(exploreBtn){
      exploreBtn.addEventListener('click', () => {
        document.getElementById('folders')?.scrollIntoView({behavior:'smooth'});
      });
    }

    // keyboard navigation: left/right to move focus between template cards
    const cards = Array.from(document.querySelectorAll('.template-card'));

    if(cards.length){
      cards.forEach((c, i) => {
        c.setAttribute('tabindex', '0');
        c.addEventListener('keydown', (e) => {
          if(e.key === 'ArrowRight'){
            const next = cards[(i+1) % cards.length];
            next.focus();
          } else if(e.key === 'ArrowLeft'){
            const prev = cards[(i-1+cards.length) % cards.length];
            prev.focus();
          }
        });
      });
    }

    // enable enter key to activate card link
    document.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' && document.activeElement && document.activeElement.classList.contains('template-card')){
        window.location = document.activeElement.getAttribute('href');
      }
    });

  });