'use strict';

const {
    getAllFromStorage, 
    getOneFromStorage,
addToStorage,
updateStorage,
removeFromStorage} = require('./jsonStorage/storageLayer');

// ####################################

// // To get all employee
// getAllFromStorage().then(console.log).catch(console.log);

// ####################################

// //To get one employee
// getOneFromStorage(2).then(console.log).catch(console.log);



// ####################################

// // To add to the file const emp  to above(employees.json)
// const emp =   {
//     "id":"",
//     "firstName":"Ade",
//     "lastName":"Adesola",
//     "department":"ICT",
//     "salary":5000
// };

// addToStorage(emp).then(console.log).catch(console.log)

// ####################################

// // To Update to the file (employees.json)
// const empupdated = {
//     "id": 4,
//     "firstName": "Vera",
//     "lastName": "River",
//     "department": "admin",
//     "salary": 8000
// };
// updateStorage(empupdated)
//     .then(console.log)
//     .catch(console.log);

// ####################################

// To remove from the employee data json
removeFromStorage(0)
.then(console.log)
.catch(console.log)