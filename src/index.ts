import "dotenv/config"
import express from "express"
import { connectDatabase, db } from "./prisma/db";


const app = express();

app.use(express.json());

app.get("/", (req, res)=>{
  res.status(200).json({message:"Server is running..."})
})

app.post("/users", async(req, res, next)=>{
 try{
  const user = await db.orm.public.User
      .select("id", "email", "name")
      .create({ email: req.body.email, name: req.body.name ?? null });
 
  res.status(201).json(user)
 }catch(err){
  console.log(err)
 }
})

app.get("/users", async(req, res, next)=>{
  try{
    const users = await db.orm.public.User.all()
    res.status(200).json(users);
  }catch(err){
    console.log(err)
  }
})

const port = 3000;

await connectDatabase();

const server = app.listen(port,()=>{
  console.log(`Server is running on port http://localhost:${port}`)
});



