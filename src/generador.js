const PALABRAS_TITULO = [
  "Crónica",
  "Sombra",
  "Camino",
  "Bosque",
  "Tiempo",
  "Memoria",
  "Silencio",
  "Ciudad",
  "Río",
  "Fuego",
  "Viento",
  "Noche",
  "Alba",
  "Destino",
  "Secreto",
];

const ADJETIVOS_TITULO = [
  "olvidado",
  "eterno",
  "perdido",
  "secreto",
  "lejano",
  "oscuro",
  "luminoso",
  "infinito",
  "silencioso",
  "antiguo",
  "oculto",
  "dorado",
];

const NOMBRES_AUTOR = [
  "Gabriel",
  "Laura",
  "Jorge",
  "Mario",
  "Evelio",
  "Sofía",
  "Carlos",
  "Elena",
  "Mateo",
  "Valentina",
  "Andrés",
  "Camila",
];

const APELLIDOS_AUTOR = [
  "García",
  "Restrepo",
  "Franco",
  "Mendoza",
  "Rosero",
  "Vargas",
  "Rojas",
  "Salazar",
  "Mejía",
  "Gómez",
  "Castro",
  "Morales",
];

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegirAleatorio(lista) {
  return lista[enteroAleatorio(0, lista.length - 1)];
}

/**
 * Genera un catálogo de `n` libros con ISBN únicos de 13 dígitos.
 * @param {number} n Cantidad de libros a generar.
 * @returns {Array<{isbn: string, titulo: string, autor: string, anio: number, prestamos: number}>}
 */
function generarCatalogo(n) {
  const catalogo = [];
  const isbnsUsados = new Set();

  for (let i = 0; i < n; i++) {
    let isbn;
    do {
      const sufijo = String(enteroAleatorio(0, 9999999999)).padStart(10, "0");
      isbn = `978${sufijo}`;
    } while (isbnsUsados.has(isbn));
    isbnsUsados.add(isbn);

    const titulo = `${elegirAleatorio(PALABRAS_TITULO)} ${elegirAleatorio(ADJETIVOS_TITULO)}`;
    const autor = `${elegirAleatorio(NOMBRES_AUTOR)} ${elegirAleatorio(APELLIDOS_AUTOR)}`;
    const anio = enteroAleatorio(1900, 2026);
    const prestamos = enteroAleatorio(0, 500);

    catalogo.push({
      isbn,
      titulo,
      autor,
      anio,
      prestamos,
    });
  }

  return catalogo;
}

module.exports = { generarCatalogo };
