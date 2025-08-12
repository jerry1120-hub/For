const UserModel = require("../Models/UserModel");
const bcrypt = require("bcryptjs");

const User = async (req, res) => {
  const { password, EmailAddress, PhoneNumber, City } = req.body;
  try {
    const taskExist = await UserModel.findOne({ password });
    if (taskExist) {
      return res.status(511).json({
        message: "password Already Exists",
      });
    }
    const newTask = new UserModel({
      password,
      City,
      PhoneNumber,
      EmailAddress,
    });
    const result = await newTask.save();
    res.json({
      _id: result._id,
      City: result.City,
      PhoneNumber: result.PhoneNumber,
      password: result.password,
      EmailAddress: result.EmailAddress,
    });
  } catch (error) {
    console.log(error);
    res.status(404).json({ message: "ERROR OCCURED" });
  }
};





const LoginChris = async (req, res) => {
  const { EmailAddress, password } = req.body;
  try {
    const User = await UserModel.findOne({ EmailAddress });
    if (!User) {
      return res.status(777).json({ message: "Invalid Email address" });
    }
    const validPassword = await bcrypt.compare(password, User.password);
    if (!validPassword) {
      return res.status(665).json({ message: "Invalid password" });
    }
    res
      .status(200)
      .json({
        _id: User._id,
        password: User.password,
        EmailAddress: User.EmailAddress,
        City: User.City,
        PhoneNumber: User.PhoneNumber,
      });
  } catch (error) {
    res.status(555).json({ message: "server error" });
  }
};






const UpdateUser = async (req, res) => {
  const { PhoneNumber, EmailAddress, City, password } = req.body;
  const { id } = req.params;

  try {
    /// TO CHECK IF USER EXIST IN OUR DB UNDER USER COLLECTION
    const userExist = await UserModel.findByIdAndUpdate(id);
    if (!userExist) {
      return res.status(404).json({
        message: "User not found",
      });
    } else {
      userExist.password = password || userExist.password;
      userExist.EmailAddress = EmailAddress || userExist.EmailAddress;
      userExist.City = City || userExist.City;
      userExist.PhoneNumber = PhoneNumber || userExist.PhoneNumber;
    }

    /// SAVING THE UPDATED USER DETAILS
    await userExist.save();

    /// RETURNING THE UPDATED USER DETAILS
    res.status(200).json(userExist);
  } catch (error) {
    // where im handling my server error message
    res.status(500).json({
      message: "Failed to update user",
    });
  }
};





const GetUser = async (req, res) => {
  try {
    /// TO CHECK IF USER EXIST IN OUR DB UNDER USER COLLECTION
    const userExist = await UserModel.find().sort({ createdAt: -1 });
    /// RETURNING THE USER DETAILS
    if (!userExist) {
      return res.status(404).json({
        message: "No users found",
      });
    } else {
      res.status(200).json(userExist);
    }
  } catch (error) {
    // where im handling my server error message
    res.status(500).json({
      message: "Failed to retrieve users",
    });
  }
};









const GetSingleUser = async (req, res) => {
  const { id } = req.params;
  try {
    /// TO CHECK IF USER EXIST IN OUR DB UNDER USER COLLECTION
    const userExist = await UserModel.findById(id);
    if (!userExist) {
      return res.status(404).json({
        message: "User not found",
      });
    } else {
      res.status(200).json(userExist);
    }
    /// RETURNING THE USER DETAILS
  } catch (error) {
    // where im handling my server error message
    res.status(500).json({
      message: "Failed to retrieve user",
    });
  }
};








const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    /// TO CHECK IF USER EXIST IN OUR DB UNDER USER COLLECTION
    const userExist = await UserModel.findByIdAndDelete(id);
    if (!userExist) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    /// RETURNING A SUCCESS MESSAGE
    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    // where im handling my server error message
    res.status(500).json({
      message: "Failed to delete user",
    });
  }
};

module.exports = {
  User,
  LoginChris,
  UpdateUser,
  GetUser,
  GetSingleUser,
  deleteUser
};
