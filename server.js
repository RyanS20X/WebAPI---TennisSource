import express from 'express';


const port = process.env.PORT || 3000;
const app = express();


app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send('Ohhh ma lawd this is da home page');
});

app.listen(port, () => {
    console.log('Your honor sir he accessed the web API');
});


var http = require('http');




http.createServer(function(req, res){
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write("hello world I'm literally quivering and shakeing rn this is 100% not something I did during the summer");
    res.end();
}).listen(3000);