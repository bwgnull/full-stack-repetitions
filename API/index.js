const express = require("express");
const cors = require("cors");


const app = express();
const port = 8000;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const knex = require("knex")(
    require("./knexfile.js")[process.env.NODE_ENV || "development"]
);

app.get("/", (req, res) => {
    res.status(200).send(`welcome to my favorite movies!, please navigate to /movies to see them!`)
});

app.get("/movies", (req, res) => {
    knex
        .select()
        .from("favorites")
        .then((data) => res.status(200).json(data))
        .catch((err) => res.status(400).json(err));
});

app.post("/movies", (req, res) => { //update
    let newMovie = req.body;

    if (!Object.hasOwn(newMovie, "title")) {
        res.status(400).send("Must provide class_title property");
    }
    if (!Object.hasOwn(newMovie, "main_character")) {
        res.status(400).send("Must provide main_character property");
    }
    if (!Object.hasOwn(newMovie, "year_released")) {
        res.status(400).send("Must provide year_released property");
    }

    knex('favorites')
        .insert(newMovie)
        .then((data) => res.status(200).send(data));
});

app.put("/movies/:id", async (req, res) => { //update
    try {
        const updated = await db("favorites")
            .where({ id: req.params.id })
            .update(req.body)
        res.json(updated[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/movies/:id", async (req, res) => {
    try {
        const deleted = await knex("favorites").where({ id: req.params.id }).del(); //tries to see if it can delete
        if (deleted) {
            res.json({ message: 'deleted' })
        } else {
            res.json({message: 'could not delete'})
        }
    } catch (err) {
        res.status(500).json({ error: err.message }); //internal server error
    }
});

app.listen(port, () => {
    console.log(`Listening at http://localhost:${port}...`);
}); 