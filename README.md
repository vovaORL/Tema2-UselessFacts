# Useless Facts Generator

Această aplicație web afișează fapte aleatorii, dar interesante, folosind [Useless Facts API](https://uselessfacts.jsph.pl/).

## Structura Proiectului
- **index.html**: Structura semantică (Text, Media, Tabel).
- **style.css**: Design modern tip "Card".
- **script.js**: Logica de preluare a datelor (Fetch API).

## Cum funcționează?
1. La încărcarea paginii sau la apăsarea butonului, se trimite o cerere către API.
2. Datele (Text, ID, Limbă) sunt extrase din JSON.
3. Interfața este actualizată dinamic.
4. Erorile sunt tratate și afișate utilizatorului.

## Loguri
Deschide consola browserului (F12) pentru a vedea fluxul datelor (Start -> Status -> Data).