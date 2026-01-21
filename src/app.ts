import express, { Express } from "express";
import { allPlayersWithACount, healthChecks, healthStatus, player, singlePlayerById, calculateRating } from "./services/playerService";

// Initialize Express application
const app: Express = express();

// Define a route
app.get("/", (req, res) => {
    res.send("Hello, World!");
    
});

// Define a route for the current health status of the API
app.get("/api/v1/health", (req, res) => {
       const health: healthStatus = healthChecks();
       
       res.json(health);
});

// Define a route for all the players' information
app.get("/api/v1/players", (req, res) => {
       const players: player[] = allPlayersWithACount();
       
       res.json(players);
});

// Define a route for a single player with a specific ID
app.get("/api/v1/players/:id", (req, res) => {
       const aPlayer: player | undefined = singlePlayerById(Number(req.params.id));

       if(aPlayer === undefined){
              return res.status(404).json({error:"Player Not Found"});
       }
       
       res.json(aPlayer);
});

// Define a route for a player's rating with specific id
app.get("/api/v1/players/:id/rating", (req, res) => {
       const rating: number = calculateRating(Number(req.params.id));
       
       res.json(rating);
});

export default app;