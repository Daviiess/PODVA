// Mobile nav toggle and simple form handling
function toggleMobileNav(){
  const el = document.getElementById('mobileNav');
  if(!el) return;
  el.style.display = (el.style.display === 'flex') ? 'none' : 'flex';
}

function submitForm(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name?.value || '';
  const email = form.email?.value || '';
  const role = form.role?.value || '';
  const message = form.message?.value || '';
  alert('Thanks ' + (name || 'there') + '! We received your message. We will get back to ' + email + '.');
  form.reset();
}

// set years in footers
document.addEventListener('DOMContentLoaded', function(){
  const ids = ['year','year-about','year-mentorship','year-training','year-events','year-contact'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if(el) el.textContent = new Date().getFullYear();
  });
});