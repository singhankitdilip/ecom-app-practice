import bcrypt from "bcryptjs";
import User from "../models/user.models";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(301).json("enter all fields");
  }
  try {
    const hashed = bcrypt.hashSync(password, 10, process.env.JWT_SECRET);
    const user = await User.create({
      name,
      email,
      password: hashed,
    });
    const { password: _, ...userData } = user.toObject();
    res.json({ message: "user create", userData });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "enter email or password" });
  }
  try {
    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
     return  res.status(401).json({ message: "Invalid email or password" });

    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    const userData = user.toObject();
    delete userData.password;
    res.json({
      message: "Login successful",
      token,
      user: userData,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const logout = () => {};
