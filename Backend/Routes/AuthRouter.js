const {  createToDo, getAllToDo, updateToDo, deleteTodo } = require("../Controller/AuthController");
const create = require("../Models/todos");

const router = require("express").Router();

router.route('/')
    .post(createToDo)
    .get(getAllToDo)


router.route('/:id')
    .patch(updateToDo)
    .delete(deleteTodo)

module.exports =router