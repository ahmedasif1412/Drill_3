//    Implement a function that retrieves and prints the hobbies of individuals
// with a specific age, say 30 years old.

function allHobbiesAge(empArr, age) {
  for (let index = 0; index < empArr.length; index++) {
    let details = empArr[index];
    for (let detail in details) {
      if (detail === "age") {
        if (details[detail] === age) {
          return { hobbies: details.hobbies, age: details.age };
        }
      }
    }
  }
  return "No such records were found";
}

module.exports = allHobbiesAge;
