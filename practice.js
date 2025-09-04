let input = parseInt(prompt("enter a number:"));

function isPrimNumber(number) {
  if (number <= 1) {
    console.log(`${number} is not prim number`);
    return false;
  }
  if (number === 2) {
    console.log(`${number} is prim number`);
    return true;
  }
  if (number !== 2 && number % 2 === 0) {
    console.log(`${number} is not prim nummber`);
    return false;
  }
  for (let i = 3; i * i <= number; i += 2) {
    if (number % i === 0) {
      console.log(`${number} is not prim number`);
      return false;
    }
  }
  console.log(`${number} is prim number`);
  return true;
}
isPrimNumber(input);
