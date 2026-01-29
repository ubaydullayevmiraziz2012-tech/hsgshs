let pass = 6734, bal = 500000, com = 0.02;

let lang = prompt("1) O'zbek  2) Русский");
if (lang != 1 && lang != 2) {
  alert("Noto‘g‘ri tanlov / Неверный выбор");
} else {

  let p = prompt(lang == 1 ? "Parolni kiriting" : "Введите пароль");
  if (p != pass) {
    alert(lang == 1 ? "Parol xato" : "Неверный пароль");
  } else {

    let s = prompt(lang == 1 ? "1) Balans 2) Cash" : "1) Баланс 2) Снять");

    if (s == 1) alert((lang == 1 ? "Balans: " : "Баланс: ") + bal);
    else if (s == 2) {
      let c = prompt(lang == 1 ? "Summa:" : "Сумма:");
      let t = c * (1 + com);

      t > 0 && t <= bal
        ? alert((lang == 1 ? "Qoldi: " : "Остаток: ") + (bal -= t))
        : alert(lang == 1 ? "Noto‘g‘ri summa" : "Неверная сумма");
    }
    else alert(lang == 1 ? "Noto‘g‘ri tanlov" : "Неверный выбор");
  }
}
