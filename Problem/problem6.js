//    Create a function to retrieve and display the first hobby of each individual in the dataset.

function all1stHobby(empArr) {
  let firstHobby = [];
  for (let index = 0; index < empArr.length; index++) {
    let eachObj = empArr[index];
    firstHobby.push({ name: eachObj["name"], hobby: eachObj["hobbies"][0] });
  }
  return firstHobby;
}

module.exports = all1stHobby;
