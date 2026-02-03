const Event = require("../models/Event.Model");

exports.createEvent = async (req, res) => {
    try{
        const { title, description, shortDescription, date, location } = req.body;
        if(!title || !description || !shortDescription || !date || !location){
            return res.status(400).json({ status: "N", error: "All fields are required" });
        }
        const newEvent = new Event({
            title,
            description,
            shortDescription,
            date,
            location,

        });
        await newEvent.save();
        return res.status(201).json({ status: "Y", message: "Event created Successfully."});
    }catch(error) {
        console.log(error);
        return res.status(500).json({ status: "N", error: `Internal Server: ${error}`});
    }
};

exports.getEvents = async (req, res) => {
    try{
        const events = await Event.find();
        if (!events || events.length === 0) {
            return res.status(400).json({ status: "Y", message: "No data found" });
        }
        return res.status(200).json({ status: "Y", message: "Success", data:events});
        
    }catch (error){
        console.log(error);
        return res.status(500).json({ status: "N", error:`Internal server Error: ${error}`});
    }

};

exports.deleteEvent = async (req, res)=> {
    let id = req.params.id;
    try{
        const event = await Event.findByIdAndDelete(id);
        if(!event){
            return res.status(400).json({ status: "Y", message: "No Event found"});
        }
        return res.status(200).json({ status: "Y", message: "Event Deleted Successfully"});
    }catch (error){
        console.log(error);
        return res.status(500).json({ status: "N", error: `Internal Server Error: ${error}`});
    }

};

exports.updateEvent = async (req, res)=>{
    let id= req.params.id;
    try{
        const{ title, description, shortDescription, date, location} = req.body;
        if (!title || !description || !shortDescription  || !date || !location) {
            return res.status(400).json({ status: "N", error: "All fields are required"});
        }
        const event = await Event.findById(id);
        if(!event){
            return res.status(400).json({status: "Y", message:"No Event found"});
        }
        const updateEvent = await Event.findByIdAndDelete(id, {
            title,
            description,
            shortDescription,
            date,
            location,
        });
        if (updateEvent) {
            return res.status(201).json({status: "Y", message:"Event Updated Successfully"});
        }
    }catch (error){
        console.log(error);
        return res.status(500).json({sttus:"N", error:`Internal Server Eroor: ${error}`});
    }
};