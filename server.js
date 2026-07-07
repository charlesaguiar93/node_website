const http = require('http');
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('express'));

// URL padrão do site
app.use('/', (req, res) => {
    // RESOLVIDO: Passando o arquivo por dentro das duas pastas corretas
    res.sendFile(path.join(__dirname, 'node-example-website', 'express', 'index.html'));
});


const server = http.createServer(app);
const port = 3002; // Mantendo a 3002 que está livre no  PC
server.listen(port);

console.debug('Server inicializado na porta ' + port);
