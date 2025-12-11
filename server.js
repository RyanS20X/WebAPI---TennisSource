import express from 'express';
import rootRouter from './routes/root.js';

import TennisTournaments from './routes/TennisTournaments.js';
import TournamentOrganizers from './routes/TennisOrganizers.js';
import Purchases from './routes/Purchases.js';
import sqlite3 from "sqlite3";
import http from 'http';
import { resolve } from 'path';



const port = process.env.PORT || 3000;
const app = express();

export const dbfj = async (col, table, ext) => {
    let qstring = `SELECT ${col} FROM ${table} ${ext}`
    return new Promise((resolve, reject) => {
        db.all(qstring, (err, rows) => {
        if (err) reject(err);
        resolve(rows);
        });
    });
}

const dbf = (col, table, ext) => 
    {
        if (!col || !table)
        {
            console.log("EC0  - first two columns must be defined");
        }
        else
        {
            db.serialize(() => {
                    db.all(`SELECT ${col} FROM ${table} ${ext}`, (err, rows) => {
                    try 
                    {
                        rows.forEach(row => {
                            console.log(`-------------------------------------\n[Title: ${row.Title} | Date: ${row.Date}]\nLocation: ${row.Location}\nDescription: ${row.Description}\n-------------------------------------`); 
                        });
                    }
                    catch (error)
                    {    
                        console.log(`EC1 - SQL Query is invalid (${error})`);
                    } 
                });
            })   
        }
        if (!ext)
        {
            console.log("Warning: No further clauses defined, using default empty string");
            ext = '';
        }     
}

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));
app.use('/', rootRouter);
app.use('/tennistournaments', TennisTournaments); 
app.use('/tournamentorganizers', TournamentOrganizers); 
app.use('/purchases', Purchases); 
app.listen(port, () => {
    console.log('Your honor sir he accessed the web API oh my lawd');
    dbf('*', 'TennisTournament');
    
    
});




const db = new sqlite3.Database(`C:\\Users\\rmson\\source\\repos\\TennisSource\\TennisSource\\TennisSourceContext-679e7c9b-3c3d-4dee-9087-f87a556adc5f.db`);




http.createServer(function(req, res){
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write("hello world I'm literally quivering and shakeing rn this is 100% not something I did during the summer");
    res.end();
}).listen(4000);