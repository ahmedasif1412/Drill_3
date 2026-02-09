//    Write a function that accesses and logs the name and city of the individual
// at the index position 3 in the dataset.

// This is for id: 3:

// function detailsOfIdx3(empArr) {
//   for (let index = 0; index < empArr.length; index++) {
//     let eachObj = empArr[index];
//     if (eachObj["id"] === 3) {
//       return { name: eachObj["name"], city: eachObj["city"] };
//     }
//   }
// }

// Correct solution since the question is about index position 3:
function detailsIdx3(empArr) {
  let idx3Obj = empArr[3];
  return { name: idx3Obj["name"], city: idx3Obj["city"] };
}

module.exports = detailsIdx3;
