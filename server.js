const dotenv = require("dotenv"); // require package
dotenv.config(); // Loads the environment variables from .env file
const express = require('express');
const mongoose = require("mongoose"); 
const methodOverride = require("method-override");
const morgan = require("morgan");
const app = express();

// Connect to MongoDB using the connection string in the .env file
mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});
mongoose.connection.on("error", (err) => {
    console.log("Error:", err);
});
mongoose.connection.on("disconnected", () => {
  console.log("Disconnected from MongoDB.");
});

const Plants = require("./models/plant.js");
app.use(express.urlencoded({ extended: false }));  
app.use(methodOverride("_method"));
app.use(morgan("dev")); 
app.use(express.static("public"));

// GET /
app.get("/", async (req, res) => {
  const plants = await Plants.find({});
  res.render("index.ejs", { plants });
});
app.get("/plants", async (req, res) => {
  const plants = await Plants.find({});
  res.render("index.ejs", { plants });
});
app.get("/plants/new", async (req, res) => {    
  res.render("new.ejs");
});
// POST /plants
app.post("/plants", async (req, res) => {
  //console.log("Form data:", req.body);
  if(req.body.isNativePlant === "on"){
        req.body.isNativePlant = true
  } else{
    req.body.isNativePlant = false;
  }
  try{
        await Plants.create(req.body);
  } catch (error) {
      console.log("Error creating plant:", error);
  }
  res.redirect("/plants/new");
});
//READ /plants/:plantId
app.get("/plants/:plantId", async (req, res) => {
    //console.log(req.params.plantId);
    const foundPlant = await Plants.findById(req.params.plantId);
    res.render("show.ejs", { plant: foundPlant });
});

//UPDATE /plants/:plantId/edit
app.get('/plants/:plantId/edit', async(req,res)=>{
    const plantId = req.params.plantId;
    const foundPlant = await Plants.findById(plantId);
    console.log(foundPlant);
    res.render("edit.ejs", { plant: foundPlant });
});
app.put('/plants/:plantId', async(req,res)=>{
    console.log("inside put method...",req.body);
  // Handle the 'isNativePlant' checkbox data
  if (req.body.isNativePlant && (req.body.isNativePlant === "on")) {
    req.body.isNativePlant = true;
  } else {
    req.body.isNativePlant = false;
  }
  console.log(req.body.name[0]);
  console.log(req.body.isNativePlant);
  // Update the plant in the database
  await Plants.findByIdAndUpdate(req.params.plantId, {name: req.body.name[0], isNativePlant: req.body.isNativePlant});
  // Redirect to the plant's show page to see the updates
  res.redirect(`/plants/${req.params.plantId}`);
});

//DELETE /plants/:plantId
app.delete('/plants/:plantId', async (req, res) => {
    console.log("Deleting plant id:",req.params.plantId);
    await Plants.findByIdAndDelete(req.params.plantId)
    res.redirect('/plants')
});
app.listen(process.env.PORT, () => {
  console.log(`Listening on port ${process.env.PORT}`);
});

