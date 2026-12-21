
let estudiante = "";
let notaFinal = 0;
let respuestas = [];
let nivelesCompletados = [false, false, false];

const niveles = [
  {
    titulo: "Nivel básico: Fundamentos del modelado 3D",
    temas: [
      ["¿Qué es Blender?", "Blender es un software libre y de código abierto utilizado para crear contenido tridimensional. Permite modelar, animar, texturizar y renderizar objetos 3D."],
      ["El espacio cartesiano 3D", "El espacio tridimensional utiliza tres ejes: X representa izquierda y derecha, Y representa profundidad y Z representa altura. Cada objeto posee una posición dentro de este sistema."],
      ["Mallas poligonales", "Una malla está formada por vértices, aristas y caras. Los vértices son puntos, las aristas conectan vértices y las caras representan superficies."],
      ["Aplicación CAD", "El modelado tridimensional permite representar piezas, prototipos y objetos antes de su fabricación. Es importante comprender las dimensiones y la estructura geométrica."]
    ]
  },
  {
    titulo: "Nivel intermedio: Topología y geometría",
    temas: [
      ["Topología", "La topología describe cómo se conectan los elementos de una malla. Una topología ordenada facilita la edición y deformación del modelo."],
      ["Transformaciones geométricas", "Las transformaciones principales son traslación, rotación y escalado. En Blender se pueden utilizar los atajos G, R y S respectivamente."],
      ["Modo Edición", "El modo Edición permite modificar vértices, aristas y caras. Es fundamental para construir y modificar geometría."],
      ["Normales y superficies", "Las normales indican la orientación de las superficies de una malla. Son importantes para la iluminación, el sombreado y la visualización."]
    ]
  },
  {
    titulo: "Nivel avanzado: Modelado profesional",
    temas: [
      ["Modificadores", "Los modificadores permiten alterar la geometría mediante operaciones no destructivas. Algunos ejemplos son Subdivision Surface, Bevel y Mirror."],
      ["Optimización", "Una malla optimizada utiliza geometría adecuada para representar el objeto sin polígonos innecesarios. Esto mejora el rendimiento y facilita el trabajo."],
      ["Precisión CAD", "Para aplicaciones técnicas se deben controlar dimensiones, escalas y unidades. Blender permite configurar unidades métricas e introducir valores numéricos."],
      ["Flujo de trabajo", "Un flujo de trabajo puede incluir referencia, modelado, revisión de geometría, aplicación de modificadores, materiales y exportación."]
    ]
  }
];

const preguntas = [
  {
    q: "¿Qué es Blender?",
    o: ["Un procesador de texto", "Un software de creación 3D", "Un navegador web", "Un sistema operativo"],
    r: 1
  },
  {
    q: "¿Cuáles son los tres ejes del espacio cartesiano 3D?",
    o: ["A, B y C", "X, Y y Z", "L, M y N", "P, Q y R"],
    r: 1
  },
  {
    q: "¿Qué es un vértice?",
    o: ["Un punto de una malla", "Una textura", "Una cámara", "Una luz"],
    r: 0
  },
  {
    q: "¿Qué conecta dos vértices?",
    o: ["Una cara", "Un material", "Una arista", "Una textura"],
    r: 2
  },
  {
    q: "¿Qué representa una cara?",
    o: ["Una superficie de la malla", "Una cámara", "Una animación", "Un eje"],
    r: 0
  },
  {
    q: "¿Qué atajo se utiliza para mover un objeto?",
    o: ["R", "S", "G", "X"],
    r: 2
  },
  {
    q: "¿Qué atajo permite rotar un objeto?",
    o: ["R", "G", "S", "E"],
    r: 0
  },
  {
    q: "¿Para qué sirve el modificador Mirror?",
    o: ["Crear simetría", "Cambiar el color", "Renderizar", "Iluminar"],
    r: 0
  },
  {
    q: "¿Qué permite el modificador Bevel?",
    o: ["Redondear o biselar bordes", "Crear luces", "Cambiar cámaras", "Añadir sonido"],
    r: 0
  },
  {
    q: "¿Qué es importante en un modelo orientado a CAD?",
    o: ["Solo el color", "La precisión dimensional", "El sonido", "La música"],
    r: 1
  }
];

function mostrar(id) {
  ["inicio", "academia", "examen", "resultado"].forEach(x =>
    document.getElementById(x).classList.add("hidden")
  );
  document.getElementById(id).classList.remove("hidden");
}

function comenzar() {
  estudiante = document.getElementById("nombre").value.trim();

  if (estudiante.split(/\s+/).length < 2) {
    alert("Ingresa tu nombre y apellido completos.");
    return;
  }

  document.getElementById("saludo").textContent = estudiante;
  mostrar("academia");
}

function actualizarProgreso() {
  let total = nivelesCompletados.filter(Boolean).length;
  let porcentaje = Math.round(total / 3 * 100);

  document.getElementById("barra").style.width = porcentaje + "%";
  document.getElementById("porcentaje").textContent = porcentaje + "%";
}

function abrirNivel(indice) {
  const nivel = niveles[indice];
  const contenido = document.getElementById("contenido");

  contenido.innerHTML = `
    <h2>${nivel.titulo}</h2>
    ${nivel.temas.map((tema, i) => `
      <h3>${i + 1}. ${tema[0]}</h3>
      <p>${tema[1]}</p>
    `).join("")}
    <button onclick="completarNivel(${indice})">
      Marcar nivel como completado ✓
    </button>
  `;

  contenido.classList.remove("hidden");
  contenido.scrollIntoView({behavior: "smooth"});
}

function completarNivel(indice) {
  nivelesCompletados[indice] = true;
  actualizarProgreso();
  alert("¡Nivel completado correctamente!");
}

function iniciarExamen() {
  const contenedor = document.getElementById("preguntas");

  contenedor.innerHTML = preguntas.map((p, i) => `
    <div class="question">
      <h3>${i + 1}. ${p.q}</h3>
      ${p.o.map((op, j) => `
        <label>
          <input type="radio" name="p${i}" value="${j}">
          ${op}
        </label>
      `).join("")}
    </div>
  `).join("");

  mostrar("examen");
  window.scrollTo(0, 0);
}

function calificar() {
  let correctas = 0;
  let contestadas = 0;

  preguntas.forEach((p, i) => {
    const seleccion = document.querySelector(`input[name="p${i}"]:checked`);

    if (seleccion) {
      contestadas++;
      if (Number(seleccion.value) === p.r) correctas++;
    }
  });

  if (contestadas !== 10) {
    alert("Debes responder las 10 preguntas.");
    return;
  }

  notaFinal = correctas;
  const aprobado = notaFinal >= 7;

  document.getElementById("mensajeResultado").textContent =
    aprobado ? "¡Felicidades, aprobado!" : "Evaluación finalizada";

  document.getElementById("nota").textContent =
    notaFinal.toFixed(1) + " / 10";

  document.getElementById("detalle").textContent =
    aprobado
      ? "Has alcanzado la calificación mínima. Ya puedes descargar tu certificado."
      : "No alcanzaste la nota mínima de 7/10. Puedes volver a estudiar y repetir la evaluación.";

  document.getElementById("descargar").classList.toggle("hidden", !aprobado);

  mostrar("resultado");
  window.scrollTo(0, 0);
}

function descargarCertificado() {
  if (notaFinal < 7) return;

  if (!window.jspdf) {
    alert("No se pudo cargar la biblioteca PDF. Comprueba tu conexión.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4"
  });

  pdf.setFillColor(16, 19, 31);
  pdf.rect(0, 0, 297, 210, "F");

  pdf.setDrawColor(255, 130, 67);
  pdf.setLineWidth(2);
  pdf.rect(9, 9, 279, 192);

  pdf.setTextColor(255, 130, 67);
  pdf.setFontSize(15);
  pdf.text("BLENDER CAD ACADEMY 3D", 148.5, 37, {align:"center"});

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(32);
  pdf.text("CERTIFICADO DE APROBACION", 148.5, 72, {align:"center"});

  pdf.setFontSize(14);
  pdf.text("Se certifica que:", 148.5, 95, {align:"center"});

  pdf.setFontSize(25);
  pdf.text(estudiante, 148.5, 115, {align:"center"});

  pdf.setFontSize(13);
  pdf.text("Ha completado satisfactoriamente la evaluacion de Fundamentos", 148.5, 135, {align:"center"});
  pdf.text("del modelado 3D con Blender aplicado al diseno CAD.", 148.5, 144, {align:"center"});

  pdf.setTextColor(255, 130, 67);
  pdf.setFontSize(21);
  pdf.text("CALIFICACION: " + notaFinal.toFixed(1) + " / 10", 148.5, 165, {align:"center"});

  pdf.setTextColor(210, 210, 220);
  pdf.setFontSize(10);
  pdf.text("Resultado academico generado por Blender CAD Academy 3D", 148.5, 185, {align:"center"});

  pdf.save("Certificado_Blender_" + estudiante.replace(/\s+/g, "_") + ".pdf");
}
