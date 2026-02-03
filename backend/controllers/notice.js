const Notice = require("../models/Notice.Model");

exports.createNotice = async (req, res) => {
    try{
        const { title, description, date, category } = req.body;
        if(!title ||  !description || !date || !category){
            return res.status(400).json({ status: "N", error: "All fields are required" });
        }
        const newNotice = new Notice({
            title,
            description,
            date,
            category,
        

        });
        await newNotice.save();
        return res.status(201).json({ status: "Y", message: "Notice created Successfully."});
    }catch(error) {
        console.log(error);
        return res.status(500).json({ status: "N", error: `Internal Server: ${error}`});
    }
};

exports.getNotices = async (req, res) => {
    try{
        const notices = await  Notices.find();
        if (!notices || Notices.length === 0) {
            return res.status(400).json({ status: "Y", message: "No data found" });
        }
        return res.status(200).json({ status: "Y", message: "Success", data:notices});
        
    }catch (error){
        console.log(error);
        return res.status(500).json({ status: "N", error:`Internal server Error: ${error}`});
    }

};

exports.deleteNotice = async (req, res)=> {
    let id = req.params.id;
    try{
        const notice = await Notice.findByIdAndDelete(id);
        if(!notice){
            return res.status(400).json({ status: "Y", message: "No notice found"});
        }
        return res.status(200).json({ status: "Y", message: "Notice Deleted Successfully"});
    }catch (error){
        console.log(error);
        return res.status(500).json({ status: "N", error: `Internal Server Error: ${error}`});
    }

};

exports.updateNotice = async (req, res)=>{
    let id= req.params.id;
    try{
        const{ title, description, date, category} = req.body;
        if (!title || !description || !date ||!category ) {
            return res.status(400).json({ status: "N", error: "All fields are required"});
        }
        const notice = await Notice.findById(id);
        if(!notice){
            return res.status(400).json({status: "Y", message:"No notice found"});
        }
        const updateNotice = await Notice.findByIdAndDelete(id, {
            title,
            description,
            date,
            category,
            
        });
        if (updateNotice) {
            return res.status(201).json({status: "Y", message:"Notice Updated Successfully"});
        }
    }catch (error){
        console.log(error);
        return res.status(500).json({sttus:"N", error:`Internal Server Eroor: ${error}`});
    }
};