require('dotenv').config();
const app = require('./src/app');

app.listen(2222,()=>{
     console.log("Server is running  on port 2222");
}) 