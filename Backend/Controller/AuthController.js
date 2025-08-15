const toDoSchema = require("../Models/todos");
// Create New Schema
const createToDo = async (req, res) => {
  try {
    const { title, description,completed } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: "Title & description required" });
    }
    const existingtodo = await toDoSchema.findOne({ title });
    if (existingtodo) {
      return res
        .status(400)
        .json({
          message: "Todo with this title already exists",
          success: false,
        });
    }
    const todo = new toDoSchema({ title, description ,completed});
    await todo.save();
    res
      .status(200)
      .json({ message: "To-do created successfully", success: true, todo });
  } catch (error) {
    res
      .status(500)
      .json({
        message: "inertnal server error",
        success: false,
        error: error.message,
      });
  }
};

//Get All To Do
const getAllToDo = async(rq,res)=>{
  try {
    const todo = await toDoSchema.find()
    if (!todo.length) {
      return res.status(200).json({
        status: 'success',
        message: 'No todos found',
        data: { todo: [] }
      });
    }
    res.status(200).json({
      status: 'success',
      message: 'Todos fetched successfully',
      data: { todo }
    });
  } catch (error) {
    res.status(500)
    .json({
      message: "inertnal server error",
      success: false,
      error: error.message,
    });
  }
}

//Update to do
const updateToDo =async(req,res)=>{
  try {
    const id = req.params?.id
    const update = req.body;
    const Allowed_update = ["title","description","completed"]
    const isValidOperation = Object.keys(update).every((update) => Allowed_update.includes(update))
    if (!isValidOperation) {
      return res.status(400).json({
        success: false,
        message: "Invalid fields in update request",
      })
    }
    const updatedTodo = await toDoSchema.findByIdAndUpdate(id, update, { new: true });

    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: updatedTodo,
    })
  } catch (error) {
    res.status(500)
    .json({
      message: "inertnal server error",
      success: false,
      error: error.message,
    });
  }
}
//toDo delete
const deleteTodo =async(req,res)=>{
try {
  const id = req.params?.id
  const deletedTodo = await toDoSchema.findByIdAndDelete(id);
  if (!deletedTodo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }
  res.status(200).json({
    success: true,
    message: "Todo deleted successfully",
    data: deletedTodo,
  })
} catch (error) {
  res.status(500)
  .json({
    message: "inertnal server error",
    success: false,
    error: error.message,
  });
}
}
module.exports = {createToDo , getAllToDo,updateToDo,deleteTodo};
