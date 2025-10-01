const mongoose=require("mongoose");
const Chat = require("./models/chat.js");

main()
    .then((res)=>{
        console.log("connection successful");
    }).catch((err) =>{
        console.log(err);
    });

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
};

let allChats=[
    {
        from:"rahul",
        to:"ram",
        msg:"send me you exam sheets",
        created_at: new Date()
    },
    {
        from:"neha",
        to:"priya",
        msg:"send me notes for exams",
        created_at: new Date()
    },
    {
        from:"raju",
        to:"raja",
        msg:"teach me js callbacks",
        created_at: new Date()
    },
    {
        from:"sid",
        to:"sidh",
        msg:"call me later",
        created_at: new Date()
    },
    {
        from:"ram",
        to:"lakshay",
        msg:"teach me restful api's",
        created_at: new Date()
    }
];    
Chat.insertMany(allChats);



