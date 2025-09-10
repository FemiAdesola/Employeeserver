'use strict';

const {readStorage, writeStorage} = require('./jsonStorage/readerWriter');

// readStorage('./jsonStorage/employees.json').then(console.log).catch(console.log);

writeStorage('./test.json', {a:3, b:4}).then(console.log).catch(console.log);

readStorage('./test.json').then(data=>Object.assign(data, {b:222, c:345})).then(modified=>writeStorage('./test.json', modified)).then(console.log)
.catch(console.log);

// Object.assign do the modification of the data 