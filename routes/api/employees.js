const express = require('express')
const { getAllEmployees, createNewEmployee, updateEmployee, deleteEmployee, getEmployee} = require('../../controllers/employeescontroller')
const routes = express.Router()
const ROLES_LIST = require('../../config/roles_list');
const verifyroles = require('../../middleware/verifyroles')



routes.route('/')
    .get(getAllEmployees)
    .post(verifyroles(ROLES_LIST.admin, ROLES_LIST.Editor, ROLES_LIST.user), createNewEmployee)
    .put(verifyroles(ROLES_LIST.admin, ROLES_LIST.Editor, ROLES_LIST.user), updateEmployee)
    .delete(verifyroles(ROLES_LIST.admin, ROLES_LIST.user), deleteEmployee)
routes.route('/:id')
    .get(getEmployee)

module.exports = routes