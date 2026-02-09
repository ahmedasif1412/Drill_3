//    Implement a loop to access and log the city and country of each individual in the dataset.

function allCityCountry(empArr) {
  let cityCountry = [];
  for (let index = 0; index < empArr.length; index++) {
    let eachObj = empArr[index];
    cityCountry.push({
      name: eachObj["name"],
      city: eachObj["city"],
      country: eachObj["country"],
    });
  }
  return cityCountry;
}

module.exports = allCityCountry;
