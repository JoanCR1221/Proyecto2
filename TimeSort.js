
document.addEventListener("DOMContentLoaded", () => {
  const algorithmsList = document.getElementById("algorithmsList");
  const items = algorithmsList.getElementsByTagName("li");

  // Itera sobre cada nombre y agrega la clase para la animación
  for (let i = 0; i < items.length; i++) {
      items[i].classList.add("animation-item");
      items[i].style.animationDelay = (i * 0.3) + "s";
  }

 
  const btnCalcular = document.getElementById("btnCalcular");
  btnCalcular.addEventListener("click", () => {
      obtenerDatos();
  });
});

/////////////////////////////////////////////////////////////////////////////////////////////////////////


function obtenerDatos() {
  let numero = document.getElementById("numero").value;
  let result = Ordenamiento(parseInt(numero));
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

function Ordenamiento(numero) {
  let lista = [];
  for (let cont = 0; cont < 1000; cont++) {
      lista[cont] = Math.floor((Math.random() * (1000 - 1)) + 1);
  }

  let resultadoTexto = "";

  switch (numero) {
      case 1:
          resultadoTexto = ejecutarAlgoritmo("Burbuja Sort", lista, Burbuja);
          break;
      case 2:
          resultadoTexto = ejecutarAlgoritmo("Selection Sort", lista, selectionSort);
          break;
      case 3:
          resultadoTexto = ejecutarAlgoritmo("Insertion Sort", lista, insertionSort);
          break;
      case 4:
          resultadoTexto = ejecutarAlgoritmo("Merge Sort", lista, mergeSort);
          break;
      case 5:
          resultadoTexto = ejecutarAlgoritmo("Quick Sort", lista, quickSort);
          break;
      case 6:
          resultadoTexto = ejecutarAlgoritmo("Heap Sort", lista, heapSort);
          break;
      case 7:
          resultadoTexto = ejecutarAlgoritmo("Counting Sort", lista, countingSort);
          break;
      default:
          resultadoTexto = `Lo lamentamos, por el momento no disponemos de ${numero}.`;
          break;
  }

  // Mostrar resultados en el textarea
  const resultadoTextarea = document.getElementById("resultado");
  if (resultadoTextarea) {
      resultadoTextarea.value = resultadoTexto;
  } else {
      console.error("El elemento resultado no se encontró en el DOM.");
  }
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

function ejecutarAlgoritmo(nombreAlgoritmo, lista, algoritmo) {
  const start = new Date();
  const listaOriginal = lista.slice();
  const listaOrdenada = algoritmo(lista.slice());
  const end = new Date();
  const tiempoEjecucion = end.getTime() - start.getTime();

  // Construir texto con los resultados
  const textoResultados = `
       ${nombreAlgoritmo}:
      Arreglo original: ${listaOriginal.join(',')}
      Arreglo ordenado: ${listaOrdenada.join(',')}
      Tiempo de ejecución: ${tiempoEjecucion} ms
  `;
  return textoResultados;
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

let RAM = 0;
function Burbuja(lista) { 
  let n, i, k, aux; RAM = 4;//se inicializa en 4, 
  //RAM  = 1; //ram inicializa en 1 para la declaracion
  n = lista.length; 
  //RAM +=1; //incrementa por la asignacion de n
  // Algoritmo de burbuja
  for (k = 1; k < n; k++) {
      for (i = 0; i < (n - k); i++) {
          if (lista[i] > lista[i + 1]) {
              aux = lista[i];
              lista[i] = lista[i + 1];
              lista[i + 1] = aux;
              RAM += 1; //incrementa en cada intercambio de elementos
          }
      }
  }
  console.log("Consumo de Ram =" +RAM);
  return lista;
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

function selectionSort(lista) {
  const n = lista.length; RAM = 1;// se incrementa en cada comparación y asignación.
  for (let i = 0; i < n - 1; i++) {
      let indiceMenor = i;
      for (let j = i + 1; j < n; j++) {
          if (lista[j] < lista[indiceMenor]) {
              indiceMenor = j;
              RAM +=1;
          }
      }
      if (indiceMenor !== i) {
          // Intercambiar elementos
          let temp = lista[i];
          lista[i] = lista[indiceMenor];
          lista[indiceMenor] = temp;
          RAM +=1;//incrementa por cada intercambio 
      }
  }
  console.log("Consumo de Ram =" +RAM);
  return lista;
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

function insertionSort(lista) {
    const n = lista.length; RAM = 1;//se incrementa en cada comparación y asignación.
    for (let i = 1; i < n; i++) {
        let aux = lista[i];
        let j = i - 1;
        while (j >= 0 && lista[j] > aux) {
            lista[j + 1] = lista[j];
            j--;  RAM +=1;
        }
        lista[j + 1] = aux;
        RAM +=1;
    }
    console.log("Consumo de Ram =" +RAM);
    return lista;
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

function mergeSort(lista) {
  let RAM = 0; // Inicializamos el contador de RAM

  function mergeSortInternal(lista) {
    if (lista.length <= 1) {
      return lista;
    }

    const mid = Math.floor(lista.length / 2);
    const left = lista.slice(0, mid);
    const right = lista.slice(mid);

    const leftSorted = mergeSortInternal(left);
    const rightSorted = mergeSortInternal(right);

    return merge(leftSorted, rightSorted);
  }

  function merge(left, right) {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;

    while (leftIndex < left.length && rightIndex < right.length) {
      if (left[leftIndex] < right[rightIndex]) {
        result.push(left[leftIndex]);
        leftIndex++;
      } else {
        result.push(right[rightIndex]);
        rightIndex++;
      }
      RAM++; // Incrementamos RAM por cada comparación en merge
    }

    // Concatenamos los elementos restantes
    result = result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
    return result;
  }

  const sortedList = mergeSortInternal(lista);

  console.log("Consumo total de Ram =", RAM); // Imprimimos el consumo total de RAM al finalizar

  return sortedList;
}


/////////////////////////////////////////////////////////////////////////////////////////////////////////

function quickSort(lista) {
 
  RAM = 0;

  // Función interna recursiva 
  function quickSortInternal(lista) {
    if (lista.length <= 1) {
      return lista;
    }

    const pivot = lista[0]; 
    RAM += 3; // 

    const left = [];
    const right = [];

    for (let i = 1; i < lista.length; i++) {
      if (lista[i] < pivot) {
        left.push(lista[i]);
        RAM += 1; // Incrementa RAM por cada elemento agregado a left
      } else {
        right.push(lista[i]);
        RAM += 1; // Incrementa RAM por cada elemento agregado a right
      }
    }

    // Llamadas recursivas para ordenar las sublistas
    const leftSorted = quickSortInternal(left);
    const rightSorted = quickSortInternal(right);

    
    return [...leftSorted, pivot, ...rightSorted];
  }

  const sortedList = quickSortInternal(lista);
  console.log("Consumo de RAM =", RAM);
  return sortedList;
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

function heapSort(lista) { //se incrementa en la construcción del heap y en cada operación de heapify.
  RAM = 0;
  buildMaxHeap(lista);

  for (let i = lista.length - 1; i > 0; i--) {
      [lista[0], lista[i]] = [lista[i], lista[0]];
      
      heapify(lista, 0, i);   RAM += 1;//incrementa por cada heapify

  }
  console.log("Consumo de Ram =" +RAM);
  return lista;
}


function buildMaxHeap(lista) {
  const n = lista.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      heapify(lista, i, n); RAM += 1; //incrementa por cada llamada a heapify en buildmaxheap
  }
}


function heapify(lista, i, size) {
  RAM += 3;
  const left = 2 * i + 1;
  const right = 2 * i + 2;
  let largest = i;

  if (left < size && lista[left] > lista[largest]) {
      largest = left; RAM += 1;
  }

  if (right < size && lista[right] > lista[largest]) {
      largest = right; RAM += 1;
  }

  if (largest !== i) {
      [lista[i], lista[largest]] = [lista[largest], lista[i]];
      heapify(lista, largest, size); RAM += 1;
  }
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

function countingSort(lista) {//se incrementa para encontrar el valor máximo y en la construcción del array de conteo.
  // Encuentra el máximo valor en el arreglo
  let max = lista[0]; RAM = 1;
 
  for (let i = 1; i < lista.length; i++) {
      if (lista[i] > max) {
          max = lista[i]; RAM += 1;
      }
  }

  // Crea un arreglo de conteo con un tamaño igual al máximo valor encontrado
  let countArray = new Array(max + 1).fill(0);

  // Incrementa el conteo de ocurrencias de cada elemento en el arreglo
  for (let i = 0; i < lista.length; i++) { 
      countArray[lista[i]]++;  RAM += 1;
  }

  // Reconstruye el arreglo ordenado utilizando el arreglo de conteo
  let sortedIndex = 0;
  for (let i = 0; i < countArray.length; i++) {
      while (countArray[i] > 0) {
          lista[sortedIndex] = i; RAM += 1;
          sortedIndex++;
          countArray[i]--;
      }
  }
  console.log("Consumo de Ram =" +RAM);
  return lista;
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////
