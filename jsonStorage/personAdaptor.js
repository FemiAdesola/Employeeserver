'use strict';

function adapt(item){
    console.log('personAdaptor')
    return Object.assign(item, {
        id: +item.id,
        salary: +item.salary // also salary: Number(item.salary)
    })
}

module.exports = {adapt};