var http = require('http');
var os = require('os');
var mysql = require('mysql2');

var hostname = os.hostname();
var port = 3000;

// MySQL connection configuration
var connection = mysql.createConnection({
    host: 'mysql-release.mysql-prca.svc.cluster.local',
    port: 3306,
    user: 'root',
    password: 'Root123@',
    database: 'myapp'
});

// Connect to MySQL
connection.connect(function(err) {
    if (err) {
        console.error('MySQL connection failed:', err.message);
    } else {
        console.log('Connected to MySQL successfully!');
    }
});

// HTTP request handler
function handleRequest(request, response) {

    if (request.url === '/db-check') {

        connection.query('SELECT NOW() AS current_time', function(err, results) {

            if (err) {
                response.writeHead(500, {'Content-Type': 'application/json'});
                response.end(JSON.stringify({
                    status: 'Database connection failed',
                    error: err.message
                }));
                return;
            }

            response.writeHead(200, {'Content-Type': 'application/json'});
            response.end(JSON.stringify({
                status: 'Database connected successfully',
                hostname: hostname,
                database_time: results[0].current_time
            }));
        });

    } else {

        response.writeHead(200, {'Content-Type': 'text/plain'});
        response.end('[' + hostname + '] Serving requests from myapp. Request URL:' + request.url);

    }
}

var server = http.createServer(handleRequest);

server.listen(port, function () {
    console.log('Server listening on port', port);
});
