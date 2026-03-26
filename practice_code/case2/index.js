const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, (answer) => resolve(answer)));
}

function getWeekDay(day, month, year) {
  const weekDays = [
    'Воскресенье',
    'Понедельник',
    'Вторник',
    'Среда',
    'Четверг',
    'Пятница',
    'Суббота',
  ];

  const date = new Date(year, month - 1, day);
  return weekDays[date.getDay()];
}

function isLeapYear(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

function getAge(day, month, year) {
  const today = new Date();
  let age = today.getFullYear() - year;

  const birthdayPassed =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day);

  if (!birthdayPassed) {
    age -= 1;
  }

  return age;
}

const digits = {
  '0': [' *** ', '*   *', '*   *', '*   *', ' *** '],
  '1': ['  *  ', ' **  ', '  *  ', '  *  ', ' *** '],
  '2': [' *** ', '*   *', '   * ', '  *  ', '*****'],
  '3': ['**** ', '    *', ' *** ', '    *', '**** '],
  '4': ['*  * ', '*  * ', '*****', '   * ', '   * '],
  '5': ['*****', '*    ', '**** ', '    *', '**** '],
  '6': [' *** ', '*    ', '**** ', '*   *', ' *** '],
  '7': ['*****', '   * ', '  *  ', ' *   ', '*    '],
  '8': [' *** ', '*   *', ' *** ', '*   *', ' *** '],
  '9': [' *** ', '*   *', ' ****', '    *', ' *** '],
};

function printBigDate(dateString) {
  for (let row = 0; row < 5; row += 1) {
    let line = '';

    for (const char of dateString) {
      if (char === ' ') {
        line += '   ';
      } else {
        line += `${digits[char]?.[row] || '     '} `;
      }
    }

    console.log(line);
  }
}

async function main() {
  const day = Number(await ask('Введите день рождения: '));
  const month = Number(await ask('Введите месяц рождения: '));
  const year = Number(await ask('Введите год рождения: '));

  console.log(`День недели: ${getWeekDay(day, month, year)}`);
  console.log(`Год високосный: ${isLeapYear(year) ? 'Да' : 'Нет'}`);
  console.log(`Возраст: ${getAge(day, month, year)} лет`);

  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  const yyyy = String(year);

  console.log('Дата рождения в формате электронного табло:');
  printBigDate(`${dd} ${mm} ${yyyy}`);

  rl.close();
}

main();
