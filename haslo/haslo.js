// Sprawdzanie siły hasła.

function sprawdzHaslo(h) {
  var wynik = [];
  if (h.length < 8) { wynik.push('Hasło musi mieć co najmniej 8 znaków.'); }
  var d = false;
  for (var i = 0; i < h.length; i++) { if (h[i] >= 'A' && h[i] <= 'Z') { d = true; } }
  if (d == false) { wynik.push('Hasło musi zawierać wielką literę.'); }
  var c = false;
  for (var i = 0; i < h.length; i++) { if (h[i] >= '0' && h[i] <= '9') { c = true; } }
  if (c == false) { wynik.push('Hasło musi zawierać cyfrę.'); }
  var m = false;
  for (var i = 0; i < h.length; i++) { if (h[i] >= 'a' && h[i] <= 'z') { m = true; } }
  if (m == false) { wynik.push('Hasło musi zawierać małą literę.'); }
  return wynik;
}

module.exports = { sprawdzHaslo };
