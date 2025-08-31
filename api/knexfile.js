require("dotenv").config();

module.exports = {
    development: {
        client: "pg",
        connection: {
            host: process.env.DATABASE_HOST || "test-db", // service name in Docker
            port: process.env.DATABASE_PORT || 5432,
            database: process.env.POSTGRES_DB || "movies",
            user: process.env.POSTGRES_USER || "postgres",
            password: process.env.POSTGRES_PASSWORD || "docker",
        },
    },
};