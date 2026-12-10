import mongoose from "mongoose"
import User from "../models/user.models"

export const getUser = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ user });
};


export const deleteUser = async(req,res,next) => {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(404).json({ message: "No such user" });
    try {
        const delUser = await User.findByIdAndDelete(id)
        if(!delUser) return res.status(404).json({message: "No such user"})
        res.status(200).json(delUser)
    } catch (error) {
        res.status(404).json({ message: error })
    }
}