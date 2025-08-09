import express from "express"
import axios from "axios"
import bodyParser from "body-parser";

const PORT = 3000;

const URL = "https://api.themoviedb.org/3/search/movie"
const apiKey = "4cd097331fc65f54ed5766b1141206f8"

const app = express();

app.use(bodyParser.urlencoded({extended: true}));

app.use(express.static("public"));

app.listen(PORT, () => {
    console.log(`Listening on PORT ${PORT}`)
})

app.get("/", (req, res) => {
    res.render("index.ejs");
})

app.post("/search", async (req, res) => {
    console.log(req.body.title);
    try{
        const response = await axios.get(URL, {
            params: {
                api_key: apiKey,
                query: req.body.title
            }
        }
    )
    const movies = response.data.results || [];
    res.render('index.ejs', { movies, query: req.body.title, error: null });

}
    catch(error){
        console.log(error.message);
    }
})