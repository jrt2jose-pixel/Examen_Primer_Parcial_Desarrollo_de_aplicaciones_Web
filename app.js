emailjs.init("t3ALAkM5ktEpILsle");

const formSuscripcion = document.getElementById('form-suscripcion');
if (formSuscripcion) {
    formSuscripcion.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const btn = document.getElementById('btn-suscribir');
        const mensajeEstado = document.getElementById('mensaje-estado');
        
        btn.textContent = 'Enviando...';
        btn.disabled = true; 
        mensajeEstado.style.display = 'none';

        const params = {
            to_name: document.getElementById('nombre_usuario').value,
            to_email: document.getElementById('correo_usuario').value,
        };

        const serviceID = 'service_kcqvn0k';
        const templateID = 'template_y1ndo1o';

        emailjs.send(serviceID, templateID, params)
            .then(() => {
                btn.textContent = 'Suscribirse';
                btn.disabled = false;
                mensajeEstado.style.display = 'block';
                mensajeEstado.style.color = '#27ae60';
                mensajeEstado.textContent = '¡Suscripción exitosa! Revisa tu bandeja de entrada.';
                document.getElementById('form-suscripcion').reset(); 
            }, (err) => {
                btn.textContent = 'Suscribirse';
                btn.disabled = false;
                mensajeEstado.style.display = 'block';
                mensajeEstado.style.color = '#c0392b';
                mensajeEstado.textContent = 'Hubo un error al suscribirte. Intenta de nuevo.';
                console.error('Error de EmailJS:', err);
            });
    });
}

const API_KEY = 'AIzaSyDX85ly7irlfwHFd2BwoPMszRr-D2i2ETM';
const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';

const systemPrompt = "Eres el asistente virtual del blog de viajes y portafolio de José Ángel Javier Ruiz. Él es un estudiante dedicado de Ingeniería en Sistemas Computacionales en la División Académica de Ciencia y Tecnologías de la Información de la Universidad Juárez Autónoma de Tabasco (UJAT). Nació en Emiliano Zapata, Tabasco, y vivió su niñez en Playa Larga, Jonuta. Técnicamente, tiene sólidos conocimientos en programación con Python y Java, y está mejorando continuamente sus capacidades en desarrollo web. Además, es un gran entusiasta del hardware; disfruta reparar computadoras y dispositivos variados como bocinas, audífonos y consolas. En su tiempo libre le gusta jugar eFootball, Hell Let Loose y Minecraft. El blog documenta sus viajes, destacando sus visitas a Playa Larga (lugar que aprecia por su biodiversidad y ambiente tranquilo) y Palenque (donde visitó la zona arqueológica y las Cascadas de Agua Azul). Tu trabajo es responder preguntas de los visitantes sobre José Ángel, sus habilidades técnicas, sus hobbies o sus viajes de forma amigable, entusiasta y concisa. Nunca inventes información. Si te preguntan algo que no sabes, invita amablemente al usuario a suscribirse en la página para contactar a José Ángel directamente.";

const chatContainer = document.getElementById('chat-container');
const btnAbrirChat = document.getElementById('btn-abrir-chat');
const btnCerrarChat = document.getElementById('btn-cerrar-chat');
const chatMensajes = document.getElementById('chat-mensajes');
const chatInput = document.getElementById('chat-input');
const btnEnviarChat = document.getElementById('btn-enviar-chat');

if (btnAbrirChat && chatContainer) {
    btnAbrirChat.addEventListener('click', () => chatContainer.classList.remove('chat-oculto'));
    btnCerrarChat.addEventListener('click', () => chatContainer.classList.add('chat-oculto'));

    function agregarMensaje(texto, emisor) {
        const div = document.createElement('div');
        div.classList.add('mensaje', emisor);
        div.textContent = texto;
        chatMensajes.appendChild(div);
        chatMensajes.scrollTop = chatMensajes.scrollHeight;
    }

    async function consultarGemini(pregunta) {
        agregarMensaje(pregunta, 'usuario');
        chatInput.value = '';
        
        const idCarga = 'msg-carga-' + Date.now();
        const divCarga = document.createElement('div');
        divCarga.id = idCarga;
        divCarga.classList.add('mensaje', 'bot');
        divCarga.textContent = 'Escribiendo...';
        chatMensajes.appendChild(divCarga);
        chatMensajes.scrollTop = chatMensajes.scrollHeight;

        const payload = {
            "system_instruction": {
                "parts": [{ "text": systemPrompt }]
            },
            "contents": [{
                "parts": [{ "text": pregunta }]
            }]
        };

        try {
            const respuesta = await fetch(url, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'X-goog-api-key': API_KEY
                },
                body: JSON.stringify(payload)
            });

            const datos = await respuesta.json();
            console.log(datos);
            
            document.getElementById(idCarga).remove();

            if (datos.candidates && datos.candidates.length > 0) {
                const textoIA = datos.candidates[0].content.parts[0].text;
                agregarMensaje(textoIA, 'bot');
            } else {
                agregarMensaje('Hubo un error al procesar la respuesta.', 'bot');
            }
        } catch (error) {
            document.getElementById(idCarga).remove();
            agregarMensaje('Error de conexión. Intenta más tarde.', 'bot');
            console.error(error);
        }
    }

    btnEnviarChat.addEventListener('click', () => {
        const texto = chatInput.value.trim();
        if (texto !== '') {
            consultarGemini(texto);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btnEnviarChat.click();
        }
    });
}