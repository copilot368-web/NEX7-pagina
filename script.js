document.getElementById('year').textContent = new Date().getFullYear();

const contactForm = document.querySelector('form:not(.chatbot-form)');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Gracias por tu mensaje. NEX7 te responderá pronto.');
    contactForm.reset();
  });
}

const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotPanel = document.getElementById('chatbotPanel');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotForm = document.getElementById('chatbotForm');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotMessages = document.getElementById('chatbotMessages');

function addMessage(text, sender) {
  const message = document.createElement('div');
  message.className = `message ${sender}`;
  message.textContent = text;
  chatbotMessages.appendChild(message);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getBotResponse(input) {
  const text = input.trim().toLowerCase();

  const patterns = [
    {
      regex: /\b(hola|buenos|buenas|saludos|ayuda|inicio|hey)\b/,
      response: 'Hola, soy el asistente de NEX7. Puedo ayudarte con servicios, contacto, ubicación, cotizaciones y más.'
    },
    {
      regex: /\b(servicio|servicios|ofrecemos|ofrece|hacemos|desarrollo|soporte|automatización|consultoría|experiencia)\b/,
      response: 'NEX7 ofrece desarrollo web, soporte IT, automatización de procesos y consultoría digital para empresas.'
    },
    {
      regex: /\b(contacto|correo|email|mensaje|llamar|teléfono|telefono|whatsapp|sistema de contacto)\b/,
      response: 'Puedes escribirnos a NEX7company@gmail.com o llamarnos al +51 999 999 999. Estamos listos para ayudarte.'
    },
    {
      regex: /\b(dónde|ubicado|ubicación|dirección|Lima|Perú|ciudad|remota|remoto)\b/,
      response: 'NEX7 está ubicada en Lima, Perú, y también atiende proyectos de forma remota para clientes en cualquier lugar.'
    },
    {
      regex: /\b(precio|cotización|presupuesto|cotizar|costo|valor|tarifa|estimación)\b/,
      response: 'Para cotizar tu proyecto, cuéntanos tu idea y requerimientos y te enviaremos una propuesta personalizada.'
    },
    {
      regex: /\b(empresa|quién|quienes|acerca|nosotros|historia|misión|visión|valores)\b/,
      response: 'NEX7 es una empresa informática enfocada en soluciones tecnológicas confiables, modernas y escalables para negocios.'
    }
  ];

  for (const item of patterns) {
    if (item.regex.test(text)) {
      return item.response;
    }
  }

  return 'No entendí muy bien tu pregunta. Prueba con algo como: ¿Qué servicios ofrecen?, ¿Cómo los contacto? o ¿Cuánto cuesta un sitio web?';
}

if (chatbotToggle && chatbotPanel && chatbotClose && chatbotForm && chatbotInput && chatbotMessages) {
  chatbotToggle.addEventListener('click', () => {
    chatbotPanel.classList.toggle('open');
  });

  chatbotClose.addEventListener('click', () => {
    chatbotPanel.classList.remove('open');
  });

  chatbotForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const userText = chatbotInput.value.trim();

    if (!userText) {
      return;
    }

    addMessage(userText, 'user');
    chatbotInput.value = '';

    setTimeout(() => {
      addMessage(getBotResponse(userText), 'bot');
    }, 400);
  });
}
