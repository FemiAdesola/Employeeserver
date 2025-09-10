'use strict';

function adapt(item){
    return {
        id: +item.id,
        firstName:item.firstName,
        lastName: item.lastName,
        department:item.department,
        salary: +item.salary    
    }
}

module.exports = {adapt};