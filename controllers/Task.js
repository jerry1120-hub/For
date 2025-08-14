const TaskModel = require("../Models/TaskModel");

const CreateTask = async (req, res) => {
  const {
    projectTitle,
    description,
    Assigned_To,
    StartDate,
    EndDate,
    isCompleted,
    Assigned_by
  } = req.body;
  try {
    const taskExist = await TaskModel.findOne({ projectTitle, Assigned_To });
    if (taskExist) {
      return res.status(511).json({
        message: "Task Already assigned to this user",
      });
    }
    const newTask = new TaskModel({
      projectTitle,
      description,
      Assigned_To,
      StartDate,
      EndDate,
      isCompleted,
      Assigned_by
    });
    const result = await newTask.save();
    res.json({
      _id: result._id,
      projectTitle: result.projectTitle,
      Assigned_To: result.Assigned_To,
      StartDate: result.StartDate,
      EndDate: result.EndDate,
      description: result.description,
      Assigned_by: result.Assigned_by
    });
  } catch (error) {
    console.log(error);
    res.status(404).json({ message: "ERROR OCCURED" });
  }
};

const GetTask = async (req, res) => {
  try {
    const dreep = await TaskModel.find().sort({ createdAt: -1 }).populate("Assigned_by")
    res.json(dreep);
  } catch (error) {
    console.log(error);
  }
};
const AllTask = (req, res) => {
  try {
    res.json({ message: "Bye Bye" });
  } catch (error) {
    console.log(error);
  }
};
const GetSingleTask = async (req, res) => {
  const {id}= req.params;
  try {
    const dreep = await TaskModel.findById(id);
    if(!dreep){
      return res.status(406).json({
        message: "Task Id not found"
      })
    }
    res.json(dreep);
  } catch (error) {
    console.log(error);
  }
};
const   DeleteSingleTask = async (req, res) => {
  const {id}= req.params;
  try {
    const dreep = await TaskModel.findByIdAndDelete(id);
    if(!dreep){
      return res.status(406).json({
        message: "Task Id not found"
      })
    }
    res.status(201).json({
      message: "Task Deleted Successfully"
    });
  } catch (error) {
    console.log(error);
  }
};
const UpdateSingleTask = async (req, res) => {
  const {id}= req.params;
  const {
    projectTitle,
    description,
    Assigned_To,
    StartDate,
    EndDate,
    isCompleted,
    projectLink,
    status,
    
  } = req.body;
  try {
    const dreep = await TaskModel.findById(id);
    if(!dreep){
      return res.status(406).json({
        message: "Task Id not found"
      })
    }else{
    dreep.projectTitle=projectTitle || task.projectTitle
        dreep.description=description || task.description
            dreep.Assigned_To=Assigned_To || task.Assigned_To
                dreep.StartDate=StartDate || task.StartDate
                    dreep.EndDate=EndDate || task.EndDate
                        dreep.isCompleted=isCompleted || task.isCompleted
                            dreep.projectLink=projectLink || task.projectLink
                                dreep.status=status || task.status
    }
await dreep.save()
    res.json(dreep);
  } catch (error) {
    console.log(error);
  }
};
module.exports = {
  CreateTask,
  GetTask,
  AllTask,
  GetSingleTask,
  DeleteSingleTask,
  UpdateSingleTask
};
