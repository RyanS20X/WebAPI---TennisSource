import express from 'express';


const router = express.Router();

// C:\Users\rmson\source\repos\TennisSource\TennisSource\TennisSourceContext-679e7c9b-3c3d-4dee-9087-f87a556adc5f.db
// Database file-path ^

router.get('/', (req, res) => {
    res.send('Root Route');
});




export default router;