const mongoose = require("mongoose");

main().then(()=>{
    console.log("Connection Succcessfully For Books");
}).catch((err)=>{
    console.log(err);
})


async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

//1st define schema

const bookSchema = new mongoose.Schema({
    //1st way to define
    // title: String,
    // author: String,
    // price: Number,

    // 2nd way
    title: {
        type: String,
        required: true, //compulsory without tile show err in access
    },
    author: {
        type : String,
    },

    price: {
        type: Number,
    },

});

//to form collection
const Book = mongoose.model("Book", bookSchema);

//insert DATA in book

let book1 = new Book({
    title: "The Pragmatic Programmer",
    author: "Hunt & Thomas",
    price: 750,
    category: "non-fiction",
});

book1.save().then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});