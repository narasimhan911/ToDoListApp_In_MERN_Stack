const Express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const router = require('./router');
const Database = require('./database'); // your database connection file

const app = Express();
const PORT = 3005;

// ✅ Middleware
app.use(bodyParser.json());
app.use(cors());
app.use(Express.json());

// ✅ Use Routes
app.use('/', router);

// ✅ Start the Server
app.listen(PORT, () => {
    console.log(`✅ MongoDB server is running on port ${PORT}`);
});
