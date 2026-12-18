const toast = document.getElementById('toast');
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2800)}
document.getElementById('reportBtn').addEventListener('click',()=>showToast('Demo pa lang ito. Sa susunod na version, ikokonekta natin ang report system sa admin panel.'));
document.getElementById('postPrompt').addEventListener('click',()=>showToast('Post creation ay idaragdag natin sa susunod na step.'));
document.querySelectorAll('.nav').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.nav').forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  const view=button.dataset.view;
  if(view!=='home') showToast(view.charAt(0).toUpperCase()+view.slice(1)+' page: idaragdag natin sa susunod na step.');
}));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
