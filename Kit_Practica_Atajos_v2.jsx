import { useState, useCallback } from "react";

// ── DATOS ─────────────────────────────────────────────────────────
// level 1 = imprescindible examen | level 2 = avanzado
const ALL_SHORTCUTS = [
  // ── WINDOWS UNIVERSAL ──────────────────────────────────────────
  { id:1,  keys:"Ctrl + C",       action:"Copiar",                         category:"Windows", sub:"Universal",   hint:"C = Copy",                             level:1 },
  { id:2,  keys:"Ctrl + X",       action:"Cortar",                         category:"Windows", sub:"Universal",   hint:"X tiene forma de tijeras",             level:1 },
  { id:3,  keys:"Ctrl + V",       action:"Pegar",                          category:"Windows", sub:"Universal",   hint:"V = embudo que vierte el contenido",   level:1 },
  { id:4,  keys:"Ctrl + Z",       action:"Deshacer",                       category:"Windows", sub:"Universal",   hint:"Z = última letra = lo ÚLTIMO hecho",   level:1 },
  { id:5,  keys:"Ctrl + Y",       action:"Rehacer",                        category:"Windows", sub:"Universal",   hint:"Y = ¿Y ahora? va después de deshacer", level:1 },
  { id:6,  keys:"Ctrl + A",       action:"Seleccionar todo",               category:"Windows", sub:"Universal",   hint:"A = All (todo en inglés)",             level:1 },
  { id:7,  keys:"Ctrl + S",       action:"Guardar",                        category:"Windows", sub:"Universal",   hint:"S = Save (guardar en inglés)",         level:1 },
  { id:8,  keys:"Ctrl + P",       action:"Imprimir",                       category:"Windows", sub:"Universal",   hint:"P = Print (imprimir en inglés)",       level:1 },
  { id:9,  keys:"Ctrl + N",       action:"Nuevo documento o ventana",      category:"Windows", sub:"Universal",   hint:"N = New (nuevo en inglés)",            level:1 },
  { id:10, keys:"Ctrl + O",       action:"Abrir archivo",                  category:"Windows", sub:"Universal",   hint:"O = Open (abrir en inglés)",           level:1 },
  { id:11, keys:"Ctrl + W",       action:"Cerrar ventana o pestaña",       category:"Windows", sub:"Universal",   hint:"W = Window close",                     level:1 },
  { id:12, keys:"F12",            action:"Guardar como",                   category:"Windows", sub:"Universal",   hint:"F12 = funcionalidad extra de guardar", level:1 },
  { id:13, keys:"Alt + F4",       action:"Cerrar la aplicación activa",    category:"Windows", sub:"Ventanas",    hint:"F4 = Farewell (despedida/cierre)",     level:1 },
  { id:14, keys:"Alt + Tab",      action:"Cambiar entre ventanas abiertas",category:"Windows", sub:"Ventanas",    hint:"Tab = pasar de una ventana a otra",    level:1 },
  { id:15, keys:"⊞ + D",          action:"Mostrar el escritorio",          category:"Windows", sub:"Ventanas",    hint:"D = Desktop (escritorio)",             level:1 },
  { id:16, keys:"⊞ + E",          action:"Abrir el Explorador de archivos",category:"Windows", sub:"Ventanas",    hint:"E = Explorer",                         level:1 },
  { id:17, keys:"⊞ + L",          action:"Bloquear la pantalla",           category:"Windows", sub:"Ventanas",    hint:"L = Lock (bloquear)",                  level:1 },
  { id:18, keys:"⊞ + R",          action:"Abrir el cuadro Ejecutar",       category:"Windows", sub:"Ventanas",    hint:"R = Run (ejecutar)",                   level:1 },
  { id:19, keys:"F5",             action:"Actualizar o recargar",          category:"Windows", sub:"Ventanas",    hint:"F5 = Refresh",                         level:1 },
  { id:20, keys:"F2",             action:"Renombrar archivo seleccionado", category:"Windows", sub:"Explorador",  hint:"F2 = rebautizar el archivo",           level:1 },
  { id:21, keys:"⊞ + Shift + S",  action:"Herramienta de recorte de pantalla", category:"Windows", sub:"Captura", hint:"S = Snip (recortar)",                level:2 },
  { id:22, keys:"PrtSc",          action:"Captura de toda la pantalla al portapapeles", category:"Windows", sub:"Captura", hint:"PrtSc = Print Screen",       level:2 },
  { id:23, keys:"Ctrl + Shift + Esc", action:"Abrir el Administrador de tareas", category:"Windows", sub:"Sistema", hint:"3 dedos = llamada de socorro",     level:2 },
  { id:24, keys:"Ctrl + Shift + N", action:"Nueva carpeta en el Explorador",       category:"Windows", sub:"Explorador",  hint:"N = New + Shift = carpeta nueva",      level:2 },

  // ── WORD ──────────────────────────────────────────────────────
  { id:30, keys:"Ctrl + B",       action:"Aplicar o quitar negrita",       category:"Word",    sub:"Formato",     hint:"B = Bold (negrita en inglés)",         level:1 },
  { id:31, keys:"Ctrl + I",       action:"Aplicar o quitar cursiva",       category:"Word",    sub:"Formato",     hint:"I = Italic (cursiva en inglés)",       level:1 },
  { id:32, keys:"Ctrl + U",       action:"Aplicar o quitar subrayado",     category:"Word",    sub:"Formato",     hint:"U = Underline (subrayar en inglés)",   level:1 },
  { id:33, keys:"Ctrl + E",       action:"Centrar el párrafo",             category:"Word",    sub:"Formato",     hint:"E = cEntrado",                         level:1 },
  { id:34, keys:"Ctrl + L",       action:"Alinear el texto a la izquierda",category:"Word",    sub:"Formato",     hint:"L = Left (izquierda en inglés)",       level:1 },
  { id:35, keys:"Ctrl + R",       action:"Alinear el texto a la derecha",  category:"Word",    sub:"Formato",     hint:"R = Right (derecha en inglés)",        level:1 },
  { id:36, keys:"Ctrl + J",       action:"Justificar el texto",            category:"Word",    sub:"Formato",     hint:"J = Justificado",                      level:1 },
  { id:37, keys:"Ctrl + ]",       action:"Aumentar el tamaño de fuente",   category:"Word",    sub:"Formato",     hint:"] crece hacia la derecha",             level:2 },
  { id:38, keys:"Ctrl + [",       action:"Reducir el tamaño de fuente",    category:"Word",    sub:"Formato",     hint:"[ encoge hacia la izquierda",          level:2 },
  { id:39, keys:"Ctrl + Espacio", action:"Eliminar el formato del texto seleccionado", category:"Word", sub:"Formato", hint:"Espacio = vaciar = sin formato", level:2 },
  { id:40, keys:"Ctrl + H",       action:"Abrir Buscar y reemplazar",      category:"Word",    sub:"Edición",     hint:"H = sHallar y reemplazar",             level:1 },
  { id:41, keys:"Ctrl + K",       action:"Insertar o editar un hipervínculo", category:"Word", sub:"Edición",    hint:"K = linK (enlace)",                    level:1 },
  { id:42, keys:"Ctrl + Intro",   action:"Insertar un salto de página",    category:"Word",    sub:"Edición",     hint:"Intro = nueva sección = nueva página", level:1 },
  { id:43, keys:"F7",             action:"Revisar la ortografía",          category:"Word",    sub:"Revisión",    hint:"F7 = función de revisión de errores",  level:1 },
  { id:44, keys:"Shift + F7",     action:"Abrir el diccionario de sinónimos", category:"Word", sub:"Revisión",   hint:"Shift+F7 = variante de F7 (revisión)", level:2 },
  { id:45, keys:"Ctrl + Alt + 1", action:"Aplicar el estilo Título 1",     category:"Word",    sub:"Estilos",     hint:"1 = nivel 1 de jerarquía",             level:1 },
  { id:46, keys:"Ctrl + Alt + 2", action:"Aplicar el estilo Título 2",     category:"Word",    sub:"Estilos",     hint:"2 = nivel 2 de jerarquía",             level:1 },
  { id:47, keys:"Ctrl + Alt + 3", action:"Aplicar el estilo Título 3",     category:"Word",    sub:"Estilos",     hint:"3 = nivel 3 de jerarquía",             level:2 },
  { id:48, keys:"Ctrl + Shift + N",action:"Aplicar el estilo Normal",             category:"Word",    sub:"Estilos",     hint:"N = Normal (estilo base del documento)",level:2 },
  { id:49, keys:"Ctrl + G",       action:"Ir a una página concreta",       category:"Word",    sub:"Navegación",  hint:"G = Go (ir a) en inglés",              level:2 },
  { id:50, keys:"Ctrl + Inicio",  action:"Ir al inicio del documento",     category:"Word",    sub:"Navegación",  hint:"Inicio = origen absoluto del texto",   level:1 },
  { id:51, keys:"Ctrl + Fin",     action:"Ir al final del documento",      category:"Word",    sub:"Navegación",  hint:"Fin = último punto del documento",     level:1 },
  { id:52, keys:"Ctrl + D",       action:"Abrir el cuadro de diálogo Fuente", category:"Word", sub:"Formato",    hint:"D = Dialog de fuente",                 level:2 },

  // ── EXCEL ─────────────────────────────────────────────────────
  { id:60, keys:"F2",             action:"Editar la celda activa",         category:"Excel",   sub:"Navegación",  hint:"F2 = edición directa de la celda",     level:1 },
  { id:61, keys:"Ctrl + Inicio",  action:"Ir a la celda A1",               category:"Excel",   sub:"Navegación",  hint:"Inicio = origen absoluto = A1",        level:1 },
  { id:62, keys:"Ctrl + Fin",     action:"Ir a la última celda con datos", category:"Excel",   sub:"Navegación",  hint:"Fin = último dato del documento",      level:1 },
  { id:63, keys:"Ctrl + Flecha",  action:"Saltar al último dato en esa dirección", category:"Excel", sub:"Navegación", hint:"Ctrl = salto grande hasta el límite", level:1 },
  { id:64, keys:"F5",             action:"Abrir el cuadro Ir a celda específica", category:"Excel", sub:"Navegación", hint:"F5 = Go To (ir a una dirección)",  level:1 },
  { id:65, keys:"Alt + =",        action:"Insertar la Autosuma",           category:"Excel",   sub:"Fórmulas",    hint:"= suma como en matemáticas, Alt la activa", level:1 },
  { id:66, keys:"F4 (en fórmula)",action:"Cambiar tipo de referencia de celda ($)", category:"Excel", sub:"Fórmulas",   hint:"F4 cicla: $A$1 → A$1 → $A1 → A1",    level:1 },
  { id:67, keys:"Ctrl + `",       action:"Mostrar u ocultar las fórmulas", category:"Excel",   sub:"Fórmulas",    hint:"` = tilde = ver el interior de las celdas", level:2 },
  { id:68, keys:"Ctrl + ;",       action:"Insertar la fecha de hoy",       category:"Excel",   sub:"Datos",       hint:"; = separador habitual de fecha",      level:1 },
  { id:69, keys:"Ctrl + Shift + :", action:"Insertar la hora actual",      category:"Excel",   sub:"Datos",       hint:": = dos puntos = separador de hora",   level:2 },
  { id:70, keys:"Alt + Intro",    action:"Insertar un salto de línea dentro de una celda", category:"Excel", sub:"Datos", hint:"Alt+Intro = nueva línea, NO nueva celda", level:1 },
  { id:71, keys:"Ctrl + 1",       action:"Abrir el cuadro Formato de celdas", category:"Excel", sub:"Formato",   hint:"1 = primer menú de formato",           level:1 },
  { id:72, keys:"Ctrl + Shift + 4",action:"Aplicar formato moneda a la celda",   category:"Excel",   sub:"Formato",     hint:"4 → $ o € (formato dinerario)",        level:2 },
  { id:73, keys:"Ctrl + Shift + 5",action:"Aplicar formato porcentaje a la celda", category:"Excel", sub:"Formato",     hint:"Shift+5 = % en el teclado",            level:2 },
  { id:74, keys:"Ctrl + -",       action:"Eliminar filas o columnas seleccionadas", category:"Excel", sub:"Estructura", hint:"- = restar = quitar",           level:1 },
  { id:75, keys:"Ctrl + Shift + +",action:"Insertar filas o columnas",           category:"Excel",   sub:"Estructura",  hint:"+ = sumar = añadir",                   level:1 },
  { id:76, keys:"Ctrl + AvPág",   action:"Ir a la hoja siguiente",         category:"Excel",   sub:"Hojas",       hint:"AvPág = avanzar = siguiente hoja",     level:1 },
  { id:77, keys:"Ctrl + RePág",   action:"Ir a la hoja anterior",          category:"Excel",   sub:"Hojas",       hint:"RePág = retroceder = hoja anterior",   level:1 },
  { id:78, keys:"Shift + F11",    action:"Insertar una nueva hoja",        category:"Excel",   sub:"Hojas",       hint:"F11 de nuevos + Shift para insertar",  level:2 },
  { id:79, keys:"Ctrl + D",       action:"Copiar el contenido hacia abajo en la selección", category:"Excel", sub:"Datos", hint:"D = Down (abajo en inglés)", level:2 },

  // ── OUTLOOK ───────────────────────────────────────────────────
  { id:90, keys:"Ctrl + N",       action:"Crear un nuevo correo electrónico", category:"Outlook", sub:"Correo",  hint:"N = New (nuevo en inglés)",            level:1 },
  { id:91, keys:"Ctrl + R",       action:"Responder al remitente",         category:"Outlook", sub:"Correo",     hint:"R = Reply (responder al autor)",       level:1 },
  { id:92, keys:"Ctrl + Shift + R",action:"Responder a todos los destinatarios", category:"Outlook", sub:"Correo",     hint:"Shift amplía = responder a TODOS",     level:1 },
  { id:93, keys:"Ctrl + F",       action:"Reenviar el mensaje",            category:"Outlook", sub:"Correo",     hint:"F = Forward (reenviar, NO buscar aquí)",level:1 },
  { id:94, keys:"Ctrl + Intro",   action:"Enviar el mensaje redactado",    category:"Outlook", sub:"Correo",     hint:"Ctrl+Intro = confirmar = enviar",      level:1 },
  { id:95, keys:"Alt + S",        action:"Enviar el mensaje (alternativa)",category:"Outlook", sub:"Correo",     hint:"S = Send (enviar en inglés)",          level:1 },
  { id:96, keys:"Ctrl + Q",       action:"Marcar el mensaje como leído",   category:"Outlook", sub:"Mensajes",   hint:"Q = Quick read mark",                  level:1 },
  { id:97, keys:"Ctrl + S",       action:"Marcar el mensaje como no leído",category:"Outlook", sub:"Mensajes",   hint:"S = opuesto a leído (inverso de Ctrl+Q)",level:1 },
  { id:98, keys:"Supr",           action:"Mover el mensaje a Elementos eliminados", category:"Outlook", sub:"Mensajes", hint:"Supr = suprimir = mover a papelera", level:1 },
  { id:99, keys:"Mayús + Supr",   action:"Eliminar el mensaje permanentemente", category:"Outlook", sub:"Mensajes", hint:"Mayús+Supr = eliminación definitiva", level:1 },
  { id:100,keys:"Ctrl + Mayús + G",action:"Asignar una marca de seguimiento personalizada", category:"Outlook", sub:"Mensajes", hint:"G = marcar para seguimiento (gestión)", level:2 },
  { id:101,keys:"Ctrl + E",       action:"Ir al cuadro de búsqueda de Outlook", category:"Outlook", sub:"Búsqueda", hint:"E = buscar (aquí NO es Ctrl+F que reenvía)", level:1 },
  { id:102,keys:"F9",             action:"Enviar y recibir todos los mensajes", category:"Outlook", sub:"Sync",   hint:"F9 = función de sincronización completa", level:1 },
  { id:103,keys:"Ctrl + M",       action:"Enviar y recibir (equivalente a F9)", category:"Outlook", sub:"Sync",  hint:"M = Mail sync, igual que F9",          level:2 },
  { id:104,keys:"Ctrl + 1",       action:"Ir a la vista de Correo",        category:"Outlook", sub:"Navegación", hint:"1 = primer panel = correo",            level:1 },
  { id:105,keys:"Ctrl + 2",       action:"Ir a la vista de Calendario",    category:"Outlook", sub:"Navegación", hint:"2 = segundo panel = calendario",       level:1 },
  { id:106,keys:"Ctrl + 4",       action:"Ir a la vista de Contactos",     category:"Outlook", sub:"Navegación", hint:"4 = cuarto panel = contactos",         level:1 },
  { id:107,keys:"Ctrl + 8",       action:"Ir a la vista de Tareas",        category:"Outlook", sub:"Navegación", hint:"8 = módulo de tareas clásico",         level:2 },
  { id:108,keys:"Ctrl + Mayús + I",action:"Ir a la Bandeja de entrada",           category:"Outlook", sub:"Navegación", hint:"I = Inbox (bandeja de entrada)",       level:2 },
  { id:109,keys:"Ctrl + Mayús + O",action:"Ir a la Bandeja de salida",            category:"Outlook", sub:"Navegación", hint:"O = Outbox (bandeja de salida)",       level:2 },
  { id:110,keys:"Ctrl + Mayús + M",action:"Nuevo mensaje desde cualquier módulo", category:"Outlook", sub:"Crear",      hint:"M = Mail = correo nuevo",              level:1 },
  { id:111,keys:"Ctrl + Mayús + A",action:"Nueva cita en el calendario",          category:"Outlook", sub:"Crear",      hint:"A = Appointment (cita en inglés)",     level:1 },
  { id:112,keys:"Ctrl + Mayús + Q",action:"Nueva solicitud de reunión",           category:"Outlook", sub:"Crear",      hint:"Q = reQuest (solicitud de reunión)",   level:1 },
  { id:113,keys:"Ctrl + Mayús + C",action:"Nuevo contacto",                       category:"Outlook", sub:"Crear",      hint:"C = Contact (contacto en inglés)",     level:1 },
  { id:114,keys:"Ctrl + Mayús + K",action:"Nueva tarea",                          category:"Outlook", sub:"Crear",      hint:"K = tasK (tarea en inglés)",           level:1 },
  { id:115,keys:"Ctrl + Mayús + E",action:"Nueva carpeta",                        category:"Outlook", sub:"Crear",      hint:"E = estructura nueva (carpeta)",       level:2 },
  { id:116,keys:"Ctrl + Mayús + B",action:"Abrir la Libreta de direcciones",      category:"Outlook", sub:"Contactos",  hint:"B = Book of addresses (libreta)",      level:1 },
  { id:117,keys:"Ctrl + Mayús + F",action:"Abrir la Búsqueda avanzada",           category:"Outlook", sub:"Búsqueda",   hint:"F = Find advanced (búsqueda avanzada)",level:2 },
  { id:118,keys:"Ctrl + Alt + 1", action:"Vista Día del calendario",       category:"Outlook", sub:"Calendario", hint:"1 = 1 solo día",                       level:1 },
  { id:119,keys:"Ctrl + Alt + 2", action:"Vista Semana laboral del calendario", category:"Outlook", sub:"Calendario", hint:"2 = semana laboral (5 días)",    level:1 },
  { id:120,keys:"Ctrl + Alt + 3", action:"Vista Semana completa del calendario", category:"Outlook", sub:"Calendario", hint:"3 = semana completa (7 días)",   level:1 },
  { id:121,keys:"Ctrl + Alt + 4", action:"Vista Mes del calendario",       category:"Outlook", sub:"Calendario", hint:"4 = vista mensual completa",           level:1 },
];

const CATEGORIES = ["Todos","Windows","Word","Excel","Outlook"];
const CAT_COLORS = { Windows:"#1A3C5E", Word:"#1E5C3A", Excel:"#5B2C8D", Outlook:"#0077AA", Todos:"#444" };
const CAT_BG    = { Windows:"#D9E8F5", Word:"#D6EFE0", Excel:"#EDE1FA", Outlook:"#D4EEF7", Todos:"#F5F5F5" };

function shuffle(a){ return [...a].sort(()=>Math.random()-0.5); }

// Genera opciones de test asegurando que acción y atajo no se parezcan
function makeOptions(correct, pool, mode){
  // "key2action": preguntamos el atajo, opciones son ACCIONES distintas
  // "action2key": preguntamos la acción, opciones son ATAJOS distintos
  const field = mode==="key2action" ? "action" : "keys";
  const correctVal = correct[field];
  const distractors = shuffle(
    pool.filter(s => s.id !== correct.id && s[field] !== correctVal)
  ).slice(0,3);
  return shuffle([correct, ...distractors]);
}

const Badge = ({cat,size="sm"}) => (
  <span style={{
    background:CAT_BG[cat]||"#eee", color:CAT_COLORS[cat]||"#333",
    border:`1px solid ${CAT_COLORS[cat]||"#ccc"}`,
    padding:size==="sm"?"2px 8px":"4px 14px",
    borderRadius:99, fontSize:size==="sm"?11:13, fontWeight:700,
  }}>{cat}</span>
);

const Key = ({text}) => (
  <span style={{
    display:"inline-block", background:"#1A3C5E", color:"#fff",
    padding:"3px 10px", borderRadius:6, fontFamily:"monospace",
    fontSize:14, fontWeight:700, letterSpacing:0.5,
    boxShadow:"0 2px 0 #0a1e32", margin:"0 2px",
  }}>{text}</span>
);

const Star = () => <span style={{color:"#F59E0B",fontSize:13}}>⭐</span>;

// ── FLASHCARDS ────────────────────────────────────────────────────
function FlashCards({ cards, onBack }){
  const [deck]    = useState(()=>shuffle(cards));
  const [idx,setIdx] = useState(0);
  const [flipped,setFlipped] = useState(false);
  const [known,setKnown] = useState([]);
  const [unknown,setUnknown] = useState([]);

  const card = deck[idx];
  if(idx >= deck.length) return (
    <div style={{textAlign:"center",padding:40}}>
      <div style={{fontSize:60,marginBottom:12}}>🎉</div>
      <h2 style={{color:"#1A3C5E",marginBottom:8}}>¡Ronda completada!</h2>
      <p style={{color:"#555",marginBottom:24}}>
        <strong style={{color:"#1E5C3A"}}>✅ {known.length}</strong> memorizados &nbsp;|&nbsp;
        <strong style={{color:"#B20000"}}>❌ {unknown.length}</strong> a repasar
      </p>
      {unknown.length > 0 && (
        <button onClick={()=>{setIdx(0);setFlipped(false);setKnown([]);setUnknown([]);}}
          style={{background:"#2E6DA4",color:"#fff",border:"none",padding:"10px 22px",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:15,marginRight:12}}>
          Repetir fallados ({unknown.length})
        </button>
      )}
      <button onClick={onBack} style={{background:"#eee",color:"#333",border:"none",padding:"10px 22px",borderRadius:8,cursor:"pointer",fontWeight:600,fontSize:15}}>
        ← Menú
      </button>
    </div>
  );

  const next = (mark) => {
    if(mark==="known") setKnown(p=>[...p,card.id]);
    else setUnknown(p=>[...p,card.id]);
    setFlipped(false);
    setTimeout(()=>setIdx(i=>i+1),200);
  };

  return (
    <div style={{maxWidth:580,margin:"0 auto",padding:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <span style={{color:"#888",fontSize:13}}>{idx+1} / {deck.length}</span>
        <div style={{display:"flex",gap:6,alignItems:"center"}}>
          {card.level===1 && <Star/>}
          <Badge cat={card.category}/>
        </div>
        <button onClick={onBack} style={{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:13}}>← Menú</button>
      </div>
      <div style={{background:"#e8eef5",borderRadius:8,height:6,marginBottom:22}}>
        <div style={{width:`${idx/deck.length*100}%`,height:6,background:"#2E6DA4",borderRadius:8,transition:"width 0.3s"}}/>
      </div>
      <div onClick={()=>setFlipped(f=>!f)} style={{
        background:flipped?"#1A3C5E":"#fff",
        border:"2px solid #D9E8F5",borderRadius:16,padding:"38px 28px",
        minHeight:210,cursor:"pointer",textAlign:"center",
        transition:"background 0.25s",boxShadow:"0 4px 16px rgba(0,0,0,0.08)",
        display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:14,
      }}>
        {!flipped ? (
          <>
            <p style={{color:"#888",fontSize:13,margin:0}}>¿Cuál es el atajo para…?</p>
            <p style={{fontSize:21,fontWeight:700,color:"#1A3C5E",lineHeight:1.4,margin:0}}>{card.action}</p>
            <p style={{color:"#bbb",fontSize:12,margin:0}}>Toca para revelar</p>
          </>
        ):(
          <>
            <p style={{color:"#D9E8F5",fontSize:13,margin:0}}>{card.action}</p>
            <div><Key text={card.keys}/></div>
            <div style={{background:"rgba(255,255,255,0.1)",borderRadius:8,padding:"8px 14px",marginTop:4}}>
              <span style={{color:"#FFF3CD",fontSize:13}}>🧠 {card.hint}</span>
            </div>
          </>
        )}
      </div>
      {flipped && (
        <div style={{display:"flex",gap:12,marginTop:18}}>
          <button onClick={()=>next("unknown")} style={{flex:1,background:"#FCE4E4",color:"#B20000",border:"2px solid #B20000",padding:14,borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:15}}>
            ❌ No lo sabía
          </button>
          <button onClick={()=>next("known")} style={{flex:1,background:"#D6EFE0",color:"#1E5C3A",border:"2px solid #1E5C3A",padding:14,borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:15}}>
            ✅ Lo sabía
          </button>
        </div>
      )}
    </div>
  );
}

// ── TEST TIPO EXAMEN ──────────────────────────────────────────────
// Alterna entre dos modos para evitar que la respuesta parezca la pregunta:
// Modo A → "¿Qué hace [ATAJO]?" → opciones son 4 ACCIONES distintas
// Modo B → "¿Cuál es el atajo para [ACCIÓN]?" → opciones son 4 ATAJOS distintos
function TestMode({ cards, onBack }){
  const [questions]   = useState(()=>shuffle(cards).slice(0,Math.min(20,cards.length)));
  const [qIdx,setQIdx]= useState(0);
  const [mode]        = useState(()=>Math.random()>0.5?"key2action":"action2key"); // se alterna por pregunta
  const [qModes]      = useState(()=>questions.map((_,i)=>i%2===0?"key2action":"action2key"));
  const [selected,setSelected] = useState(null);
  const [answered,setAnswered] = useState(false);
  const [score,setScore] = useState(0);
  const [finished,setFinished] = useState(false);

  const q      = questions[qIdx];
  const qmode  = qModes[qIdx];
  const options= makeOptions(q, cards, qmode);

  const answer = (opt) => {
    if(answered) return;
    setSelected(opt.id);
    setAnswered(true);
    if(opt.id===q.id) setScore(s=>s+1);
  };
  const next = () => {
    if(qIdx+1>=questions.length){ setFinished(true); return; }
    setQIdx(i=>i+1); setSelected(null); setAnswered(false);
  };

  if(finished) return (
    <div style={{textAlign:"center",padding:40}}>
      <div style={{fontSize:60,marginBottom:12}}>
        {score/questions.length>=0.8?"🏆":score/questions.length>=0.6?"😊":"📚"}
      </div>
      <h2 style={{color:"#1A3C5E"}}>Resultado</h2>
      <p style={{fontSize:30,fontWeight:700,color:score/questions.length>=0.8?"#1E5C3A":"#B35C00",marginBottom:6}}>
        {score} / {questions.length}
      </p>
      <p style={{color:"#666",marginBottom:20}}>
        {score/questions.length>=0.8?"¡Listo para el examen!":score/questions.length>=0.6?"Buen trabajo, repasa los fallados.":"Usa las flashcards primero y vuelve."}
      </p>
      <button onClick={onBack} style={{background:"#2E6DA4",color:"#fff",border:"none",padding:"12px 28px",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:15}}>
        ← Menú
      </button>
    </div>
  );

  return (
    <div style={{maxWidth:600,margin:"0 auto",padding:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
        <span style={{color:"#888",fontSize:13}}>Pregunta {qIdx+1}/{questions.length}</span>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{color:"#1E5C3A",fontWeight:700,fontSize:13}}>✅ {score}</span>
          <Badge cat={q.category}/>
          <button onClick={onBack} style={{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:13}}>← Menú</button>
        </div>
      </div>
      <div style={{background:"#e8eef5",borderRadius:8,height:6,marginBottom:18}}>
        <div style={{width:`${(qIdx/questions.length)*100}%`,height:6,background:"#2E6DA4",borderRadius:8}}/>
      </div>

      {/* Enunciado */}
      <div style={{background:"#F0F5FB",borderRadius:12,padding:"22px 18px",marginBottom:18,textAlign:"center",minHeight:80,display:"flex",flexDirection:"column",justifyContent:"center",gap:8}}>
        {qmode==="key2action" ? (
          <>
            <p style={{color:"#888",fontSize:13,margin:0}}>¿Qué hace este atajo de teclado?</p>
            <Key text={q.keys}/>
          </>
        ):(
          <>
            <p style={{color:"#888",fontSize:13,margin:0}}>¿Cuál es el atajo de teclado para…?</p>
            <p style={{fontSize:18,fontWeight:700,color:"#1A3C5E",margin:0}}>{q.action}</p>
          </>
        )}
        {q.level===1 && <div><Star/> <span style={{fontSize:12,color:"#B35C00"}}>Imprescindible para el examen</span></div>}
      </div>

      {/* Opciones */}
      <div style={{display:"flex",flexDirection:"column",gap:9}}>
        {options.map(opt => {
          let bg="#fff", border="2px solid #ddd", color="#1A1A1A";
          if(answered){
            if(opt.id===q.id){bg="#D6EFE0";border="2px solid #1E5C3A";color="#1E5C3A";}
            else if(opt.id===selected){bg="#FCE4E4";border="2px solid #B20000";color="#B20000";}
          }
          // El texto de la opción es SIEMPRE lo opuesto al enunciado
          const label = qmode==="key2action" ? opt.action : <Key text={opt.keys}/>;
          return (
            <button key={opt.id} onClick={()=>answer(opt)} style={{
              background:bg, border, color, borderRadius:10, padding:"13px 16px",
              textAlign:"left", cursor:answered?"default":"pointer",
              fontSize:15, transition:"all 0.15s",
              display:"flex", alignItems:"center", gap:10,
            }}>
              <span style={{flex:1}}>{label}</span>
              {answered && opt.id===q.id && <span style={{fontSize:18}}>✅</span>}
              {answered && opt.id===selected && opt.id!==q.id && <span style={{fontSize:18}}>❌</span>}
            </button>
          );
        })}
      </div>

      {answered && (
        <div style={{marginTop:14}}>
          <div style={{background:"#FFF3CD",borderRadius:8,padding:"9px 13px",marginBottom:11,fontSize:13,color:"#8B6914"}}>
            🧠 <strong>Pista mnemotécnica:</strong> {q.hint}
          </div>
          <button onClick={next} style={{
            width:"100%",background:"#1A3C5E",color:"#fff",border:"none",
            padding:13,borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:15,
          }}>
            {qIdx+1>=questions.length?"Ver resultado →":"Siguiente →"}
          </button>
        </div>
      )}
    </div>
  );
}

// ── TABLA DE REFERENCIA ───────────────────────────────────────────
function ReferenceTable({ cards, onBack }){
  const [search,setSearch] = useState("");
  const [cat,setCat] = useState("Todos");
  const [onlyLevel1,setOnlyLevel1] = useState(false);

  const filtered = cards.filter(c=>{
    const mc = cat==="Todos" || c.category===cat;
    const ml = !onlyLevel1 || c.level===1;
    const q  = search.toLowerCase();
    const ms = !q || c.keys.toLowerCase().includes(q) || c.action.toLowerCase().includes(q);
    return mc && ml && ms;
  });

  const groups = filtered.reduce((acc,c)=>{
    const k=c.sub; if(!acc[k]) acc[k]=[]; acc[k].push(c); return acc;
  },{});

  return (
    <div style={{padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <h2 style={{color:"#1A3C5E",margin:0,fontSize:18}}>📋 Tabla de referencia</h2>
        <button onClick={onBack} style={{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:13}}>← Menú</button>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:10,flexWrap:"wrap"}}>
        <input value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="🔍 Buscar atajo o acción..."
          style={{flex:1,minWidth:160,padding:"7px 11px",borderRadius:8,border:"1px solid #ddd",fontSize:14}}/>
        <select value={cat} onChange={e=>setCat(e.target.value)}
          style={{padding:"7px 10px",borderRadius:8,border:"1px solid #ddd",fontSize:14,background:"#fff"}}>
          {CATEGORIES.map(c=><option key={c}>{c}</option>)}
        </select>
        <button onClick={()=>setOnlyLevel1(v=>!v)} style={{
          padding:"7px 12px",borderRadius:8,border:`2px solid #F59E0B`,
          background:onlyLevel1?"#F59E0B":"#fff",color:onlyLevel1?"#fff":"#B35C00",
          fontWeight:700,cursor:"pointer",fontSize:13,
        }}>⭐ Solo imprescindibles</button>
      </div>
      <p style={{color:"#888",fontSize:12,marginBottom:10}}>{filtered.length} atajos</p>
      {Object.entries(groups).map(([sub,items])=>(
        <div key={sub} style={{marginBottom:18}}>
          <h3 style={{color:"#2E6DA4",fontSize:14,marginBottom:7,paddingBottom:3,
            borderBottom:"2px solid #D9E8F5"}}>{items[0].category} — {sub}</h3>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
              <thead>
                <tr style={{background:"#1A3C5E"}}>
                  <th style={{color:"#fff",padding:"6px 10px",textAlign:"left",width:"5%"}}></th>
                  <th style={{color:"#fff",padding:"6px 10px",textAlign:"left",width:"28%"}}>⌨ Atajo</th>
                  <th style={{color:"#fff",padding:"6px 10px",textAlign:"left",width:"37%"}}>✅ Acción</th>
                  <th style={{color:"#fff",padding:"6px 10px",textAlign:"left",width:"30%"}}>🧠 Pista</th>
                </tr>
              </thead>
              <tbody>
                {items.map((c,i)=>(
                  <tr key={c.id} style={{background:i%2===0?"#F5F5F5":"#fff"}}>
                    <td style={{padding:"6px 6px",textAlign:"center"}}>{c.level===1?<Star/>:""}</td>
                    <td style={{padding:"6px 10px",fontFamily:"monospace",fontWeight:700,color:"#2E6DA4"}}>{c.keys}</td>
                    <td style={{padding:"6px 10px",color:"#1A1A1A"}}>{c.action}</td>
                    <td style={{padding:"6px 10px",color:"#8B6914",fontStyle:"italic",fontSize:12}}>{c.hint}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── REGLAS MNEMOTÉCNICAS ──────────────────────────────────────────
function Mnemonics({ onBack }){
  const rules = [
    {icon:"🌍",title:"Regla 1 — La Ley del Inglés (Ctrl + inicial en inglés)",color:"#1A3C5E",bg:"#D9E8F5",
     items:["C = Copy (Copiar)","X = Cut (Cortar · la X tiene forma de tijeras)","V = Paste (Pegar · la V vierte el contenido)","Z = Undo (Deshacer · Z = última letra = lo ÚLTIMO hecho)","S = Save (Guardar) / Marcar no leído en Outlook","P = Print (Imprimir)","N = New (Nuevo)","O = Open (Abrir)","A = All (Todo)","W = Window close (Cerrar)","F = Find (Buscar en Word/Excel) / Forward (Reenviar en Outlook) ¡cuidado!"]},
    {icon:"🪟",title:"Regla 2 — Tecla Windows (⊞ + inicial en inglés)",color:"#1E5C3A",bg:"#D6EFE0",
     items:["D = Desktop (Escritorio)","E = Explorer (Explorador de archivos)","L = Lock (Bloquear)","R = Run (Ejecutar)"]},
    {icon:"✍️",title:"Regla 3 — Formato en Word: BIU + ELRJ",color:"#5B2C8D",bg:"#EDE1FA",
     items:["B = Bold (Negrita)","I = Italic (Cursiva)","U = Underline (Subrayado)","E = cEntrar (Centrar)","L = Left (Izquierda)","R = Right (Derecha)","J = Justificado"]},
    {icon:"📧",title:"Regla 4 — Outlook: Reply vs Forward",color:"#B20000",bg:"#FCE4E4",
     items:["R = Reply (Responder · solo al remitente)","Shift+R = Reply ALL (Responder a TODOS · Shift amplía)","F = Forward (Reenviar · ¡NO es buscar en Outlook!)","Ctrl+E = buscar en Outlook (diferente a Word/Excel)","Ctrl+Q = leído · Ctrl+S = NO leído (inversos)"]},
    {icon:"⌨️",title:"Regla 5 — Teclas de Función F1-F12",color:"#B35C00",bg:"#FFF3CD",
     items:["F2 = EDITAR / RENOMBRAR (Excel: editar celda · Explorer: renombrar)","F4 en Excel = anclaje $ ($A$1 → A$1 → $A1 → A1)","F5 = IR A (Excel y Windows)","F7 = ORTOGRAFÍA (Word)","F9 = ENVIAR/RECIBIR en Outlook","F12 = GUARDAR COMO (Office)"]},
    {icon:"🔄",title:"Regla 6 — Shift = ampliar o invertir",color:"#0077AA",bg:"#D4EEF7",
     items:["Tab avanza → Shift+Tab retrocede","Ctrl+R responde al remitente → Ctrl+Shift+R responde a TODOS","Supr mueve a papelera → Mayús+Supr elimina definitivamente","F5 (Windows actualiza) vs Shift+F5 en presentaciones"]},
  ];
  return (
    <div style={{padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
        <h2 style={{color:"#1A3C5E",margin:0,fontSize:18}}>🧠 Reglas Mnemotécnicas</h2>
        <button onClick={onBack} style={{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:13}}>← Menú</button>
      </div>
      {rules.map((r,i)=>(
        <div key={i} style={{background:r.bg,border:`2px solid ${r.color}`,borderRadius:12,padding:18,marginBottom:14}}>
          <h3 style={{color:r.color,margin:"0 0 8px",fontSize:15}}>{r.icon} {r.title}</h3>
          <ul style={{margin:0,paddingLeft:18}}>
            {r.items.map((it,j)=><li key={j} style={{color:r.color,fontWeight:600,fontSize:13,marginBottom:4}}>{it}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────
export default function App(){
  const [screen,setScreen] = useState("menu");
  const [filterCat,setFilterCat] = useState("Todos");
  const [filterLevel,setFilterLevel] = useState(0);

  const filtered = ALL_SHORTCUTS.filter(s=>{
    const mc = filterCat==="Todos" || s.category===filterCat;
    const ml = filterLevel===0 || s.level===1;
    return mc && ml;
  });

  const counts = CATEGORIES.slice(1).map(c=>({ c, n:ALL_SHORTCUTS.filter(s=>s.category===c).length }));

  if(screen==="flashcards") return <FlashCards cards={shuffle(filtered)} onBack={()=>setScreen("menu")}/>;
  if(screen==="test")       return <TestMode cards={filtered} onBack={()=>setScreen("menu")}/>;
  if(screen==="reference")  return <ReferenceTable cards={ALL_SHORTCUTS} onBack={()=>setScreen("menu")}/>;
  if(screen==="mnemonics")  return <Mnemonics onBack={()=>setScreen("menu")}/>;

  return (
    <div style={{fontFamily:"'Segoe UI',Arial,sans-serif",maxWidth:680,margin:"0 auto",background:"#fff",minHeight:"100vh"}}>
      {/* HEADER */}
      <div style={{background:"linear-gradient(135deg,#1A3C5E,#2E6DA4)",padding:"26px 22px 18px",color:"#fff"}}>
        <h1 style={{margin:0,fontSize:21,fontWeight:800}}>⌨ Kit de Práctica — Atajos de Teclado</h1>
        <p style={{margin:"4px 0 0",fontSize:13,opacity:0.8}}>Auxiliar Administrativo — Comunidad de Madrid</p>
        <div style={{display:"flex",gap:8,marginTop:14,flexWrap:"wrap"}}>
          {counts.map(({c,n})=>(
            <div key={c} style={{background:"rgba(255,255,255,0.15)",borderRadius:8,padding:"5px 11px",fontSize:12}}>
              {c}: <strong>{n}</strong>
            </div>
          ))}
          <div style={{background:"rgba(255,243,205,0.3)",borderRadius:8,padding:"5px 11px",fontSize:12}}>
            ⭐ Imprescindibles: <strong>{ALL_SHORTCUTS.filter(s=>s.level===1).length}</strong>
          </div>
        </div>
      </div>

      <div style={{padding:18}}>
        {/* FILTROS */}
        <div style={{background:"#F5F5F5",borderRadius:12,padding:14,marginBottom:18}}>
          <p style={{margin:"0 0 9px",fontWeight:700,color:"#1A3C5E",fontSize:14}}>⚙ Filtrar la práctica</p>
          <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:9}}>
            {CATEGORIES.map(c=>(
              <button key={c} onClick={()=>setFilterCat(c)} style={{
                padding:"5px 13px",borderRadius:99,fontSize:12,fontWeight:700,cursor:"pointer",
                background:filterCat===c?CAT_COLORS[c]:"#fff",
                color:filterCat===c?"#fff":CAT_COLORS[c],
                border:`2px solid ${CAT_COLORS[c]}`,transition:"all 0.15s",
              }}>{c}</button>
            ))}
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={()=>setFilterLevel(0)} style={{
              padding:"5px 12px",borderRadius:99,fontSize:12,cursor:"pointer",
              background:filterLevel===0?"#1A3C5E":"#fff",color:filterLevel===0?"#fff":"#1A3C5E",
              border:"2px solid #1A3C5E",fontWeight:700,
            }}>Todos ({ALL_SHORTCUTS.filter(s=>filterCat==="Todos"||s.category===filterCat).length})</button>
            <button onClick={()=>setFilterLevel(1)} style={{
              padding:"5px 12px",borderRadius:99,fontSize:12,cursor:"pointer",
              background:filterLevel===1?"#F59E0B":"#fff",color:filterLevel===1?"#fff":"#B35C00",
              border:"2px solid #F59E0B",fontWeight:700,
            }}>⭐ Solo imprescindibles ({ALL_SHORTCUTS.filter(s=>(filterCat==="Todos"||s.category===filterCat)&&s.level===1).length})</button>
          </div>
          <p style={{margin:"9px 0 0",color:"#888",fontSize:12}}>{filtered.length} atajos seleccionados</p>
        </div>

        {/* MODOS */}
        <h2 style={{color:"#1A3C5E",fontSize:16,marginBottom:11}}>🎮 Modos de práctica</h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:11}}>
          <button onClick={()=>setScreen("flashcards")} style={{
            background:"linear-gradient(135deg,#1A3C5E,#2E6DA4)",color:"#fff",
            border:"none",borderRadius:12,padding:"18px 14px",cursor:"pointer",textAlign:"left",
          }}>
            <div style={{fontSize:26,marginBottom:5}}>🃏</div>
            <div style={{fontWeight:800,fontSize:15,marginBottom:3}}>Flashcards</div>
            <div style={{fontSize:12,opacity:0.85}}>Voltea la tarjeta y marca si lo sabías. El mejor modo para empezar.</div>
          </button>
          <button onClick={()=>setScreen("test")} style={{
            background:"linear-gradient(135deg,#1E5C3A,#2E8B57)",color:"#fff",
            border:"none",borderRadius:12,padding:"18px 14px",cursor:"pointer",textAlign:"left",
          }}>
            <div style={{fontSize:26,marginBottom:5}}>📝</div>
            <div style={{fontWeight:800,fontSize:15,marginBottom:3}}>Test tipo examen</div>
            <div style={{fontSize:12,opacity:0.85}}>20 preguntas tipo oposición. Alterna atajo→acción y acción→atajo.</div>
          </button>
          <button onClick={()=>setScreen("reference")} style={{
            background:"linear-gradient(135deg,#5B2C8D,#7D4BB5)",color:"#fff",
            border:"none",borderRadius:12,padding:"18px 14px",cursor:"pointer",textAlign:"left",
          }}>
            <div style={{fontSize:26,marginBottom:5}}>📋</div>
            <div style={{fontWeight:800,fontSize:15,marginBottom:3}}>Tabla de referencia</div>
            <div style={{fontSize:12,opacity:0.85}}>Busca y filtra todos los atajos con pistas mnemotécnicas.</div>
          </button>
          <button onClick={()=>setScreen("mnemonics")} style={{
            background:"linear-gradient(135deg,#B35C00,#D4720A)",color:"#fff",
            border:"none",borderRadius:12,padding:"18px 14px",cursor:"pointer",textAlign:"left",
          }}>
            <div style={{fontSize:26,marginBottom:5}}>🧠</div>
            <div style={{fontWeight:800,fontSize:15,marginBottom:3}}>Reglas mnemotécnicas</div>
            <div style={{fontSize:12,opacity:0.85}}>Las 6 reglas para memorizar sin esfuerzo.</div>
          </button>
        </div>

        {/* DIFERENCIAS CLAVE - las confusiones más frecuentes */}
        <div style={{background:"#FCE4E4",border:"2px solid #B20000",borderRadius:12,padding:16,marginBottom:18}}>
          <h3 style={{color:"#B20000",margin:"0 0 10px",fontSize:14}}>⚠️ Confusiones frecuentes en el examen</h3>
          {[
            ["Ctrl+F","En Word/Excel: BUSCAR · En Outlook: REENVIAR (F=Forward)"],
            ["Ctrl+Q vs Ctrl+S","En Outlook: Q = marcar leído · S = marcar NO leído"],
            ["Ctrl+Shift+R vs Ctrl+Shift+Q","R = Responder a todos · Q = Nueva solicitud de REUNIÓN"],
            ["Supr vs Mayús+Supr","Supr = mover a Elementos eliminados · Mayús+Supr = borrar definitivamente"],
            ["Ctrl+D en Outlook","En módulo Correo = responder · En módulo Tareas = eliminar"],
          ].map(([a,b],i)=>(
            <div key={i} style={{display:"flex",gap:10,marginBottom:7,alignItems:"flex-start"}}>
              <code style={{background:"#1A3C5E",color:"#fff",padding:"2px 8px",borderRadius:5,fontSize:12,whiteSpace:"nowrap",flexShrink:0}}>{a}</code>
              <span style={{color:"#7B0000",fontSize:13}}>{b}</span>
            </div>
          ))}
        </div>

        {/* TOP IMPRESCINDIBLES */}
        <div>
          <h2 style={{color:"#1A3C5E",fontSize:15,marginBottom:10}}>⭐ Atajos imprescindibles</h2>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
            {ALL_SHORTCUTS.filter(s=>s.level===1).slice(0,16).map(s=>(
              <div key={s.id} style={{background:"#F5F5F5",borderRadius:8,padding:"7px 10px",display:"flex",alignItems:"center",gap:8}}>
                <Key text={s.keys}/>
                <span style={{fontSize:12,color:"#333",flex:1}}>{s.action}</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{textAlign:"center",color:"#ccc",fontSize:11,marginTop:22}}>
          © Kit atajos para Auxiliar Administrativo CAM · {ALL_SHORTCUTS.length} atajos · Windows · Word · Excel · Outlook
        </p>
      </div>
    </div>
  );
}
