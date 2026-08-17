/*Scrivi un programma che dato un array di 10 numeri interi ordinati in modo casuale li riordini in modo decrescente.
Esempio:
Input: array = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25]
Output: [25, 12, 8, 7, 6, 5, 3, 2, 1, -2, -4]*/

array = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25];

console.log(array + "\n\n");
 
array.sort( (a,b) => b-a ) //array.sort( (a,b) => a-b ) li ordina in modo crescente

console.log(array);
