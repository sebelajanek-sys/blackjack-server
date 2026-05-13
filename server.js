const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

let players = [];

io.on("connection", (socket) => {

    console.log("Hráč připojen");

    players.push(socket.id);

    io.emit("players", players.length);

    socket.on("hit", () => {
        io.emit("playerHit", socket.id);
    });

    socket.on("stand", () => {
        io.emit("playerStand", socket.id);
    });

    socket.on("disconnect", () => {

        players = players.filter(id => id !== socket.id);

        io.emit("players", players.length);

        console.log("Hráč odpojen");
    });
});

server.listen(process.env.PORT || 3000, () => {
    console.log("Server běží");
});