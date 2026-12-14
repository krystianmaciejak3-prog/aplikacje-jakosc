// Sprawdzanie wymagań dotyczących hasła.

function sprawdzHaslo(h) {
    if (typeof h !== 'string') {
        throw new Error('Hasło musi być tekstem.');
    }

    const wynik = [];

    if (h.length < 8) {
        wynik.push('Hasło musi mieć co najmniej 8 znaków.');
    }

    if (!/\p{Lu}/u.test(h)) {
        wynik.push('Hasło musi zawierać wielką literę.');
    }

    if (!/[0-9]/.test(h)) {
        wynik.push('Hasło musi zawierać cyfrę.');
    }

    if (!/\p{Ll}/u.test(h)) {
        wynik.push('Hasło musi zawierać małą literę.');
    }

    return wynik;
}

module.exports = { sprawdzHaslo };
