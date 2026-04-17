const WHATSAPP_NUMBER = '573105935682';

/* -----------------------------------------------------------------------
   toggleAccordion(n)
   -----------------------------------------------------------------------
   Función única para abrir/cerrar los acordeones de preguntas frecuentes.

   Cómo funciona:
   - Recibe un número (n). 0 corresponde al primer acordeón (sin sufijo),
     1 al segundo, 2 al tercero, etc.
   - Busca el elemento con id="myDropdown{sufijo}" y le hace toggle de la
     clase "show" para mostrarlo u ocultarlo.
   - Busca los iconos .plus-icon{sufijo} y .minus-icon{sufijo} dentro del
     botón y les hace toggle de "hidden" / "show" para cambiar el ícono
     de + a − y viceversa.

   En el HTML, cada botón llama a esta función así:
     onclick="toggleAccordion(0)"   ← primer acordeón
     onclick="toggleAccordion(1)"   ← segundo acordeón
     ... etc.
----------------------------------------------------------------------- */
function toggleAccordion(n) {
  const suffix = n === 0 ? '' : n;

  const dropdown = document.getElementById('myDropdown' + suffix);
  if (!dropdown) return;
  dropdown.classList.toggle('show');

  const plusIcon = document.querySelector('.plus-icon' + suffix);
  const minusIcon = document.querySelector('.minus-icon' + suffix);
  if (plusIcon) plusIcon.classList.toggle('hidden');
  if (minusIcon) minusIcon.classList.toggle('show');
}

/* Cierra todos los acordeones abiertos al hacer click fuera de ellos */
document.addEventListener('click', function (event) {
  if (!event.target.closest('[class^="drop-info"]')) {
    document.querySelectorAll('[class^="button-content"]').forEach(function (el) {
      if (el.classList.contains('show')) {
        el.classList.remove('show');
        const suffix = el.className.replace('button-content', '').trim().split(' ')[0];
        const plusIcon = document.querySelector('.plus-icon' + suffix);
        const minusIcon = document.querySelector('.minus-icon' + suffix);
        if (plusIcon) plusIcon.classList.remove('hidden');
        if (minusIcon) minusIcon.classList.remove('show');
      }
    });
  }
});

/* -----------------------------------------------------------------------
   Formulario de contacto → WhatsApp
   Toma nombre, correo y mensaje del formulario y abre WhatsApp Web con
   un mensaje prellenado.
----------------------------------------------------------------------- */
const eventoEnviar = document.getElementById('send');
if (eventoEnviar) {
  eventoEnviar.addEventListener('click', function () {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Hola!%20Mi%20Nombre%20es%20${encodeURIComponent(name)}%20y%20mi%20correo%20es%20${encodeURIComponent(email)},%20Asunto:%20${encodeURIComponent(message)}`,
      '_blank',
    );
  });
}
