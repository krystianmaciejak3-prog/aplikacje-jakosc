// Obliczanie średniej ważonej ocen.

function srednia(oceny) {
    if (!Array.isArray(oceny)) {
        throw new Error('Nieprawidłowa ocena lub waga.');
    }

    if (oceny.length === 0) {
        throw new Error('Brak ocen.');
    }

    let suma = 0;
    let sumaWag = 0;

    for (const element of oceny) {
        if (
            !element ||
            !Number.isInteger(element.ocena) ||
            element.ocena < 1 ||
            element.ocena > 6 ||
            !Number.isInteger(element.waga) ||
            element.waga < 1
        ) {
            throw new Error('Nieprawidłowa ocena lub waga.');
        }

        suma += element.ocena * element.waga;
        sumaWag += element.waga;
    }

    return Math.round((suma / sumaWag) * 100) / 100;
}

module.exports = { srednia };
