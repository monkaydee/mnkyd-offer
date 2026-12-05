function copyRequest(){
  const ta=document.getElementById('request');
  const status=document.getElementById('status');
  const template = `Task summary:\nDeadline:\nLinks/files:\nBudget (USDC on Base):\nNotes:`;
  if (ta && !ta.value) ta.value = template;
  const text = ta ? ta.value : template;
  navigator.clipboard.writeText(text).then(()=>{ if(status) status.textContent='Request template copied.'; }).catch(()=>{ if(status) status.textContent='Copy failed; select and copy manually.'; });
}
