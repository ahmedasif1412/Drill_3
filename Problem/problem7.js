//    Write a function that accesses and prints the names and email addresses of individuals aged 25.

function aged25(empArr) {
  let nameEmailOf25 = [];
  for (let index = 0; index < empArr.length; index++) {
    let eachObj = empArr[index];
    if (eachObj["age"] === 25) {
      nameEmailOf25.push({ name: eachObj["name"], email: eachObj["email"] });
    }
  }
  return nameEmailOf25;
}

module.exports = aged25;
