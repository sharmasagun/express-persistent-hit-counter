const express = require('express');
const Datastore = require('nedb-promises');
const app = express();
const port = 3000;

const db = Datastore.create({ filename: 'hits.db', autoload: true });

app.use(express.static('public'));

app.get('/hits/:pageID', async(req, res)=> {
    const pageId = req.params.pageID;

    try{
        const page = await db.findOne({pageID: pageId});
        if (page) {
            await db.update({pageID: pageId}, {$inc: {count: 1}});
            const updatedPage = await db.findOne({pageID: pageId});
            res.json({count: updatedPage.count});
        } else {
            await db.insert({pageID: pageId, count: 1});
            res.json({count: 1});
        }
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.listen(port,() =>{
    console.log(`Server is running on http://localhost:${port}`);
});