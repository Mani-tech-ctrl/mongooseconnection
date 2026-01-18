const mongoose = require('mongoose');

main()
    .then(() => {
    console.log("Connection Successful");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

} 

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

//const User = mongoose.model("User", userSchema);

const User = mongoose.model("User", userSchema);


User.find({}).then((res)=>{
    console.log(res)
}).catch(err => {
    console.log(err);
});

// User.insertMany([
//     {name: "Eleven", email: "calleleven@gmail.com", age: 21},
//     {name: "Wanda",  email: "connectwithwanda@gmail.com", age: 34},
//     {name: "steve",  email: "steveharri@gmail.com", age: 25},
// ]).then((data)=>{  //return promise
//     console.log(data);
// })


// const user1 = new User({name : "Stark", email: "starkcs@gmail.com", age: 34}); 

// user1.save();

// const user2 = new User({
//     name: "Captain",
//     email: "connectCaptain.yahoo.in",
//     age: 36,
// });

// user2
//  .save()
//  .then((res)=> {
//     console.log(res)
//  })
//  .catch((err) => {
//     console.log(err);
//  }); //to save in db