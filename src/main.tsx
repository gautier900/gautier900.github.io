// Interactions du site (lecteur, menu, fiches projet, formulaire), inchangées
import '../js/main.js';
// Effets GSAP (accueil, titres, apparitions…), inactifs en mouvement réduit
import '../js/effects.js';

// Composants React (shadcn / Skiper UI) : React n'est téléchargé que si la page
// contient au moins un emplacement data-island, et seulement quand le premier
// emplacement approche de l'écran (les liens de contact sont en bas de page,
// donc l'accueil se charge sans les ~250 Ko de React).
const islandSlots = document.querySelectorAll('[data-island]');
if (islandSlots.length) {
  const load = () => import('./islands').then(({ mountIslands }) => mountIslands());
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        load();
      }
    }, { rootMargin: '1200px 0px' });
    islandSlots.forEach((el) => io.observe(el));
  } else {
    load();
  }
}
