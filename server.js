import express from "express";
import cors from "cors";

import { home } from './mock_Data/home_Data.js';
import { contact } from './mock_Data/contact_Data.js';
import { projects } from './mock_Data/projects_Data.js';
import { services } from './mock_Data/services_Data.js';
import { aboutMe } from './mock_Data/abount_me_Data.js';

const PORT = process.env.PORT || 0;;

const app = express();

app.use(cors());

app.get('/api/home', (req, res) => res.json(home));
app.get('/api/contact', (req, res) => res.json(contact));
app.get('/api/projects', (req, res) => res.json(projects));
app.get('/api/services', (req, res) => res.json(services));
app.get('/api/aboutMe', (req, res) => res.json(aboutMe));

const server = app.listen(PORT, () => {
    const actualPort = server.address().port;
    console.log(`App running on Port ${actualPort}`);
});
