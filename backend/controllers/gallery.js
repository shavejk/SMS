const Gallery = require("../models/Gallery.Model");

exports.createGallery = async (req, res) => {
    try{
        const { title, imageUrl, date } = req.body;
        if(!title ||  !imageUrl || !date ){
            return res.status(400).json({ status: "N", error: "All fields are required" });
        }
        const newGallery = new Gallery({
            title,
            imageUrl,
            date,
        

        });
        await newGallery.save();
        return res.status(201).json({ status: "Y", message: "Gallery created Successfully."});
    }catch(error) {
        console.log(error);
        return res.status(500).json({ status: "N", error: `Internal Server: ${error}`});
    }
};

exports.getGallerys = async (req, res) => {
    try{
        const gallerys = await  Gallery.find();
        if (!gallerys || gallerys.length === 0) {
            return res.status(400).json({ status: "Y", message: "No data found" });
        }
        return res.status(200).json({ status: "Y", message: "Success", data:gallerys});
        
    }catch (error){
        console.log(error);
        return res.status(500).json({ status: "N", error:`Internal server Error: ${error}`});
    }

};

exports.deleteGallery = async (req, res)=> {
    let id = req.params.id;
    try{
        const gallery = await Gallery.findByIdAndDelete(id);
        if(!gallery){
            return res.status(400).json({ status: "Y", message: "No gallery found"});
        }
        return res.status(200).json({ status: "Y", message: "Gallery Deleted Successfully"});
    }catch (error){
        console.log(error);
        return res.status(500).json({ status: "N", error: `Internal Server Error: ${error}`});
    }

};

exports.updateGallery = async (req, res)=>{
    let id= req.params.id;
    try{
        const{ title, imageUrl, date} = req.body;
        if (!title || !imageUrl || !date ) {
            return res.status(400).json({ status: "N", error: "All fields are required"});
        }
        const gallery = await Gallery.findById(id);
        if(!gallery){
            return res.status(400).json({status: "Y", message:"No Gallery found"});
        }
        const updateGallery = await Gallery.findByIdAndDelete(id, {
            title,
            imageUrl,
            date,
            
        });
        if (updateGallery) {
            return res.status(201).json({status: "Y", message:"Gallery Updated Successfully"});
        }
    }catch (error){
        console.log(error);
        return res.status(500).json({sttus:"N", error:`Internal Server Eroor: ${error}`});
    }
};