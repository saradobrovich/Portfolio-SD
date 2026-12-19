// Form di contatto con EmailJS (stesso servizio e template del sito attuale)
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contact-form');
  var msg = document.getElementById('form-message');
  if (!form || typeof emailjs === 'undefined') return;
  emailjs.init('U70abOd0ArdnhoMS7');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    emailjs.sendForm('service_portfolio', 'template_za5h3wo', form).then(function () {
      msg.textContent = 'Il tuo messaggio è stato inviato con successo! Ti risponderò il prima possibile.';
      msg.style.color = '#2f6b2f';
      form.reset();
    }, function () {
      msg.textContent = 'Qualcosa è andato storto: ricontrolla che le info siano giuste e riprova.';
      msg.style.color = '#a11';
    });
  });
});
