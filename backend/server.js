const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes');

const app = express();
const PORT = 3000;

// app.use("/api", cors(), express.json(), apiRotutes);
app.use(cors());           // Luôn đứng đầu
app.use(express.json());   // Parse JSON trước router
app.use("/api", apiRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});