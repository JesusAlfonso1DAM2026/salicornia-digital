const express = require("express");
const cors = require("cors");

const fieldbookRoutes = require("./fieldbook/fieldbook.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/fieldbook", fieldbookRoutes);

app.listen(4000, () => console.log("API lista en puerto 4000"));

