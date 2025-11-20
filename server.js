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
    '.html': 'text/html',
    '.txt': 'text/plain'
}

const users = {
    'admin': 'Admin29@',
    'Nicola': 'NS.25!Node'
}

/**
 * Genera la pagina dinamica di benvenuto,
 * includendo il nome fornito nel form.
 * @param {string} nome : nome
 * @returns pagina dinamica con nome
 */
function generaPaginaBenvenuto(nome) {
    return `
    <!DOCTYPE html>
    <html lang="it">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Benvenuto</title>
    </head>
    <body>
        <center>
            <header>
                <h1>Benvenuto</h1>
            </header>
            <h2>Benvenuto, ${nome} !</h2>
            <a href="/">Torna alla home</a>
        </center>
    </body>
    </html>
    `
}

const paginaNonAutorizzato = `
    <!DOCTYPE html>
    <html lang="it">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Benvenuto</title>
    </head>
    <body>
        <center>
            <header>
                <h1 style="border: 2px solid red;">Errore 401: non autorizzato</h1>
            </header>
            <a href="/">Torna alla home</a>
        </center>
    </body>
    </html>
    `

function requestHandler(req, res) {
    let urlObj = new URL(req.url, `http://${req.headers.host}`)
    console.log(`~~~> Richiesta in entrata: ${urlObj.pathname}`)
    switch (urlObj.pathname) {
        case '/':
            fs.readFile(resourcesURLs[urlObj.pathname], 'utf-8', function (err, data) {
                if (err) {
                    res.writeHead(404, { 'Content-Type': mimeTypes['.txt'] })
                } else {
                    res.writeHead(200, { 'Content-Type': mimeTypes['.html'] })
                    res.write(data)
                }
                res.end()
            })
            break
        case '/login': // Con metodo GET
            const nome = urlObj.searchParams.get('nome')
            const password = urlObj.searchParams.get('password')
            if (nome != null && users.hasOwnProperty(nome) && password != null && users[nome] === password) {
                res.writeHead(200, { 'Content-Type': mimeTypes['.html'] })
                res.end(generaPaginaBenvenuto(nome), 'utf-8')
            } else {
                res.writeHead(401, { 'Content-Type': mimeTypes['.html'] })
                res.end(paginaNonAutorizzato, 'utf-8')
            }
            break
        default:
            break
    }
}

const server = http.createServer(requestHandler)
server.listen(port, hostname, function () {
    console.log(`Server in ascolto... http://${hostname}:${port}/`)
})