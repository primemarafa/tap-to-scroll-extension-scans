const DEFAULTS = { ratio: 0.75, topZone: 0.3, bottomZone: 0.6 };

const ratioInput = document.getElementById('ratio');
const topInput = document.getElementById('topZone');
const bottomInput = document.getElementById('bottomZone');

function refreshLabels(values) {
  document.getElementById('ratioVal').textContent = values.ratio;
  document.getElementById('topVal').textContent = Math.round(values.topZone * 100) + '%';
  document.getElementById('bottomVal').textContent = Math.round(values.bottomZone * 100) + '%';
}

chrome.storage.sync.get(DEFAULTS, (values) => {
  ratioInput.value = values.ratio;
  topInput.value = values.topZone;
  bottomInput.value = values.bottomZone;
  refreshLabels(values);
});

function saveAndRefresh() {
  const values = {
    ratio: parseFloat(ratioInput.value),
    topZone: parseFloat(topInput.value),
    bottomZone: parseFloat(bottomInput.value)
  };
  chrome.storage.sync.set(values);
  refreshLabels(values);
}

[ratioInput, topInput, bottomInput].forEach(el =>
  el.addEventListener('input', saveAndRefresh)
);

document.getElementById('reset').addEventListener('click', () => {
  chrome.storage.sync.set(DEFAULTS, () => {
    ratioInput.value = DEFAULTS.ratio;
    topInput.value = DEFAULTS.topZone;
    bottomInput.value = DEFAULTS.bottomZone;
    refreshLabels(DEFAULTS);
  });
});
