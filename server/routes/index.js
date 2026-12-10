import express from "express"
import authroutes from "./auth.routes"
import userroutes from "./user.routes"


const routes = express.Router();

routes.use("/auth",authroutes)
routes.use("/user",userroutes)


export default routes