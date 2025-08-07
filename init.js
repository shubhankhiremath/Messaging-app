const mongoose = require('mongoose');
const Chat = require('./Models/chat');

main()
    .then((res) =>{
        console.log('Connected to MongoDB');
    })
    .catch(err => console.log(err)); 

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}



let allChats = [
    {
        from: "John",
        to: "Doe",
        message: "Hello, how are you?"
    },
    {
        from: "Jane",
        to: "Smith",
        message: "Hi, I'm good. How about you?"
    },
    {
        from: "Alice",
        to: "Bob",
        message: "Hey, are you coming to the party?"
    }
];


Chat.insertMany(allChats);

