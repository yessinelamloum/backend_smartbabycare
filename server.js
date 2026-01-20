// server.js 
const express = require("express"); 
const cors = require("cors"); 
const dotenv = require("dotenv"); 
const path=require ("path");
const connectDB = require("./config/db.js"); 
dotenv.config(); 
const app = express(); 
// Connexion BDD 
connectDB(); 
// Middleware 
app.use(cors()); 
app.use(express.json()); 
//static folder for images ywali public fel template
app.use("/uploads",express.static(path.join(__dirname,"/uploads")));
// Routes 
app.use("/api/users", require("./routes/userRoutes")); 
app.use("/api/reservations", require("./routes/reservationRoutes")); 
app.use("/api/services", require("./routes/serviceRoutes")); 
app.use("/api/auth",require("./routes/authRoutes.js"));
// Lancer le serveur 
const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => { 
console.log(`
🚀
 Serveur lancé sur http://localhost:${PORT}`); 
});

