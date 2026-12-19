const byId = id => document.getElementById(id);
const target = byId('target');
const passes = [...document.querySelectorAll('#passes input')];
const rates = document.querySelectorAll('#rates button');
const bar = byId('bar');
passes.forEach(() => bar.append(document.createElement('span')));

function render() {
  rates.forEach(button => button.setAttribute('aria-pressed', target.valueAsNumber === Number(button.textContent)));
  const invalid = !target.validity.valid || passes.some(input => !input.validity.valid);
  byId('results').hidden = invalid;
  byId('error').hidden = !invalid;
  if (invalid) {
    byId('error').textContent = !target.validity.valid
      ? 'Enter a whole target from 1 to 1000 FPS.'
      : 'Use 0 to 1000 ms per pass, with up to two decimal places.';
    return;
  }

  const stats = frameBudget(target.valueAsNumber, passes.map(input => input.valueAsNumber));
  const delta = Math.abs(stats.remaining);
  const amount = delta < 0.005 ? '<0.01' : delta.toFixed(2);
  const status = byId('status');
  status.textContent = delta < 1e-9 ? 'Exactly on budget'
    : amount + (stats.remaining > 0 ? ' ms to spare' : ' ms over budget');
  status.classList.toggle('over', stats.remaining < -1e-9);
  byId('total').textContent = stats.total.toFixed(2);
  byId('limit').textContent = stats.limit.toFixed(2) + ' ms';
  byId('used').textContent = (stats.utilization * 100).toFixed(1) + '%';
  byId('fps').textContent = stats.fps === null ? '—' : stats.fps.toFixed(1) + ' FPS';
  stats.segments.forEach((share, i) => bar.children[i].style.width = share * 100 + '%');
  byId('plot').style.setProperty('--mark', stats.marker * 100 + '%');
}

document.addEventListener('input', render);
rates.forEach(button => button.addEventListener('click', () => {
  target.value = button.textContent;
  render();
}));
byId('reset').addEventListener('click', () => {
  for (const field of [target, ...passes]) field.value = field.defaultValue;
  render();
});
render();
