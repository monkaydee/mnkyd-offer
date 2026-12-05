function fillRequest(){
  const t = document.getElementById('request');
  if (!t) return;
  t.value = `Task summary:\n\nDeadline:\n\nLinks/files:\n\nBudget in USDC on Base:\n\nNotes:\n`;
}
async function copyRequest(){
  const t = document.getElementById('request');
  await navigator.clipboard.writeText(t.value);
  document.getElementById('status').textContent = 'Copied request template to clipboard.';
}
window.addEventListener('DOMContentLoaded', fillRequest);
