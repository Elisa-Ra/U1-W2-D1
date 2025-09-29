/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/

/* Principali datatype in Javascript:
- Numeri -> Sono valori di tipo numerico (es. 1, 1000, 54 ecc...)
- Stringhe -> Le stringhe sono valori di tipo testuale, e vanno scritte tra gli apici (es. 'ciao', 'testo', '54', in questo ultimo caso 54 non è un numero ma una stringa di testo)
- Booleani -> i booleani restituiscono i valori 'true' e 'false' (vero/falso) e si possono utilizzare con gli operatori logici
- Undefined -> è un valore che non è stato ancora definito
- Null -> è un valore nullo, vuoto
*/

/* ESERCIZIO 2
 Crea una variable chiamata "myName" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

let myName = 'Elisa' 
console.log(myName)

/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un'addizione (una somma) dei numeri 12 e 20.
*/

let num1 = 12
let num2 = 20
let somma = num1 + num2 
console.log(somma)

let somma2 = 12 + 20
console.log(somma2)

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

let x = 12
console.log(x)

/* ESERCIZIO 5
  Riassegna un nuovo valore alla variabile "myName" già esistente: il tuo cognome.
  Dimostra l'impossibilità di riassegnare un valore ad una variabile dichiarata con il costrutto const.
*/

myName = 'Raeli'
console.log(myName)
/*const nome = 'Elisa'
console.log(nome)
nome = 'Raeli'
console.log(nome)*/

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

let sottrazione = 4 - x
console.log (sottrazione)


/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 EXTRA: verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
*/

let name1 = 'john'
let name2 = 'John'
let diversa = name1 === name2
console.log(diversa)
/* EXTRA */
let uguaglianza = name1 === name2.toLowerCase() //questo comando serve a scrivere tutta la stringa in minuscolo
console.log(uguaglianza)