(function () {
  let SETTINGS = { ratio: 0.75, topZone: 0.3, bottomZone: 0.6 };

  chrome.storage.sync.get(SETTINGS, (values) => {
    SETTINGS = values;
  });

  chrome.storage.onChanged.addListener((changes) => {
    for (const key in changes) {
      SETTINGS[key] = changes[key].newValue;
    }
  });

  // Trouve le conteneur scrollable le plus proche sous le point de tap
  function findScrollableAncestor(el) {
    let node = el;
    while (node && node !== document.body) {
      const style = window.getComputedStyle(node);
      const isScrollable = (style.overflowY === 'auto' || style.overflowY === 'scroll');
      if (isScrollable && node.scrollHeight > node.clientHeight) {
        return node;
      }
      node = node.parentElement;
    }
    // Rien trouvé -> on scroll la fenêtre
    return document.scrollingElement || document.documentElement;
  }

  document.addEventListener('click', (event) => {
    const target = event.target;
    // Ignorer les éléments interactifs (liens, boutons, formulaires, etc.)
    if (target.closest('a, button, input, textarea, select, [role="button"]')) {
      return;
    }

    const windowHeight = window.innerHeight;
    const clickY = event.clientY;

    let direction = 0;
    if (clickY > windowHeight * SETTINGS.bottomZone) direction = 1;   // tap en bas -> descend
    else if (clickY < windowHeight * SETTINGS.topZone) direction = -1; // tap en haut -> remonte
    else return; // zone centrale = pas d'action (évite les faux positifs)

    const container = findScrollableAncestor(target);
    const distance = (container === document.scrollingElement
        ? windowHeight
        : container.clientHeight) * SETTINGS.ratio;

    container.scrollBy({
      top: distance * direction,
      behavior: 'smooth'
    });
  }, true);
})();
