const chalk = require("chalk");
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const port = process.env.PORT;
 const route = require("./routes/index");

 
app.use(express.json());


app.use("/api", route);


mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log(chalk.green(" Connected!")))
  .catch((error) => console.log(error));


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});