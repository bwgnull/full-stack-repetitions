module.exports = {
  development: {
    client: "pg",
    connection: "postgres://postgres:docker@localhost/movies",
  },

  staging: {
    client: "pg",
    connection: {
      host: "localhost",
      port: 5432,
      database: "movies",
      user: "postgres",
      password: "docker",
    },
  },

  production: {
    client: "pg",
    connection: {
      database: "movies",
      user: "postgres",
      password: "docker",
    },
  },
};