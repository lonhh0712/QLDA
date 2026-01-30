const express = require("express");
const app = express();

app.use(express.json({extended: false}));
app.use(express.static(__dirname));
app.set('view engine', 'ejs');
app.set('views', './views');

//Get post delete put patch

app.get('/', (request, response) => {
    return response.render('index');
});

app.listen(3000, () => {
    console.log("server is running on port 3000");
});