const Teacher = require("../models/Teacher.Model");

exports.createTeacher = async (req, res) => {
    try{
        const { name, subject, designation, bio, image } = req.body;
        if(!name || !subject || !designation || !bio || !image){
            return res.status(400).json({ status: "N", error: "All fields are required" });
        }
        const newTeacher = new Teacher({
            name,
            subject,
            designation,
            bio,
            image,
        

        });
        await newTeacher.save();
        return res.status(201).json({ status: "Y", message: "Teacher created Successfully."});
    }catch(error) {
        console.log(error);
        return res.status(500).json({ status: "N", error: `Internal Server: ${error}`});
    }
};

exports.getTeachers = async (req, res) => {
    try{
        const teachers = await  Teachers.find();
        if (!teachers || Teachers.length === 0) {
            return res.status(400).json({ status: "Y", message: "No data found" });
        }
        return res.status(200).json({ status: "Y", message: "Success", data:teachers});
        
    }catch (error){
        console.log(error);
        return res.status(500).json({ status: "N", error:`Internal server Error: ${error}`});
    }

};

exports.deleteTeacher = async (req, res)=> {
    let id = req.params.id;
    try{
        const teacher = await Teacher.findByIdAndDelete(id);
        if(!teacher){
            return res.status(400).json({ status: "Y", message: "No teacher found"});
        }
        return res.status(200).json({ status: "Y", message: "Teacher Deleted Successfully"});
    }catch (error){
        console.log(error);
        return res.status(500).json({ status: "N", error: `Internal Server Error: ${error}`});
    }

};

exports.updateTeacher = async (req, res)=>{
    let id= req.params.id;
    try{
        const{name, subject, designation, bio, image } = req.body;
        if ( !name || !subject || !designation || !bio || !image) {
            return res.status(400).json({ status: "N", error: "All fields are required"});
        }
        const teacher = await Teacher.findById(id);
        if(!teacher){
            return res.status(400).json({status: "Y", message:"No teacher found"});
        }
        const updateTeacher = await Teacher.findByIdAndDelete(id, {
            name,
            subject,
            designation,
            bio,
            image,
            
        });
        if (updateTeacher) {
            return res.status(201).json({status: "Y", message:"Teacher Updated Successfully"});
        }
    }catch (error){
        console.log(error);
        return res.status(500).json({sttus:"N", error:`Internal Server Eroor: ${error}`});
    }
};