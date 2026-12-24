const http = require('http');
const os = require('os');
const { Pool } = require('pg');

const hostname = os.hostname();
const port = process.env.PORT || 3000;

// PostgreSQL connection configuration
const pool = new Pool({
    host: process.env.DB_HOST || 'postgresql.node-app.svc.cluster.local',
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USER || 'appuser',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'appdb'
});

// Handle database connection errors
pool.on('error', (err) => {
    console.error('PostgreSQL connection error:', err.message);
});

// HTTP request handler
async function handleRequest(request, response) {

    if (request.url === '/db-check') {

        try {
            const result = await pool.query(
                'SELECT NOW() AS current_time'
            );

            response.writeHead(200, {
                'Content-Type': 'application/json'
            });

            response.end(JSON.stringify({
                status: 'Database connected successfully',
                hostname: hostname,
                database_time: result.rows[0].current_time
            }));

        } catch (err) {

            response.writeHead(500, {
                'Content-Type': 'application/json'
            });

            response.end(JSON.stringify({
                status: 'Database connection failed',
                error: err.message
            }));
        }

    } else {

        response.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        response.end(
            '[' + hostname + '] Serving requests from myapp. Request URL:' + request.url
        );
    }
}

const server = http.createServer(handleRequest);

server.listen(port, function () {
    console.log('Server listening on port', port);
});
