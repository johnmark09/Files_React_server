const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send('Hello, Wolrd! This is my first back-end and server!')

});

app.listen(PORT, () => {
    console.log('Server is running on http://localhost:${PORT}');

});

 