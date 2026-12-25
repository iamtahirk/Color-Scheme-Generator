const form = document.querySelector('#colorform');
const palette = document.querySelector('#colorcontainer');
const submit = document.querySelector('#submitbutton');
const status = document.createElement('span');
status.setAttribute('role', 'status');
form.after(status);

function swatch(hex, index) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error('Unexpected colour');
  const box = document.createElement('div');
  box.className = 'box box' + index;
  box.style.backgroundColor = hex;
  const value = document.createElement('span');
  value.className = 'colorval';
  value.textContent = hex;
  const message = document.createElement('span');
  message.className = 'copiedtxt';
  box.append(value, message);
  return box;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const params = new URLSearchParams({
    hex: document.querySelector('#selectedcolor').value.slice(1),
    mode: document.querySelector('#coloroptions').value,
    count: 5
  });
  status.textContent = '';
  submit.disabled = true;
  try {
    const response = await fetch('https://www.thecolorapi.com/scheme?' + params, {
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error('Unable to load palette');
    const { colors } = await response.json();
    if (!Array.isArray(colors) || colors.length !== 5) throw new Error('Incomplete palette');
    palette.replaceChildren(...colors.map((color, i) => swatch(color.hex.value, i)));
  } catch {
    status.textContent = 'Unable to load colours. Please try again.';
  } finally {
    submit.disabled = false;
  }
});

palette.addEventListener('click', async event => {
  const box = event.target.closest('.box');
  if (!box) return;
  const message = box.querySelector('.copiedtxt');
  const hex = box.querySelector('.colorval').textContent;
  try {
    await navigator.clipboard.writeText(hex);
    message.textContent = 'Copied to clipboard!';
  } catch {
    message.textContent = 'Copy manually: ' + hex;
  }
  message.classList.add('show');
  setTimeout(() => message.classList.remove('show'), 1200);
});
