const http = require('http')
const fs = require('fs')
const url = require('url')

const hostname = '127.0.0.1'
const port = 3000

const err401 = '<center><h1 style="border: 2px solid red;">Errore 401: non autorizzato.</h1></center>'
const err404 = '<center><h1 style="border: 2px solid red;">Errore 404: risorsa non trovata.</h1></center>'
const err500 = '<center><h1 style="border: 2px solid red;">Errore 500: errore interno del server.</h1></center>'

const resourcesURLs = {
    '/': './public/html/index.html'
}

const mimeTypes = {
    '.html': 'text/html'
}

const users = {
    'admin': 'Admin29@',
    'Nicola': 'NS.25!Node'
}

function requestHandler(req, res) {
    /* const reqUrl = new URL(req.url, `http://${hostname}:${port}`)
    console.log(`>>> Richiesta in entrata: ${reqUrl.pathname}`)
    if (resourcesURLs.hasOwnProperty(reqUrl.pathname)) {
        fs.readFile(resourcesURLs[reqUrl.pathname], function(err, data) {
            if (err) {
                // Errore interno del server (500)
                res.writeHead(500, {'Content-Type': mimeTypes['.html']})
                res.write(err500, "utf-8")
            } else {
                res.writeHead(200, {'Content-Type': mimeTypes['.html']})
                res.write(data, "utf-8")
            }
        })
    } else if (reqUrl.pathname === '/login') {
        const nome = req.url.nome
    } else {
        // Risorsa non trovata (404)
        res.writeHead(404, {'Content-Type': mimeTypes['.html']})
        res.write(err404, "utf-8")
    } */
}

const server = http.createServer(requestHandler)
server.listen(port, hostname, function() {
    console.log(`Server in ascolto... http://${hostname}:${port}/`)
})