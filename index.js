// index.js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('🚀 Hello from Dockerized Node.js Express Server!');
});

app.listen(PORT, () => {
    console.log(`✅ App is running`);
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});



// // input :["hello","hello","world","bob","world","World"]
// // Expected output: {'hello': 2,'world': 2,'bob': 1,'World': 1}


// // const convertObj = (arr) => {
// //   const fr = {}
// //   for(let i =0; i<arr.length; i++){
// //     if(fr[arr[i]]){
// //       fr[arr[i]] += 1;
// //     } else {
// //       fr[arr[i]] = 1;
// //     }
// //   }
// //   console.log(fr)
// // }

// // convertObj(["hello", "hello", "world", "bob", "world", "World"])

// const person = {
//   name: "Ananthu",
//   age: 25,
//   isDeveloper: true
// };


// console.log(Object.entries(person))