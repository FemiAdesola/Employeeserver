'use strict';

const http = require('http');
const path = require('path');

const express = require('express');
const app = express();

const {port, host, storage}=require("./serverconfig.json");

const DataStorage = 
require(path.join(__dirname, storage.storageFolder, storage.dataLayer));

const dataStorage = new DataStorage();

const server = http.createServer(app);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'pageviews'));

app.use(express.urlencoded({extended:false}));
app.use(express.static(path.join(__dirname, 'public')));

const menuPath = path.join(__dirname, 'menu.html');

app.get('/', (req, res)=>res.sendFile(menuPath));

// To get all data in the json file for all employees
app.get('/all', (req,res)=>dataStorage.getAll().then(data=>res.render('allPersons',{result:data})));

// to get data for one person 
app.get('/getPerson', (req,res)=>res.render('getPerson',{
    title:'Get',
    header:'Get',
    action:'/getPerson',
}));

// to get employee

app.post('/getPerson', (req,res)=>{
    if(!req.body) res.sendStatus(500);
    const employeeId = req.body.id
    dataStorage.getOne(employeeId).then(employee=>res.render('personPage',{result:employee})) 
    .catch(error=>sendErrorPage(res,error));
})

// To remove employee from data 
app.get('/removePerson', (req,res)=>res.render('getPerson', {
    title:'Remove',
    header:'Remove a person',
    action:'/removePerson',
}));

app.post('/removePerson', (req,res)=>{
    if(!req.body) res.sendStatus(500);
    const employeeId =req.body.id;
    dataStorage.remove(employeeId)
    .then(status=>sendStatusPage(res,status))
    .catch(error=>sendErrorPage(res,error));
});


// to input form

app.get('/inputForm', (req, res)=>res.render('form', {
    title:'Add employee',
    header:'Add a new a employee',
    action:'/insert',
    id:{value:'', readonly:''},
    firstName:{value:'', readonly:''},
    lastName:{value:'', readonly:''},
    department:{value:'', readonly:''},
    salary:{value:'', readonly:''}

}));

app.post('/insert', (req,res)=>{
    if(!req.body)res.sendStatus(500);
    dataStorage.insert(req.body).then(status=>sendStatusPage(res,status))
    .catch(error=>sendErrorPage(res,error));
})

// To update
app.get('/updateForm', (req, res)=>res.render('form', {
    title:'Update employee',
    header:'Update employee data',
    action:'/updateData',
    id:{value:'', readonly:''},
    firstName:{value:'', readonly:'readonly'},
    lastName:{value:'', readonly:'readonly'},
    department:{value:'', readonly:'readonly'},
    salary:{value:'', readonly:'readonly'}

}));

app.post('/updateData', (req,res)=>{
    if(!req.body) res.sendStatus(500);
    dataStorage.getOne(req.body.id).then(person=>res.render('form',{
        title:'Update employee',
        header:'Update employee data',
        action:'/update',
        id:{value:person.id, readonly:'readonly'},
        firstName:{value:person.firstName, readonly:''},
        lastName:{value:person.lastName, readonly:''},
        department:{value:person.department, readonly:''},
        salary:{value:person.salary, readonly:''}
    }))
    .catch(error=>sendErrorPage(res,error))
})


app.post('/update', (req,res)=>{
    if(!req.body)res.sendStatus(500);
    dataStorage.update(req.body).then(status=>sendStatusPage(res,status))
    .catch(error=>sendErrorPage(res,error));
})



server.listen(port, host, ()=>console.log(`Server is running on ${host}:${port}`));

function sendErrorPage(res, error, title='Error', header='Error'){
    sendStatusPage(res,error, title, header);
}

function sendStatusPage(res, status, title='Status', header='Status'){
    return res.render('statusPage', {title, header, status});
    // return res.render('statusPage', {tittle:title, header:header, status:status});
}