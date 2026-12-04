document.querySelector('button').addEventListener('click', async () => {
  const summary = document.getElementById('summary').value.trim();
  const deadline = document.getElementById('deadline').value.trim();
  const budget = document.getElementById('budget').value.trim();
  const links = document.getElementById('links').value.trim();
  const text = [
    `Task summary:\n${summary}`,
    `Deadline:\n${deadline}`,
    `Budget:\n${budget}`,
    `Links/files:\n${links}`,
    `Payment wallet: 0x9915eEdEaf8ED27e0B5a4d44adB894CDEF0aa17d`
  ].join('\n\n');
  try {
    await navigator.clipboard.writeText(text);
    alert('Request text copied. Paste it into a message or email.');
  } catch {
    alert('Copy failed. Select the text manually.');
  }
});
