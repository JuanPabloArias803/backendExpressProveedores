const dotenv = require("dotenv");
const app = require("./src/app");

dotenv.config();

app.listen(process.env.PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
});