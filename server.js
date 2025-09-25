import express from "express";
import cors from "cors";

import { home } from './mock_Data/home_Data.js';

const PORT = process.env.PORT || 0;;

const app = express();

app.use(cors());

app.get('/api/home', (req, res) => res.json(home));

const server = app.listen(PORT, () => {
    const actualPort = server.address().port;
    console.log(`App running on Port ${actualPort}`);
});
