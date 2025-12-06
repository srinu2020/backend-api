import express from 'express';
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import {Student} from './models/Student.js'
import {connectDB} from './config/db.js'
dotenv.config();
const app=express();
const PORT=process.env.PORT
connectDB()

app.use(express.json())
app.use((req, res, next) => {
  console.log("Incoming Request: ", req.method, req.url);
  next();
});
app.get('/',(req,res)=>{
    res.send("API is running...")
})
app.post('/api/students',(req,res)=>{
    try {
        const studentData=new Student(req.body)
    studentData.save()
    res.status(201).json({message:"Student created successfully",studentData})
    
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})
// 🟣 UPDATE student
// app.put("/students/:id", async (req, res) => {
//   try {
//     const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!student) return res.status(404).json({ message: "Student not found" });
//     res.status(200).json({ message: "Student updated successfully", student });
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// });

// // 🔴 DELETE student
// app.delete("/students/:id", async (req, res) => {
//   try {
//     const student = await Student.findByIdAndDelete(req.params.id);
//     if (!student) return res.status(404).json({ message: "Student not found" });
//     res.status(200).json({ message: "Student deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });


// app.get('/api/students',async(req,res)=>{
//     try {
//         const students=await Student.find()
//         res.status(200).json(students)
//     } catch (error) {
//         res.status(500).json({error:error.message})
//     }
// })

app.put('/api/students/:id',async(req,res)=>{
    try {
       const student=await Student.findByIdAndUpdate(req.params.id,req.body,{new:true})
       if(!student){
        return res.status(404).json({message:"student not found"})
       }
       res.status(200).json({message:"student updated successfully",student})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

app.delete('/api/students/:id',async(req,res)=>{
    try {
        const student =await Student.findByIdAndDelete(req.params.id)
        if(!student){
            return res.status(404).json({message:"student not found"})
        }
        res.status(200).json({message:"student deleted successfully"})
    } catch (error) {
        res.status(500).json({error:error.message})
    }
})

app.get('/api/students/:id',async(req,res)=>{
    try {
        const student=await Student.findById(req.params.id)
        if(!student){
            return res.status(404).json({message:"student not found"})
        }
        res.status(200).json(student)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
})


app.get('/api/students',async(req,res)=>{
    try {
        let{name}=req.query
      

        const query={}
        if (name) {
query.name = { $regex: `^${name}$`, $options: "i" };
    }
      console.log("Search name:", req.query.name);
console.log("Final query:", query);
        const results=await Student.find(query)
        res.status(200).json(results)

    } catch (error) {
        res.status(500).json({error:error.message})
    }
})
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})