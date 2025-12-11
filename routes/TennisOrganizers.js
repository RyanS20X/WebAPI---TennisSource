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
    let response = await dbfj('*', 'TournamentOrganizer', '');
    res.send(response);
});

// ^ Fetch all

router.get('/upcoming', async (req, res) => {
    let response = await dbfj('*', 'TournamentOrganizer', 'LIMIT 5');
    res.send(response);
});

// ^ Fetch 5 (Upcoming)

router.get('/id/:id', async (req, res) => {
    let organizerid = req.params.id;
    let response = await dbfj('*', 'TournamentOrganizer', `WHERE TournamentOrganizerId=${parseInt(organizerid)}`);
    console.log(response);
    res.send(response);
});

// ^ ID-based Search

router.get('/name/:name', async (req, res) => {
    let organizername = req.params.name + '%'
    console.log(organizername);
    let response = await dbfj('*', 'TournamentOrganizer', `WHERE Name LIKE '${organizername}'`);
    console.log(response);
    res.send(response);
});

// ^ Name-based Search

/* 
    Search for Image by
    1. get the filename from the ID
    2. append filename to a directory to redirect the client to
    3. profit??

*/

router.get('/image/name/:name', async (req, res) => {
    let organizername = req.params.name + '%'
    console.log(organizername);
    let response = await dbfj('Image', 'TournamentOrganizer', `WHERE Name LIKE '${organizername}'`);
    let concat = `C:/Users/rmson/source/repos/TennisSource/TennisSource/wwwroot/lib/org-cdn/${response[0].Image}`
    res.sendFile(concat);
});

router.get('/image/id/:id', async (req, res) => {
    let organizerid = req.params.id;
    let response = await dbfj('Image', 'TournamentOrganizer', `WHERE TournamentOrganizerId=${parseInt(organizerid)}`);
    let concat = `C:/Users/rmson/source/repos/TennisSource/TennisSource/wwwroot/lib/org-cdn/${response[0].Image}`
    res.sendFile(concat);
});




export default router;