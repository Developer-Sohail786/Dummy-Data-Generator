
// creating a dummy data
const names = ["Sanu", "Sohail", "Ayan"];
const salary = [45000, 35000, 40000];
const language = ["Javascript", "Java", "Python"];
const city = ["Guwahati", "Shillong", "Kolkata"];
const isManager = [true, false];
// function to randomly generate dummy data

function generateData() {
  return {
    name: names[Math.floor(Math.random() * names.length)],
    salary: salary[Math.floor(Math.random() * salary.length)],
    language: language[Math.floor(Math.random() * language.length)],
    city: city[Math.floor(Math.random() * city.length)],
    isManager: isManager[Math.floor(Math.random() * isManager.length)],
  };
}
// loop for generating 10 data at once
export function generateAll() {
  const newEmp = [];
  for (let i = 0; i < 10; i++) {
    newEmp.push(generateData());
  }
  return newEmp;
}
//  generateAll() //call this in server.js

// let randomName = Math.floor(Math.random() * names.length);
// let randomSalary = Math.floor(Math.random() * salary.length);
// let randomlanguage = Math.floor(Math.random() * language.length);
// let randomCity = Math.floor(Math.random() * city.length);
// let random_isManager = Math.floor(Math.random() * isManager.length);
// console.log(
//   names[randomName],
//   salary[randomSalary],
//   language[randomlanguage],
//   city[randomCity],
//   isManager[random_isManager]
// );
