const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));


let movies = [
    {id:1 , name:"Avengers" , seats:50},
    {id:2 , name: "Interstellar", seats:40},
    {id:3 , name:"DD" , seats:20}
]

app.get('/api/movies' ,(req,res)=>{
    res.json(movies)
});

app.post('/api/book',(req, res)=>{
    const {id , seats} = req.body;
     const requestedSeats = parseInt(seats, 10);

    let movie = movies.find((m)=>{
         return (m.id == id) ; 
    })

    if(!movie){
        return res.status(404).json({message : "Movie not found!!"});
    }
    
    if(movie.seats < requestedSeats){
    return res.status(400).json({message : "Not enough seats available"});
   }

    movie.seats = movie.seats - requestedSeats;

      res.json({
        message: "Booking successful",
        remainingSeats: movie.seats
    });

})

try {
    app.listen(3000, () => {
        console.log("Server running");
    });
} catch (err) {
    console.error("Failed to start server:", err);
}


//public
//index.html
<!DOCTYPE html>
<html>
<head>
    <title>Movie Booking</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h1>🎬 Movie Ticket Booking</h1>

<div id="movies"></div>

<script src="script.js"></script>

</body>
</html>

//script.js
const moviesDiv = document.getElementById("movies");

// Load movies
async function loadMovies() {
    const res = await fetch("/api/movies");
    const movies = await res.json();

    moviesDiv.innerHTML = "";

    movies.forEach(movie => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${movie.name}</h3>
            <p>Seats Available: ${movie.seats}</p>
            <input type="number" id="seats-${movie.id}" placeholder="Seats">
            <button onclick="bookTicket(${movie.id})">Book</button>
            <hr>
        `;

        moviesDiv.appendChild(div);
    });
}

// Book ticket
async function bookTicket(id) {
    const seats = document.getElementById(`seats-${id}`).value;

    const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: id,
            seats: parseInt(seats, 10)
        })
    });

    const data = await res.json();
    alert(data.message);

    loadMovies();
}

// Initial load
loadMovies();


//style.css
body {
    font-family: Arial;
    text-align: center;
}

div {
    margin: 20px;
}


//npm i express