import dotenv from "dotenv";
// Load the secrets (database link, JWT secret) from the .env file - dotenv slides
dotenv.config();
// We run "yarn dev" from the client folder, so also look one folder up for .env
dotenv.config({ path: "../.env" });

 const config = {
 env: process.env.NODE_ENV || 'development', 
 port: process.env.PORT || 3000,
 jwtSecret: process.env.JWT_SECRET || "YOUR_secret_key", 
 mongoUri: process.env.MONGODB_URI ||
 process.env.MONGO_HOST ||
 'mongodb://' + (process.env.IP || 'localhost') + ':' + 
(process.env.MONGO_PORT || '27017') +
 '/mernproject' 
 }
 export default config