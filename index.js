import express from 'express';
import ejs from 'ejs';
import pg from 'pg';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
const port = 3000;
const app = express();

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");


dotenv.config();

const db = new pg.Client({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB,
    password: process.env.DB_PASS,
    port: process.env.DB_PORT
})

db.connect();
// const listItems = [
//     { id: 1, task: 'Wash hair.' },
//     {id:2, task: 'Complete Project'}
// ]

async function getListItems() {
    const result = await db.query("select * from items order by id");
    return result.rows
}

let lastind = 1;
app.get('/', async (req, res) => {
    const listItems = await getListItems();
    console.log(listItems);
    res.render('index.ejs', {
        tasks: listItems
    });
})

app.post('/add', (req, res) => {
    console.log(req.body);
    const title = req.body.newItem.trim();
    try {
        db.query('insert into items(title) values($1)', [title]);
        res.redirect('/');
    } catch (err) {
        console.log(err);
    }
    
    
})

app.post('/delete', (req, res) => {
    console.log(req.body);
    const id = req.body.deleteItem;
    db.query('delete from items where id = $1', [id]);
    res.redirect('/')
})

app.post('/edit', (req, res) => {
    console.log(req.body);
    const id = req.body.updateItemId;
    const newTask = req.body.updateItem;
    db.query('update items set title = $1 where id = $2', [newTask, id]);
    res.redirect('/')
})

app.listen(port, () => {
    console.log('server started at port: ', port);
})