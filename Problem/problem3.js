//    Create a function that extracts and displays the names of individuals who are students (`isStudent: true`) and live in Australia.

function aussieStu(empArr) {
  let names = [];
  for (let index = 0; index < empArr.length; index++) {
    let eachObj = empArr[index];
    if (eachObj["isStudent"] === true && eachObj["country"] === "Australia") {
      names.push(eachObj["name"]);
    }
  }
  return names;
}

module.exports = aussieStu;
