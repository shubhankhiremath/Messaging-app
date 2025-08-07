const express = require('express');
const app = express();
const path = require('path'); 
const mongoose = require('mongoose');
const Chat = require('./Models/chat')
const methodOverride = require('method-override'); // Import method-override for PUT and DELETE requests

const port = 3000; 

app.set('view engine', 'ejs'); // Set the view engine to EJS
app.set('views',path.join(__dirname, "views")); // Set the views directory 
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded data
app.use(methodOverride("_method"));// Middleware to override HTTP methods

main()
	.then((res) => {
				console.log("Connected to Mongo")})
	.catch((err)=> {
    console.log(err)});



async function main() {
	await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');   
}



app.get('/chats/new', (req,res) => {
	res.render("new.ejs");
});

app.get("/chats", async (req, res) => {
	let chats = await Chat.find({}); // Fetch all chats from the database
	res.render("index.ejs", { chats}); 
});


app.post('/chats',  (req, res) => {
	let {from, to, message} = req.body; // Destructure the request body
	let newChat = new Chat({ 
		from: from, 
		to: to, 
		message :message 
		
	}); // Create a new chat instance
	newChat.save() // Save the chat to the database
	console.log(newChat);
	res.redirect("/chats"); // Redirect to the chats page
});

app.get('/chats/:id/edit', async (req, res) => {
	let chat = await Chat.findById(req.params.id); // Find the chat by ID
	if (!chat) {
		return res.status(404).send('Chat not found'); // Handle case where chat is not found
	}
	res.render("edit.ejs",{ chat }); // Render the edit page with the chat data
});

app.put('/chats/:id', async (req, res) => {
	let {id} = req.params; // Get the chat ID from the request parameters
	let {message: mesg} = req.body; // Destructure the request body
	let upchat = await Chat.findByIdAndUpdate(id, 
		{ message : mesg}, {runValidators: true, new: true }); // Update the chat in the database
	// upchat.save() // Save the updated chat to the database
	console.log(mesg);
	res.redirect("/chats"); // Redirect to the chats page
});

app.get('/chats/:id/delete', async (req, res) => {
	
	
	let del = await Chat.findByIdAndDelete(req.params.id); // Delete the chat from the database
	console.log(del);
	res.redirect("/chats"); // Redirect to the chats page
});

app.get("/", (req, res) => {
  res.send("hello!!")
});





app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`); // Log the server URL
});