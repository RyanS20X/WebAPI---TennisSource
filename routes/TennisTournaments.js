import express from 'express';
import sqlite3 from "sqlite3";
const router = express.Router();
const db = new sqlite3.Database(`C:\\Users\\rmson\\source\\repos\\TennisSource\\TennisSource\\TennisSourceContext-679e7c9b-3c3d-4dee-9087-f87a556adc5f.db`);

export const dbfj = async (col, table, ext) => {
    let qstring = `SELECT ${col} FROM ${table} ${ext}`
    return new Promise((resolve, reject) => {
        db.all(qstring, (err, rows) => {
        if (err) reject(err);
        resolve(rows);
        });
    });
}


// Main API

router.get('/', async (req, res) => {
    let response = await dbfj('*', 'TennisTournament', '');
    res.send(response);
});

// ^ Fetch all

router.get('/upcoming', async (req, res) => {
    let response = await dbfj('*', 'TennisTournament', 'LIMIT 5');
    res.send(response);
});

// ^ Fetch 5 (Upcoming)

router.get('/id/:id', async (req, res) => {
    let tournamentid = req.params.id;
    let response = await dbfj('*', 'TennisTournament', `WHERE TennisTournamentId=${parseInt(tournamentid)}`);
    console.log(response);
    res.send(response);
});

// ^ ID-based Search

router.get('/title/:name', async (req, res) => {
    let tournamentname = req.params.name + '%'
    console.log(tournamentname);
    let response = await dbfj('*', 'TennisTournament', `WHERE Title LIKE '${tournamentname}'`);
    console.log(response);
    res.send(response);
});

router.get('/image/name/:name', async (req, res) => {
    let tournamentname = req.params.name + '%'
    console.log(tournamentname);
    let response = await dbfj('Image', 'TennisTournament', `WHERE Title LIKE '${tournamentname}'`);
    let concat = `C:/Users/rmson/source/repos/TennisSource/TennisSource/wwwroot/lib/trn-cdn/${response[0].Image}`
    res.sendFile(concat);
});

router.get('/image/id/:id', async (req, res) => {
    let tournamentid = req.params.id;
    let response = await dbfj('Image', 'TennisTournament', `WHERE TennisTournamentId=${parseInt(tournamentid)}`);
    console.log(response[0].Image);
    let concat = `C:/Users/rmson/source/repos/TennisSource/TennisSource/wwwroot/lib/trn-cdn/${response[0].Image}`
    res.sendFile(concat);
});


// ^ Name-based Search

export default router;