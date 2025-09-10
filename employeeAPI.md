# Employee data storage

## employees.json

The id is unique

```json
[
    {
        "id":1,
        "firstName":"Leila",
        "lastName":"Hokki",
        "department":"ICT",
        "salary":4000
    },
    {
        "id":2,
        "firstName":"Matt",
        "lastName":"River",
        "department":"ICT",
        "salary":4000
    },
       {
        "id":3,
        "firstName":"Femi",
        "lastName":"Adesola",
        "department":"ICT",
        "salary":4000
    }
]
```
---
### public API (methods of Datastorage)

#### dataStorageLayer.js

-   getAll()
    -   returns an array of all employee / empty array []

-   getOne(id)
    -   returns an employee object / NOT_FOUND

-   insert (newEmployee)
    -   returns INSERT_OK / NOT_INSERTED / ALREADY_IN_USE

-   update(updated)
    -   returns UPDATE_OK / NOT_UPDATED 

-   remove(id)
    -   returns REMOVE_OK / NOT_FOUND / NOT_REMOVED

-   getter for status codes
    -   returns status codes
---

### Private API

#### readerWriter.js
-   readStorage(storageFile)
    -   returns an array of employee / []

-   writeStorage(storageFile, data)
    -   returns true / false

#### storageLayer.js

-   getAllFromStorage()
    -   returns an array of employee []

-   getOneFromStorage(id)
    -   returns an employee object / null

-   addToStorage(newEmployee)
    -   returns true / false

-   updateStorage(updatedEmployee)
    -   returns true / false

-   removeFromStorage(id)
    -   returns true  / false

---

### status codes and messages

```js
const CODES = {
    PROGRAM_ERROR:0,
    NOT_FOUND:1,
    INSERT_OK:2,
    ....
}
```

The format of an status message is :

(status types are `error` or `info`)

---

```js
const MESSAGES = {
    PROGRAM_ERROR: ()=>({
        message:'Sorry Error in the program',
        code:CODE.PROGRAM_ERROR,
        type:'error'
    }),
    NOT_FOUND:id =>({
        message:`No employee found with id ${id}`,
        code: CODES.NOT_FOUND,
        type:'error'
    }),
    INSERT_OK: id=>({
        message:` Employee ${id} was inserted`,
        code: CODES.INSERT_OK,
        type:'info'
    }),
    ....
}
```

