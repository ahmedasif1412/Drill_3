//    Implement a loop to access and print the ages of all individuals in the dataset.

function allAges(empArr) {
  let nameWithAge = [];
  for (let index = 0; index < empArr.length; index++) {
    let eachObj = empArr[index];
    nameWithAge.push({ name: eachObj["name"], age: eachObj["age"] });
  }
  return nameWithAge;
}

module.exports = allAges;
