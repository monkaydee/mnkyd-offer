const btn = document.querySelector('button');
btn.addEventListener('click', async () => {
  const lines = [
    ['Task summary', document.getElementById('summary').value.trim()],
    ['Deadline', document.getElementById('deadline').value.trim()],
    ['Budget in USDC on Base', document.getElementById('budget').value.trim()],
    ['Links / files', document.getElementById('links').value.trim()],
  ].map(([k, v]) => `${k}:\n${v || '(none)'}`);
  const text = lines.join('\n\n') + '\n\nPayment wallet: 0x9915eEdEaf8ED27e0B5a4d44adB894CDEF0aa17d';
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = 'Copied request text';
    setTimeout(() => btn.textContent = 'Copy request text', 1500);
  } catch {
    alert(text);
  }
});
