function markActive(activeId, otherId){
  document.getElementById(activeId).classList.add('active');
  document.getElementById(otherId).classList.remove('active');
}
function toggleTutor(show){
  document.getElementById('tutorField').classList.toggle('show', show);
}

document.getElementById('formSection').addEventListener('submit', function(e){
  e.preventDefault();

  const tipo = document.querySelector('input[name="tipo"]:checked')?.value || '—';
  const nombre = document.getElementById('nombre').value || '—';
  const now = new Date();
  const fecha = now.toLocaleDateString('es-PE', { day:'2-digit', month:'2-digit', year:'numeric' });
  const seq = String(Math.floor(1000 + Math.random()*8999));
  const code = 'WAA-' + now.getFullYear() + String(now.getMonth()+1).padStart(2,'0') + String(now.getDate()).padStart(2,'0') + '-' + seq;

  document.getElementById('tkCode').textContent = code;
  document.getElementById('tkDate').textContent = fecha;
  document.getElementById('tkTipo').textContent = tipo;
  document.getElementById('tkNombre').textContent = nombre;
  document.getElementById('tkSeal').textContent = seq;
  document.getElementById('tkSummary').textContent = tipo + ' registrado correctamente. Guarda este número para dar seguimiento.';

  document.getElementById('formSection').classList.add('hidden');
  document.getElementById('confirmation').style.display = 'block';
  window.scrollTo({ top: document.getElementById('confirmation').offsetTop - 40, behavior:'smooth' });
});

function resetForm(){
  document.getElementById('formSection').reset();
  document.getElementById('formSection').classList.remove('hidden');
  document.getElementById('confirmation').style.display = 'none';
  document.getElementById('optReclamo').classList.remove('active');
  document.getElementById('optQueja').classList.remove('active');
  toggleTutor(false);
  window.scrollTo({ top:0, behavior:'smooth' });
}
