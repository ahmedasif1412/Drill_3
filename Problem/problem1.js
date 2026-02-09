//    Given the dataset of individuals,
// write a function that accesses and returns the email addresses of all individuals.

function allEmails(empArr) {
  let eachEmails = [];
  for (let index = 0; index < empArr.length; index++) {
    let details = empArr[index];
    for (let detail in details) {
      if (detail === "email") {
        eachEmails.push(details[detail]);
      }
    }
  }
  return eachEmails;
}

module.exports = allEmails;
