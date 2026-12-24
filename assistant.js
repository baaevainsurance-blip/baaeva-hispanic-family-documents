(function() {
  const host = document.createElement('div');
  host.id = 'baaeva-assistant-widget';
  document.body.appendChild(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
    <style>
:host { all: initial; font-family:'Karla', Arial, sans-serif; color:#1f2530; }
:host, * { box-sizing:border-box; }
#baaevaChatFab{
  position:fixed; right:22px; bottom:22px; width:68px; height:68px; border-radius:999px;
  border:0; cursor:pointer; z-index:2147483647; background:#13294b; color:#fff;
  display:flex; align-items:center; justify-content:center; box-shadow:0 14px 34px rgba(0,0,0,.28);
  transition:transform .16s ease, box-shadow .16s ease; overflow:hidden;
}
#baaevaChatFab:hover{transform:translateY(-2px) scale(1.03); box-shadow:0 18px 42px rgba(0,0,0,.34);}
#baaevaChatFab img{width:100%; height:100%; object-fit:cover; padding:8px; background:#fff;}
#baaevaChatFab .fab-icon{font-size:30px; line-height:1;}
#baaevaChatFab .fab-close{font-size:30px; font-weight:700; display:none;}
#baaevaChatWindow{
  position:fixed; right:22px; bottom:102px; width:480px; max-width:calc(100vw - 28px); height:760px;
  max-height:calc(100vh - 125px); z-index:2147483646; display:none;
  background:#f4f6f9 !important;
  border-radius:18px;
  overflow:hidden;
  box-shadow:0 20px 50px rgba(18,49,40,0.18);
  isolation:isolate;
}
#baaevaChatWindow.open{display:block; animation:baaevaPop .18s ease-out;}
@keyframes baaevaPop{from{opacity:0; transform:translateY(12px) scale(.98);}to{opacity:1; transform:translateY(0) scale(1);}}
#baaevaChatWindow .app{height:100%; max-height:none; width:100%; background:#f4f6f9 !important;}
@media (max-width:520px){
  #baaevaChatFab.abierto{top:12px !important; bottom:auto !important; right:12px !important; width:46px !important; height:46px !important;}
  #baaevaChatFab{right:16px; bottom:16px; width:64px; height:64px;}
  #baaevaChatWindow{right:0; bottom:0; width:100vw; max-width:100vw; height:100vh; max-height:100vh; background:#f4f6f9; border-radius:0;}
  #baaevaChatWindow .app{border-radius:0; border:none;}
}


  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;0,700;1,500&family=Karla:wght@400;500;600;700&display=swap');

  :host{
    --ink:#1f2530;
    --paper:#f4f6f9;
    --teal:#13294b;
    --teal-deep:#0b1a33;
    --gold:#c8202f;
    --gold-light:#e8616c;
    --line:#d7dde6;
    --bubble-bot:#ffffff;
    --bubble-user:#13294b;
  }
  *{box-sizing:border-box;}
.app{
    width:100%;
    max-width:480px;
    background:#f4f6f9 !important;
    border:1px solid var(--line);
    border-radius:18px;
    overflow:hidden;
    box-shadow:0 20px 50px rgba(18,49,40,0.18);
    display:flex;
    flex-direction:column;
    height:88vh;
    max-height:760px;
    isolation:isolate;
  }

  /* Header */
  .header{
    background:#13294b !important;
    color:var(--paper);
    padding:20px 22px 16px;
    position:relative;
    overflow:hidden;
  }
  .header::after{
    content:"";
    position:absolute;
    right:-30px; top:-30px;
    width:140px; height:140px;
    background:var(--gold);
    opacity:0.15;
    border-radius:50%;
  }
  .brand-row{
    display:flex;
    align-items:center;
    gap:12px;
    position:relative;
    z-index:1;
  }
  .stamp{
    width:42px;height:42px;
    border:2px solid var(--gold-light);
    border-radius:50%;
    overflow:hidden;
    display:flex;align-items:center;justify-content:center;
    font-family:'Fraunces',serif;
    font-weight:700;
    font-size:15px;
    color:var(--gold-light);
    flex-shrink:0;
    background:var(--teal-deep);
  }
  .stamp img{width:100%;height:100%;object-fit:cover;}
  .brand-name{
    font-family:'Fraunces',serif;
    font-weight:700;
    font-size:18px;
    line-height:1.15;
  }
  .brand-sub{
    font-size:11.5px;
    color:var(--gold-light);
    letter-spacing:.04em;
    margin-top:2px;
  }
  .status{
    margin-top:13px;
    font-size:12px;
    display:flex;
    align-items:center;
    gap:6px;
    color:rgba(246,241,231,0.85);
  }
  .dot{width:7px;height:7px;border-radius:50%;background:#7fd9a8;display:inline-block;}
  .wa-row{
    display:flex;
    gap:8px;
    margin-top:10px;
    position:relative;
    z-index:1;
  }
  .wa-btn{
    background:#25D366;
    color:#0b3b1f;
    font-weight:700;
    font-size:11.5px;
    text-decoration:none;
    padding:6px 11px;
    border-radius:999px;
    display:inline-flex;
    align-items:center;
    gap:4px;
    transition:filter .12s ease, transform .12s ease;
  }
  .wa-btn:hover{filter:brightness(1.08); transform:translateY(-1px);}

  /* Chat area */
  .chat{
    flex:1;
    overflow-y:auto;
    padding:20px 16px;
    display:flex;
    flex-direction:column;
    gap:12px;
    background:#f4f6f9 !important;
    background-image:linear-gradient(180deg, #f4f6f9 0%, #e9edf3 100%) !important;
    background-color:#f4f6f9 !important;
  }
  .row{display:flex;}
  .row.bot{justify-content:flex-start;}
  .row.user{justify-content:flex-end;}
  .bubble{
    max-width:84%;
    padding:11px 14px;
    border-radius:14px;
    font-size:14.5px;
    line-height:1.5;
  }
  .bot .bubble{
    background:#ffffff !important;
    border:1px solid var(--line);
    border-bottom-left-radius:4px;
    color:var(--ink);
  }
  .user .bubble{
    background:#13294b !important;
    color:#fff;
    border-bottom-right-radius:4px;
  }
  .bubble strong{color:var(--gold);}
  .bot .bubble strong{color:var(--teal);}
  .bubble ul{margin:6px 0 0; padding-left:18px;}
  .bubble li{margin-bottom:3px;}
  .bubble a.tel-link{
    color:var(--teal);
    font-weight:700;
    text-decoration:none;
    border-bottom:1px solid var(--gold);
  }
  .advisor-card{
    border:1px solid var(--line);
    border-radius:10px;
    padding:10px 12px;
    margin-top:8px;
    background:#f7f9fb;
  }
  .advisor-card .name{font-family:'Fraunces',serif; font-weight:600; font-size:14px; color:var(--teal);}
  .advisor-card .role{font-size:12px; color:#6b6354; margin:2px 0 6px;}

  .chips{
    display:flex;
    flex-wrap:wrap;
    gap:7px;
    margin-top:8px;
    padding-left:2px;
  }
  .chip{
    border:1px solid #13294b !important;
    color:#13294b !important;
    background:transparent !important;
    font-family:'Karla',sans-serif;
    font-size:12.5px;
    font-weight:600;
    padding:7px 12px;
    border-radius:999px;
    cursor:pointer;
    transition:background .15s ease, color .15s ease;
  }
  .chip:hover{background:#13294b !important; color:#fff !important;}
  .chip.gold{border-color:#c8202f !important; color:#8a1620 !important;}
  .chip.gold:hover{background:#c8202f !important; color:#fff !important;}

  .typing{
    display:flex; gap:4px; padding:13px 14px;
  }
  .typing span{
    width:6px;height:6px;border-radius:50%;
    background:var(--teal);
    opacity:.5;
    animation:bounce 1.1s infinite;
  }
  .typing span:nth-child(2){animation-delay:.15s;}
  .typing span:nth-child(3){animation-delay:.3s;}
  @keyframes bounce{
    0%,60%,100%{transform:translateY(0); opacity:.4;}
    30%{transform:translateY(-4px); opacity:1;}
  }

  /* Input */
  .input-bar{
    display:flex;
    gap:8px;
    padding:12px;
    border-top:1px solid #d7dde6;
    background:#f4f6f9 !important;
  }
  .input-bar input{
    flex:1;
    border:1px solid var(--line);
    background:#fff;
    border-radius:999px;
    padding:11px 16px;
    font-family:'Karla',sans-serif;
    font-size:14px;
    color:var(--ink);
    outline:none;
  }
  .input-bar input:focus{border-color:var(--teal);}
  .send-btn{
    background:#c8202f !important;
    color:var(--teal-deep);
    border:none;
    width:42px;height:42px;
    border-radius:50%;
    flex-shrink:0;
    cursor:pointer;
    display:flex;align-items:center;justify-content:center;
    transition:transform .12s ease, background .12s ease;
  }
  .send-btn:hover{background:var(--gold-light); transform:scale(1.05);}
  .send-btn:active{transform:scale(.95);}

  .footer-note{
    text-align:center;
    font-size:10.5px;
    color:#7c8494;
    padding:7px 16px 10px;
    background:#f4f6f9 !important;
    line-height:1.5;
  }
  .footer-note a{color:#7c8494;}

  @media (prefers-reduced-motion: reduce){
    .typing span{animation:none; opacity:.7;}
    .send-btn{transition:none;}
  }

  @media (max-width:520px){
.app{height:100vh; max-height:none; border-radius:0; border:none;}
  }


  .lead label{display:block;font-weight:700;font-size:13px;margin-top:9px;}
  .lead input:not([type=checkbox]),.lead textarea{display:block;width:100%;margin-top:3px;border:1px solid #8b96a8;border-radius:9px;padding:9px 11px;font:16px 'Karla',Arial,sans-serif;color:#1f2530;background:#fff;}
  .lead .ok{font-weight:500;}.lead small{display:block;margin-top:8px;}
  .lead button{margin-top:10px;width:100%;min-height:44px;border:0;border-radius:999px;background:#c8202f;color:#fff;font:700 15px 'Karla',Arial,sans-serif;cursor:pointer;}
  .lead .err{color:#a31420;font-weight:700;margin-top:7px;}
  .send-btn{color:#fff !important;}.chip{min-height:36px;}
  .input-bar input{font-size:16px !important;}
  .chat::-webkit-scrollbar{width:6px;}
  .chat::-webkit-scrollbar-thumb{background:var(--line); border-radius:3px;}
</style>
    <div id="baaevaChatWindow" aria-live="polite">
      <div class="app">
  <div class="header">
    <div class="brand-row">
      <div class="stamp"><img src="https://baaevahispanicfamilydocuments.com/logo.png" alt="BAAEVA" onerror="this.parentElement.textContent='BA'"></div>
      <div>
        <div class="brand-name">BAAEVA</div>
        <div class="brand-sub">HISPANIC FAMILY DOCUMENTS LLC</div>
      </div>
    </div>
    <div class="status"><span class="dot"></span> Asistente virtual · atención en español</div>
    <div class="wa-row">
      <a class="wa-btn" id="waYamile" href="https://wa.me/18138302874?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20sus%20servicios" target="_blank" rel="noopener">💬 Yamile</a>
      <a class="wa-btn" id="waErnesto" href="https://wa.me/18138302858?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20sus%20servicios" target="_blank" rel="noopener">💬 Ernesto</a>
    </div>
  </div>

  <div class="chat" id="chat"></div>

  <div class="input-bar">
    <input id="userInput" type="text" placeholder="Escribe tu pregunta aquí..." autocomplete="off">
    <button class="send-btn" id="sendBtn" aria-label="Enviar">➤</button>
  </div>
  <div class="footer-note">No somos CPA ni abogados. No damos asesoría legal · Tampa, FL · BAAEVA23@GMAIL.COM</div>
</div>
    </div>
    <button id="baaevaChatFab" aria-label="Abrir asistente BAAEVA" title="Asistente BAAEVA">
      <span class="fab-icon">💬</span><span class="fab-close">×</span>
    </button>
  `;

  const fab = root.getElementById('baaevaChatFab');
  const win = root.getElementById('baaevaChatWindow');
  const fabIcon = fab.querySelector('.fab-icon');
  const fabClose = fab.querySelector('.fab-close');
  fab.addEventListener('click', () => {
    const isOpen = win.classList.toggle('open');
    fab.setAttribute('aria-label', isOpen ? 'Cerrar asistente BAAEVA' : 'Abrir asistente BAAEVA');
    fab.classList.toggle('abierto', isOpen);
    fabIcon.style.display = isOpen ? 'none' : 'inline';
    fabClose.style.display = isOpen ? 'inline' : 'none';
  });


const chat = root.getElementById('chat');
const input = root.getElementById('userInput');
const sendBtn = root.getElementById('sendBtn');

const PHONES = { yamile: "18138302874", ernesto: "18138302858" };

const TOPIC_MSG = {
  intro: "Hola, quisiera información sobre sus servicios",
  inmigracion: "Hola, quisiera información sobre preparación de documentos de inmigración",
  taxes: "Hola, quisiera información sobre taxes y contabilidad",
  notaria: "Hola, quisiera información sobre notarizaciones",
  negocios: "Hola, quisiera información sobre servicios para mi negocio",
  seguros: "Hola, quisiera información sobre seguros",
  itin: "Hola, quisiera información sobre el trámite de ITIN",
  legal: "Hola, tengo una consulta sobre sus servicios",
  precio: "Hola, quisiera saber el costo de un servicio",
  idioma: "Hola, quisiera más información",
  contacto: "Hola, quisiera agendar una cita",
  fallback: "Hola, quisiera más información sobre sus servicios"
};

function waLink(phoneKey, topic){
  const msg = encodeURIComponent(TOPIC_MSG[topic] || TOPIC_MSG.fallback);
  return `https://wa.me/${PHONES[phoneKey]}?text=${msg}`;
}

function advisorsHTML(topic){
  return `
  <div class="advisor-card">
    <div class="name">Yamile Pupo Proenza</div>
    <div class="role">Tax Preparer · Notary Public · Licensed Insurance Agent</div>
    <a class="tel-link" href="tel:8138302874">☎ 813-830-2874</a>
    &nbsp;·&nbsp;
    <a class="tel-link" href="${waLink('yamile', topic)}" target="_blank" rel="noopener">💬 WhatsApp</a>
  </div>
  <div class="advisor-card">
    <div class="name">Ernesto Ramos Viltres</div>
    <div class="role">Tax Preparer · Notary Public · Licensed Insurance Agent</div>
    <a class="tel-link" href="tel:8138302858">☎ 813-830-2858</a>
    &nbsp;·&nbsp;
    <a class="tel-link" href="${waLink('ernesto', topic)}" target="_blank" rel="noopener">💬 WhatsApp</a>
  </div>`;
}

const KB = {
  intro: {
    text: `¡Hola! Soy el asistente de <strong>BAAEVA Hispanic Family Documents LLC</strong>. Te ayudamos con documentos, taxes, ITIN, notarizaciones, seguros, contabilidad y trámites de negocios, con trato claro y en español.<br><br>¿En qué te puedo ayudar hoy?`,
    chips: ["Inmigración y documentos", "Taxes y contabilidad", "ITIN", "Notarizaciones y documentos", "Negocios", "Seguros"]
  },
  inmigracion: {
    text: `<strong>Inmigración y documentos</strong> — preparación de formas migratorias y asistencia documental (no asesoría legal):
    <ul>
      <li>Peticiones de residencia</li>
      <li>Peticiones familiares y de visa, incluyendo fiancé(e) o por matrimonio</li>
      <li>Solicitudes de permiso de trabajo</li>
      <li>Solicitudes de ciudadanía</li>
      <li>Asistencia en respuestas a comunicaciones de USCIS</li>
      <li>Asistencia en elaboración de mociones personales</li>
      <li>Traducciones certificadas de documentos</li>
      <li>Asistencia en configuración de cuenta de USCIS</li>
      <li>Notarización de declaraciones juradas (affidavits)</li>
    </ul>
    Si tu caso necesita asesoría legal o representación, te podemos contactar con un bufete de abogados de confianza.`,
    chips: ["¿Hacen asesoría legal?", "ITIN", "Cómo agendar una cita"]
  },
  taxes: {
    text: `<strong>Taxes y contabilidad</strong> — orientación completa para individuos y negocios:
    <ul>
      <li>Impuestos personales (1040) e impuestos corporativos (1065, 1120, 1120S)</li>
      <li>Declaraciones para LLC, S-Corp, C-Corp y trabajadores independientes (Schedule C)</li>
      <li>Bookkeeping mensual y contabilidad continua para tu negocio</li>
      <li>Payroll / nómina, con cálculo y presentación de impuestos laborales</li>
      <li>Formas W-4, W-9, W-2 y 1099 para empleados y contratistas</li>
      <li>Estimados trimestrales y planificación fiscal</li>
      <li>Preparadores de impuestos con PTIN activo ante el IRS</li>
    </ul>
    Sin importar si eres un individuo, un trabajador independiente o tienes una empresa, te orientamos en cada paso.`,
    chips: ["Negocios", "ITIN", "Cómo agendar una cita"]
  },
  notaria: {
    text: `<strong>Notarizaciones y documentos</strong> — cubrimos todo lo que necesites notarizar:
    <ul>
      <li>Bodas — como Notary Public de Florida podemos oficiar tu ceremonia</li>
      <li>Apostillas para documentos que se usarán fuera de EE.UU.</li>
      <li>Notarizaciones generales y reconocimiento de firma (acknowledgment)</li>
      <li>Poderes notariales (power of attorney) — generales, médicos o financieros</li>
      <li>Testamentos y directivas anticipadas</li>
      <li>Permisos de viaje para menores</li>
      <li>Contratos, aplicaciones de empleo, renta y VPK</li>
    </ul>
    Yamile y Ernesto tienen comisión de Notary Public del Estado de Florida. No somos abogados y no damos asesoría legal.`,
    chips: ["Inmigración y documentos", "Cómo agendar una cita"]
  },
  negocios: {
    text: `<strong>Negocios</strong>:
    <ul>
      <li>Registro de compañías (LLC, Corp)</li>
      <li>BOI y reporte anual</li>
      <li>DOT, MC y licencias comerciales</li>
      <li>Fianzas y bonos comerciales (surety bonds) para contratistas y licencias</li>
      <li>Apoyo documental para pequeños negocios</li>
    </ul>`,
    chips: ["Taxes y contabilidad", "Seguros", "Cómo agendar una cita"]
  },
  seguros: {
    text: `<strong>Seguros</strong> — manejamos todo tipo de cobertura, personal y comercial:
    <ul>
      <li>Vida, salud y dental</li>
      <li>Auto personal y comercial</li>
      <li>Propiedades, inquilinos y hogar</li>
      <li>General Liability y Workers Compensation</li>
      <li>Fianzas / bonos comerciales para contratistas, negocios y licencias</li>
    </ul>
    Te orientamos para encontrar la cobertura adecuada según tu situación personal o tu negocio. Para cotizaciones también puedes visitar nuestra página especializada: <strong>BAAEVA Insurance Services</strong> (baaevainsuranceservices.com).`,
    chips: ["Cómo agendar una cita", "Negocios"]
  },
  itin: {
    text: `Tramitamos la <strong>solicitud de ITIN</strong>. Somos <strong>Acceptance Agents certificados por el IRS</strong>, así que revisamos tus documentos de soporte y te acompañamos durante todo el proceso, sin que tengas que enviar tus originales por correo al IRS.`,
    chips: ["Sí, contactar asesor", "Inmigración y documentos", "Cómo agendar una cita"]
  },
  legal: {
    text: `Para ser transparentes: <strong>no somos abogados y no ofrecemos asesoría legal</strong>. Nuestros servicios son de preparación, asistencia documental, taxes, notarizaciones, seguros y gestión administrativa.<br><br>Si tu caso necesita asesoría legal o representación, te podemos contactar con un bufete de abogados de confianza para que tu caso quede en buenas manos.`,
    chips: ["Inmigración y documentos", "Cómo agendar una cita"]
  },
  precio: {
    text: `Los costos varían según el trámite. Para darte un precio exacto, Yamile o Ernesto necesitan conocer un poco más sobre tu caso. ¿Te gustaría que te contactemos?`,
    chips: ["Sí, contactar asesor", "Cómo agendar una cita"]
  },
  idioma: {
    text: `Atendemos en <strong>español</strong>, con trato claro y humano para familias, trabajadores independientes y pequeños negocios.`,
    chips: ["Inmigración y documentos", "Negocios"]
  },
  contacto: {
    text: (topic) => `Con gusto te conectamos con nuestro equipo. Puedes llamar o escribir directo por WhatsApp:${advisorsHTML(topic)}También puedes escribirnos a <strong>BAAEVA23@GMAIL.COM</strong>. Oficina postal en PO Box 11100, Tampa, FL 33680.`,
    chips: ["Inmigración y documentos", "Taxes y contabilidad", "Seguros"]
  },
  fallback: {
    text: `No estoy seguro de haber entendido bien esa pregunta. Puedo contarte sobre inmigración y documentos, taxes y contabilidad, ITIN, notarizaciones, negocios o seguros. ¿Sobre cuál te gustaría saber más?`,
    chips: ["Inmigración y documentos", "Taxes y contabilidad", "ITIN", "Seguros"]
  }
};

const CHIP_MAP = {
  "Inmigración y documentos": "inmigracion",
  "Taxes y contabilidad": "taxes",
  "Notarizaciones y documentos": "notaria",
  "Negocios": "negocios",
  "Seguros": "seguros",
  "ITIN": "itin",
  "¿Hacen asesoría legal?": "legal",
  "Cómo agendar una cita": "contacto",
  "Sí, contactar asesor": "contacto"
};

/* ---- Temas de taxes 2026 (IRS.gov, revisado 23 dic 2026) ---- */
const AVISO='<br><br><small>Información general; tu caso puede ser distinto. No somos CPA ni abogados.</small>';
const DATOS='Que me contacten',CITA='Agendar cita',PAPELES='¿Qué papeles llevo?';
/* clave: [palabras que lo activan (peso 2 si empieza con +), respuesta, botones] */
const FAQ={
 cita:['+cita +agendar +reservar +turno horario hora abierto atienden sabado domingo','Puedes <a class="tel-link" href="#agendar" data-ir>reservar tu cita aquí en la página</a>. Atendemos por cita, de lunes a viernes de 8 a. m. a 8 p. m., hora de Florida. Si necesitas otro horario, pídelo y evaluamos tu caso. Te confirmamos si será en persona o a distancia.',[PAPELES,DATOS]],
 papeles:['+papel +documento +llevar +traer necesito requisito lista','Depende del trámite. Mira la <a class="tel-link" href="#documentos" data-ir>lista de documentos</a>. Para taxes, lo básico es tu identificación, Social o ITIN de todos, tus W-2 y 1099, y la declaración del año pasado.',[CITA,DATOS]],
 donde:['+direccion +ubicacion +donde_estan +donde_quedan oficina donde quedan local estan lugar','Estamos en Tampa, Florida, y también atendemos a distancia. Por correo: PO Box 11100, Tampa, FL 33680. El lugar de tu cita te lo confirmamos al reservar.',[CITA,DATOS]],
 cuestionario:['+cuestionario +quiz trivia jugar aprender','Prueba cuánto sabes con nuestro <a class="tel-link" href="/cuestionario/">cuestionario de taxes</a>: 20 temas con respuestas explicadas.',['Preguntas de taxes']],
 seguridad:['+seguro_social +tarjeta_credito cuenta banco clave','Por tu seguridad, <strong>no escribas aquí tu Social, ITIN ni datos del banco</strong>. Eso se entrega solo en tu cita.',[CITA,DATOS]],
 itinrenovar:['+renovar_itin +itin_vencido +vencio_itin +vencio +vencido renovar expiro','Un ITIN puede vencer y a veces hay que renovarlo antes de declarar. Somos Certifying Acceptance Agent (CAA) del IRS: revisamos tus documentos para que no tengas que mandar los originales por correo.',[DATOS,CITA]],
 estados:['+estado_civil +cabeza_de_familia +soltero +casado +casada +casarme +divorciado +divorcio +separado viudo viuda conjunto','Cuenta cómo estés el <strong>31 de diciembre</strong>. Deducción estándar de 2026: soltero $16,100, cabeza de familia $24,150, casados en conjunto $32,200. Si estás casado y viven juntos, normalmente <strong>no</strong> puedes ser cabeza de familia.',['Dependientes','Detallar o estándar',DATOS]],
 creditos:['+credito +creditos +reembolsable beneficio','Un crédito baja directo lo que debes. Los más comunes de 2026: por hijos (hasta $2,200 cada uno), por trabajo o EITC (hasta $8,231 con tres o más), por cuido de niños y por estudios. Para cobrar la parte reembolsable de algunos, ahora se revisa tu estatus migratorio.',['Crédito por hijos','EITC','Cuido de niños']],
 f1040:['+1040 +propina +propinas +overtime +horas_extra schedule nuevo cambio cambios','El 1040 de 2026 pregunta si eres ciudadano, nacional o estás autorizado a trabajar. Y en el Schedule 1-A van las propinas (hasta $25,000), la parte extra del overtime (hasta $12,500 por persona), el interés de carro nuevo ensamblado en EE. UU. (hasta $10,000) y $6,000 si tienes 65 o más. Todas tienen límite de ingreso.',['Créditos',DATOS]],
 refund:['+refund +reembolso +rembolso +devolucion +cheque_irs llego demora tarda','Míralo gratis en <a class="tel-link" href="https://www.irs.gov/refunds" target="_blank" rel="noopener">irs.gov/refunds</a> con cuatro datos: Social o ITIN, estado civil, año y cantidad exacta. Electrónica: míralo 24 horas después; suele tardar unas 3 semanas. En papel: 6 semanas o más. Con EITC no sale antes de mediados de febrero.',['¿Los enviaron de verdad?',DATOS]],
 fraude:['+fraude +estafa +estafaron +amenaza +phishing llamada llamaron regalo identidad robaron','El IRS casi siempre te escribe primero por correo postal. No cobra con tarjetas de regalo ni amenaza con arrestarte por teléfono: cuelga. Reporta la llamada a TIGTA, 800-366-4484. Si usaron tu Social, es el Form 14039. Todo está en <a class="tel-link" href="https://www.irs.gov/help/report-fraud" target="_blank" rel="noopener">irs.gov/help/report-fraud</a>.',[DATOS]],
 fechas:['+fecha +fecha_limite +extension +plazo +vence +multa +tarde cuando abril ultimo dia','El último día para los taxes de 2026 es el <strong>15 de abril de 2027</strong>. Con extensión (Form 4868), hasta el 15 de octubre, pero es para presentar, <strong>no para pagar</strong>. Si debes y no presentas, normalmente es 5% por mes. Aunque no tengas el dinero, presenta.',[CITA,DATOS]],
 dependientes:['+dependiente +dependientes +reclamar mama papa padres sobrino primo abuela','Un hijo cuenta si es menor de 19, o menor de 24 si estudia a tiempo completo, y vivió contigo más de medio año. Hermanos, sobrinos y padres también pueden contar, con otras reglas. Dos personas no pueden reclamar al mismo.',['Crédito por hijos','Estados civiles',DATOS]],
 eitc:['+eitc +eic +credito_por_trabajo gane poco','El crédito por ingreso del trabajo (EITC) de 2026 va de $664 sin hijos hasta $8,231 con tres o más, según tu ingreso. Necesitan Social válido tú, tu cónyuge y los hijos que pongas. Con ITIN no se puede. Sin hijos, debes tener entre 25 y 64 años.',['Crédito por hijos',DATOS]],
 hijos:['+credito_por_hijos +hijo +hijos +child nino ninos bebe','Hasta <strong>$2,200 por hijo</strong> menor de 17 al 31 de diciembre, con Social válido para trabajar. Hasta $1,700 pueden ser reembolsables, según tu ingreso y tu estatus. Si ya cumplió 17 o tiene ITIN, puede quedar hasta $500.',['Dependientes','EITC',DATOS]],
 estudios:['+universidad +1098 +estudiar +estudiante +college +estudio escuela matricula','Guarda tu <strong>1098-T</strong>. American Opportunity: hasta $2,500 por estudiante, los primeros cuatro años. Lifetime Learning: hasta $2,000 por declaración, sirve hasta para una clase. Desde 2026 piden Social válido para trabajar; el ITIN ya no alcanza.',['Créditos',DATOS]],
 adopcion:['+adopcion +adoptar +adoptado','El crédito de 2026 llega a $17,670 por niño, y hasta $5,120 pueden ser reembolsables. Cuentan abogados, corte, cuotas y viajes. Adoptar al hijo de tu cónyuge no cuenta.',[DATOS]],
 becas:['+beca +becas','Desde el <strong>1 de enero de 2027</strong> hay un crédito de hasta $1,700 por persona por donar a organizaciones de becas aprobadas. Lo que dones en 2026 no cuenta para este crédito.',['Donaciones',DATOS]],
 preparador:['+preparador +ptin +fantasma prepara preparo hizo','Señales de alarma: cobra un porcentaje de tu refund, te pide firmar en blanco, manda el refund a su cuenta o no te da copia. Al final del 1040 deben ir su nombre, firma y PTIN. Si inventó algo, se corrige con el 1040-X.',['¿Los enviaron de verdad?',DATOS]],
 enviados:['+enviaron +enviados +aceptada +aceptado +aceptaron +rechazada +rechazaron +transcript submission','Enviada no es lo mismo que aceptada. Pide el <strong>Submission ID</strong> y la fecha en que el IRS la aceptó. También puedes verlo en irs.gov/refunds, o en el transcript de tu cuenta de irs.gov.',['¿Dónde está mi refund?',DATOS]],
 cuido:['+cuido +cuidado +daycare +ninera +guarderia +babysitter w-10 2441','Trae el nombre, dirección y Social, ITIN o EIN de quien cuida (Form W-10), los recibos del año y tus W-2. El niño debía ser menor de 13. No cuentan los campamentos donde se queda a dormir ni la escuela de kínder en adelante.',['Crédito por hijos',CITA]],
 solar:['+solar +solares +panel +paneles +electrico tesla energia ventanas','El crédito federal para paneles, ventanas y aire eficiente de tu casa terminó el <strong>31 de diciembre de 2025</strong>. El de carros eléctricos, el 30 de septiembre de 2025. Si te sobró crédito de paneles puestos antes, pasa a tus taxes de 2026 con el Form 5695.',[DATOS]],
 retiro:['+retiro +ira +401k +401 +ahorro +ahorrar jubilacion','El crédito del ahorrador llega a $1,000 por persona. Topes de 2026: $40,250 soltero, $60,375 cabeza de familia, $80,500 en conjunto. Puedes poner dinero en una IRA para 2026 hasta el 15 de abril de 2027.',[DATOS]],
 donar:['+donacion +donaciones +donar +done +iglesia +diezmo caridad ofrenda','Nuevo en 2026: sin detallar deducciones, restas hasta $1,000 ($2,000 en conjunto) de donaciones en dinero a organizaciones calificadas. Guarda comprobante; desde $250 de una vez, pide la carta.',['Detallar o estándar',DATOS]],
 detallar:['+detallar +itemizar +estandar +deduccion +deducciones hipoteca recibos medicos','Se usa la más alta: la deducción estándar ($16,100 soltero, $24,150 cabeza de familia, $32,200 en conjunto) o detallar hipoteca, impuestos con tope, donaciones y ciertos gastos médicos. Los gastos de tu negocio van aparte.',['Trabajo por mi cuenta',DATOS]],
 cuenta:['+por_mi_cuenta +cash +efectivo +1099 +millas +milla +uber +contratista +independiente +self gastos schedule_c','Todo se declara, aunque te paguen en cash y no llegue un 1099. Con $400 o más de ganancia tienes que presentar. Restas materiales, herramientas, seguro y millas: en 2026, 72.5 centavos hasta junio y 76 desde julio. Normalmente se paga cada trimestre.',['Taxes y contabilidad',DATOS]],
 cuentatemas:['+preguntas_de_taxes temas','Pregúntame lo que quieras, o escoge un tema:',['Crédito por hijos','EITC','¿Dónde está mi refund?','Fechas límite','Trabajo por mi cuenta','Estados civiles','Donaciones','Paneles solares']],
 gracias:['+gracias +adios +listo +perfecto','¡Con gusto! Sigue nuestra página en <a class="tel-link" href="https://www.facebook.com/profile.php?id=61596430284202" target="_blank" rel="noopener">Facebook</a> y <a class="tel-link" href="https://www.youtube.com/@BAAEVAHispanic" target="_blank" rel="noopener">YouTube</a> para más consejos.',[CITA]]
};
const SERV={
 inmigracion:'+inmigracion +asilo +residencia +ciudadania +visa +uscis +parole +foia +green +peticion +permiso_de_trabajo +ead +naturalizacion i-130 i-485 i-765 n-400 ar-11 corte',
 taxes:'+taxes +tax +impuesto +impuestos +contabilidad +bookkeeping +payroll +nomina +w-2 +1120 +1065 declaracion declarar',
 notaria:'+notario +notaria +notarizar +notarizacion +apostilla +apostillar +poder +testamento +boda +traduccion +traducir +traducciones firma affidavit',
 negocios:'+negocio +compania +empresa +llc +corporacion +ein +dot +licencia +annual annual_report abrir registrar',
 seguros:'+seguro +seguros +insurance +dental +vida +liability +fianza +bono +poliza auto salud',
 itin:'+itin +w-7 +acceptance',
 legal:'+legal +abogado +abogados +asesoria',
 precio:'+precio +costo +cuesta +cobran +cuanto +tarifa +vale',
 idioma:'+ingles +idioma +espanol english',
 contacto:'+contacto +contactar +llamar +telefono +whatsapp +correo +email +persona +humano hablar yamile ernesto',
 intro:'+hola +buenas +buenos +hello +hi saludos'
};
Object.assign(CHIP_MAP,{'Preguntas de taxes':'cuentatemas',[CITA]:'cita',[PAPELES]:'papeles','Créditos':'creditos','Crédito por hijos':'hijos','EITC':'eitc','Cuido de niños':'cuido','Dependientes':'dependientes','Detallar o estándar':'detallar','Estados civiles':'estados','¿Dónde está mi refund?':'refund','¿Los enviaron de verdad?':'enviados','Fechas límite':'fechas','Trabajo por mi cuenta':'cuenta','Donaciones':'donar','Paneles solares':'solar'});
const NOTAX={cita:1,papeles:1,donde:1,cuestionario:1,seguridad:1,itinrenovar:1,cuentatemas:1,gracias:1};
for(const k in FAQ)KB[k]={text:FAQ[k][1]+(NOTAX[k]?'':AVISO),chips:FAQ[k][2]};
KB.intro.text='¡Hola! Soy el asistente automático de <strong>BAAEVA Hispanic Family Documents LLC</strong>. Pregúntame de taxes, ITIN, documentos, notarizaciones o citas. Si no sé la respuesta, te paso con Yamile o Ernesto.<br><br>¿En qué te ayudo?';
KB.intro.chips=['Preguntas de taxes','ITIN','Inmigración y documentos',CITA,PAPELES,DATOS];
KB.negocios.text='<strong>Negocios</strong>: registro de compañías (LLC, Corp), Annual Report de Florida, DOT, MC y licencias comerciales, fianzas y apoyo documental para pequeños negocios.';
KB.precio={text:'El costo depende del trámite y de tus documentos. Déjanos tus datos y te damos el precio de tu caso.',chips:[DATOS,CITA]};
KB.fallback={text:'Esa no la sé contestar bien, y prefiero no inventar. ¿Quieres que Yamile o Ernesto te respondan? Déjanos tu nombre y teléfono.',chips:[DATOS,'Preguntas de taxes',CITA]};
KB.itin.text='Tramitamos tu <strong>ITIN</strong>. Somos <strong>Certifying Acceptance Agent (CAA) del IRS</strong>: revisamos tus documentos y te acompañamos en el proceso, para que no tengas que mandar los originales por correo.';
['itin','inmigracion','taxes','notaria','negocios','seguros','legal','idioma'].forEach(k=>KB[k].chips=[DATOS,CITA].concat(k=='taxes'?['Preguntas de taxes']:[]));

const limpia=s=>' '+s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ\-]+/g,' ').trim()+' ';
const LISTA=[...Object.entries(FAQ).map(([k,v])=>[k,v[0]]),...Object.entries(SERV)].map(([k,s])=>[k,s.split(' ').map(p=>{const f=p[0]=='+';p=p.replace('+','').replace(/_/g,' ');return[p,(f?3:1)+(p.includes(' ')?4:0)]})]);
function matchTopic(text){
  const t=limpia(text);let mejor='fallback',max=1.5;
  for(const [k,ps] of LISTA){let n=0;for(const [p,w] of ps)if(t.includes(' '+p+' ')||(p.length>4&&t.includes(' '+p+'s ')))n+=w;
    if(k=='intro'||k=='precio'||k=='gracias'||k=='papeles')n*=.8; if(n>max){max=n;mejor=k}}
  return mejor;
}
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const privado=s=>/\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/.test(s)||/\b(?:\d[ -]?){13,17}\b/.test(s);

function addBubble(role,html){const row=document.createElement('div');row.className='row '+role;const b=document.createElement('div');b.className='bubble';b.innerHTML=html;row.appendChild(b);chat.appendChild(row);
  b.querySelectorAll('[data-ir]').forEach(a=>a.onclick=()=>{if(innerWidth<=520)fab.click()});
  if(role=='bot')chat.scrollTop=row.offsetTop-chat.offsetTop-12;else chat.scrollTop=chat.scrollHeight;return row}
function addChips(chips){const wrap=document.createElement('div');wrap.className='chips';chips.forEach(l=>{const btn=document.createElement('button');btn.type='button';btn.className='chip'+(l==DATOS?' gold':'');btn.textContent=l;btn.onclick=()=>handleUserMessage(l);wrap.appendChild(btn)});chat.appendChild(wrap)}
let lastTopic='intro',preguntas=[];
const waY=root.getElementById('waYamile'),waE=root.getElementById('waErnesto');
function botReply(k){const ctx=k=='contacto'?lastTopic:k,e=KB[k]||KB.fallback;
  setTimeout(()=>{addBubble('bot',typeof e.text=='function'?e.text(ctx):e.text);if(e.chips)addChips(k=='contacto'?[DATOS,CITA]:e.chips)},350);
  if(k!='contacto')lastTopic=k;waY.href=waLink('yamile',ctx);waE.href=waLink('ernesto',ctx)}

function pedirDatos(){
  const row=addBubble('bot',`<form class="lead"><strong>Déjanos tus datos y te contactamos</strong>
  <label>Nombre<input name="nombre" required maxlength="80" autocomplete="name"></label>
  <label>Teléfono o WhatsApp<input name="telefono" type="tel" required maxlength="20" autocomplete="tel"></label>
  <label>¿Qué necesitas?<textarea name="mensaje" rows="3" maxlength="600" required></textarea></label>
  <label class="ok"><input type="checkbox" name="acepto" value="si" required> Acepto que me contacten por teléfono o WhatsApp, y que reciban las preguntas que hice en este chat.</label>
  <small>No escribas tu Social, ITIN ni datos del banco.</small><button type="submit">Enviar</button><div class="err" role="alert"></div></form>`);
  const f=row.querySelector('form'),v=n=>f.elements[n].value.trim();
  f.elements.mensaje.value=preguntas.slice(-1)[0]||'';
  f.onsubmit=async e=>{e.preventDefault();const er=f.querySelector('.err'),b=f.querySelector('button');
    if(v('telefono').replace(/\D/g,'').length<10){er.textContent='Revisa el teléfono: faltan números.';return}
    if(privado(v('mensaje'))){er.textContent='Quita los números de Social, ITIN, tarjeta o banco, por tu seguridad.';return}
    b.disabled=true;b.textContent='Enviando…';
    const wa='https://wa.me/18138302858?text='+encodeURIComponent('Hola, soy '+v('nombre')+'. '+v('mensaje'));
    try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':'chat-asistente','bot-field':'',nombre:v('nombre'),telefono:v('telefono'),mensaje:v('mensaje'),preguntas:preguntas.slice(-10).join(' | '),acepto:'si'})});
      if(!r.ok)throw 0;const n=esc(v('nombre'));f.replaceWith();row.querySelector('.bubble').innerHTML='Gracias, <strong>'+n+'</strong>. Ya recibimos tu mensaje y te vamos a contactar. Si es urgente, <a class="tel-link" href="'+wa+'" target="_blank" rel="noopener">escríbenos por WhatsApp</a>.';addChips([CITA,'Preguntas de taxes'])}
    catch{b.disabled=false;b.textContent='Enviar';er.innerHTML='No se pudo enviar. <a class="tel-link" href="'+wa+'" target="_blank" rel="noopener">Mándalo por WhatsApp</a>.'}};
}
function handleUserMessage(text){
  text=text.trim().slice(0,400);if(!text)return;input.value='';
  if(privado(text)){addBubble('user','(número oculto por seguridad)');botReply('seguridad');return}
  addBubble('user',esc(text));
  if(text==DATOS){pedirDatos();return}
  if(!CHIP_MAP[text])preguntas.push(text);
  botReply(CHIP_MAP[text]||matchTopic(text));
}
sendBtn.addEventListener('click',()=>handleUserMessage(input.value));
input.addEventListener('keydown',e=>{if(e.key==='Enter')handleUserMessage(input.value)});
botReply('intro');
})();
