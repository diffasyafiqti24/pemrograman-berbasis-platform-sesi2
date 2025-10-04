function konversiNilai(nilai) {
    if (nilai >= 85 && nilai <= 100) {
        return 'A';
    } else if (nilai >= 70 && nilai < 85) {
        return 'B';
    } else if (nilai >= 55 && nilai < 70) {
        return 'C';
    } else if (nilai >= 40 && nilai < 55) {
        return 'D';
    } else if (nilai >= 0 && nilai < 40) {
        return 'E';
    } else {
        return 'Nilai tidak valid (harus antara 0–100)';
    }
}

const prompt = require('prompt-sync')();
let input = prompt("Masukkan nilai (0–100): ");
let nilaiAngka = parseInt(input);

let hasil = konversiNilai(nilaiAngka);
console.log(`Nilai huruf: ${hasil}`);
