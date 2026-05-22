
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const routes = require("./routes");

const app = express();

app.use(express.json());

// Allow frontend dev servers to access the API during development
app.use(
	cors({
		origin: [
			"http://localhost:3001",
			"http://localhost:3002",
			// allow loopback and network addresses used by webpack dev server
			"http://127.0.0.1:3001",
			"http://127.0.0.1:3002",
		],
		methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
		allowedHeaders: ["Content-Type", "Authorization"],
	})
);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/health-goals", routes);

module.exports = app;
