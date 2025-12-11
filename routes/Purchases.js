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
    let response = await dbfj('*', 'Purchase', '');
    res.send(response);
});

// ^ Fetch all


router.get('/id/:id', async (req, res) => {
    let purchaseid = req.params.id;
    let response = await dbfj('*', 'Purchase', `WHERE PurchaseId=${parseInt(purchaseid)}`);
    console.log(response);
    res.send(response);
});

// ^ ID-based Search



export default router;