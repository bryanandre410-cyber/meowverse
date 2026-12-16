import { createHash, randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import express from "express";
import jwt from "jsonwebtoken";
import multer from "multer";
import mysql from "mysql2/promise";

const root = dirname(fileURLToPath(import.meta.url));
const dataDirectory = join(root, "data");
const uploadDirectory = join(root, "uploads");
const adminPath = join(dataDirectory, "admin.json");

mkdirSync(dataDirectory, { recursive: true });
mkdirSync(uploadDirectory, { recursive: true });

const databaseName = process.env.MYSQL_DATABASE || "meow_universe";
const database = mysql.createPool({
  host: process.env.MYSQL_HOST || "localhost",
  port: Number(process.env.MYSQL_PORT) || 3306,
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: databaseName,
  waitForConnections: true,
  connectionLimit: 10,
  timezone: "Z"
});

async function initializeDatabase() {
  if (!/^[A-Za-z0-9_]+$/.test(databaseName)) {
    throw new Error("MYSQL_DATABASE deve conter apenas letras, números e underscores.");
  }

  const bootstrap = await mysql.createConnection({
    host: process.env.MYSQL_HOST || "localhost",
    port: Number(process.env.MYSQL_PORT) || 3306,
    user: process.env.MYSQL_USER || "root",
    password: process.env.MYSQL_PASSWORD || ""
  });
  await bootstrap.query(`CREATE DATABASE IF NOT EXISTS \`${databaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await bootstrap.end();

  await database.query(`
    CREATE TABLE IF NOT EXISTS messages (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      author VARCHAR(30) NOT NULL,
      text VARCHAR(240) NOT NULL,
      created_at DATETIME(3) NOT NULL,
      PRIMARY KEY (id)
    ) ENGINE=InnoDB
  `);
  await database.query(`
    CREATE TABLE IF NOT EXISTS fanarts (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      author VARCHAR(30) NOT NULL,
      caption VARCHAR(160) NOT NULL DEFAULT '',
      filename VARCHAR(255) NOT NULL,
      status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
      created_at DATETIME(3) NOT NULL,
      PRIMARY KEY (id),
      INDEX idx_fanarts_status (status)
    ) ENGINE=InnoDB
  `);
  await database.query(`
    CREATE TABLE IF NOT EXISTS poll_votes (
      voter_hash CHAR(64) NOT NULL,
      choice ENUM('Cosplay 01', 'Cosplay 02', 'Cosplay 03') NOT NULL,
      created_at DATETIME(3) NOT NULL,
      PRIMARY KEY (voter_hash)
    ) ENGINE=InnoDB
  `);
}

function getAdminCredentials() {
  if (existsSync(adminPath)) {
    return JSON.parse(readFileSync(adminPath, "utf8"));
  }

  const password = process.env.ADMIN_PASSWORD || randomBytes(12).toString("base64url");
  const credentials = {
    username: process.env.ADMIN_USERNAME || "admin",
    passwordHash: bcrypt.hashSync(password, 12)
  };
  writeFileSync(adminPath, JSON.stringify(credentials, null, 2), { mode: 0o600 });
  if (!process.env.ADMIN_PASSWORD) {
    console.log(`Primeiro acesso administrativo: usuário "${credentials.username}" e senha "${password}"`);
  }
  return credentials;
}

const adminCredentials = getAdminCredentials();
const jwtSecret = process.env.JWT_SECRET || randomBytes(48).toString("hex");
const app = express();
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (_request, file, callback) => {
      const extension = file.originalname.toLowerCase().endsWith(".png") ? ".png" :
        file.originalname.toLowerCase().endsWith(".webp") ? ".webp" : ".jpg";
      callback(null, `${Date.now()}-${randomBytes(8).toString("hex")}${extension}`);
    }
  }),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_request, file, callback) => {
    callback(null, ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype));
  }
});

app.use(express.json({ limit: "16kb" }));
app.use("/uploads", express.static(uploadDirectory, { maxAge: "1d" }));

function sendError(response, status, message) {
  response.status(status).json({ error: message });
}

function authenticateAdmin(request, response, next) {
  const authorization = request.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";

  try {
    const payload = jwt.verify(token, jwtSecret);
    if (payload.role !== "admin") throw new Error("Invalid role");
    next();
  } catch {
    sendError(response, 401, "Sessão administrativa inválida.");
  }
}

function cleanText(value, limit) {
  return String(value || "").replace(/[<>]/g, "").trim().slice(0, limit);
}

app.post("/api/auth/login", (request, response) => {
  const username = cleanText(request.body.username, 40);
  const password = String(request.body.password || "");
  if (username !== adminCredentials.username || !bcrypt.compareSync(password, adminCredentials.passwordHash)) {
    return sendError(response, 401, "Usuário ou senha inválidos.");
  }

  const token = jwt.sign({ role: "admin", username }, jwtSecret, { expiresIn: "8h" });
  response.json({ token });
});

app.get("/api/messages", async (_request, response, next) => {
  try {
    const [messages] = await database.query(
      "SELECT id, author, text, created_at FROM messages ORDER BY id DESC LIMIT 50"
    );
    response.json(messages);
  } catch (error) {
    next(error);
  }
});

app.post("/api/messages", async (request, response, next) => {
  const author = cleanText(request.body.author, 30);
  const text = cleanText(request.body.text, 240);
  if (!author || !text) return sendError(response, 400, "Informe seu nome e uma mensagem.");

  const createdAt = new Date().toISOString();
  try {
    const [result] = await database.execute(
      "INSERT INTO messages (author, text, created_at) VALUES (?, ?, ?)",
      [author, text, createdAt]
    );
    response.status(201).json({ id: result.insertId, author, text, created_at: createdAt });
  } catch (error) {
    next(error);
  }
});

app.get("/api/fanarts", async (_request, response, next) => {
  try {
    const [fanarts] = await database.query(
      "SELECT id, author, caption, filename, created_at FROM fanarts WHERE status = 'approved' ORDER BY id DESC"
    );
    response.json(fanarts);
  } catch (error) {
    next(error);
  }
});

app.get("/api/community/stats", async (_request, response, next) => {
  try {
    const [[participants]] = await database.query(
      "SELECT COUNT(DISTINCT author) AS total FROM (SELECT author FROM messages UNION SELECT author FROM fanarts) AS community_users"
    );
    const [[messageCount]] = await database.query("SELECT COUNT(*) AS total FROM messages");
    const [[fanartCount]] = await database.query("SELECT COUNT(*) AS total FROM fanarts WHERE status = 'approved'");
    const [ranking] = await database.query(
      "SELECT author, COUNT(*) AS total FROM messages GROUP BY author ORDER BY total DESC, author ASC LIMIT 5"
    );
    response.json({
      participants: Number(participants.total),
      messages: Number(messageCount.total),
      fanarts: Number(fanartCount.total),
      ranking
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/poll", async (_request, response, next) => {
  try {
    const [rows] = await database.query("SELECT choice, COUNT(*) AS total FROM poll_votes GROUP BY choice");
    const votes = { "Cosplay 01": 0, "Cosplay 02": 0, "Cosplay 03": 0 };
    rows.forEach(row => { votes[row.choice] = Number(row.total); });
    response.json(votes);
  } catch (error) {
    next(error);
  }
});

app.post("/api/poll", async (request, response, next) => {
  const choice = request.body.choice;
  const voterId = String(request.body.voterId || "");
  if (!["Cosplay 01", "Cosplay 02", "Cosplay 03"].includes(choice)) {
    return sendError(response, 400, "Escolha um cosplay válido.");
  }
  if (!/^[a-f0-9-]{36}$/i.test(voterId)) return sendError(response, 400, "Identificador de voto inválido.");

  const voterHash = createHash("sha256").update(`${jwtSecret}:${voterId}`).digest("hex");
  try {
    await database.execute(
      "INSERT INTO poll_votes (voter_hash, choice, created_at) VALUES (?, ?, ?)",
      [voterHash, choice, new Date()]
    );
    response.status(201).json({ success: true });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return sendError(response, 409, "Você já participou desta enquete.");
    next(error);
  }
});

app.post("/api/fanarts", upload.single("image"), async (request, response, next) => {
  const author = cleanText(request.body.author, 30);
  const caption = cleanText(request.body.caption, 160);
  if (!author || !request.file) return sendError(response, 400, "Informe seu nome e selecione uma imagem.");

  const createdAt = new Date().toISOString();
  try {
    const [result] = await database.execute(
      "INSERT INTO fanarts (author, caption, filename, status, created_at) VALUES (?, ?, ?, 'pending', ?)",
      [author, caption, request.file.filename, createdAt]
    );
    response.status(201).json({ id: result.insertId, status: "pending" });
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/fanarts", authenticateAdmin, async (_request, response, next) => {
  try {
    const [fanarts] = await database.query(
      "SELECT id, author, caption, filename, status, created_at FROM fanarts ORDER BY id DESC LIMIT 200"
    );
    response.json(fanarts);
  } catch (error) {
    next(error);
  }
});

app.patch("/api/admin/fanarts/:id", authenticateAdmin, async (request, response, next) => {
  const status = request.body.status;
  if (!["approved", "rejected"].includes(status)) return sendError(response, 400, "Status inválido.");
  try {
    const [result] = await database.execute("UPDATE fanarts SET status = ? WHERE id = ?", [status, request.params.id]);
    if (!result.affectedRows) return sendError(response, 404, "Fan art não encontrada.");
    response.json({ status });
  } catch (error) {
    next(error);
  }
});

app.delete("/api/admin/fanarts/:id", authenticateAdmin, async (request, response, next) => {
  try {
    const [rows] = await database.execute("SELECT filename FROM fanarts WHERE id = ?", [request.params.id]);
    if (!rows.length) return sendError(response, 404, "Fan art não encontrada.");
    await database.execute("DELETE FROM fanarts WHERE id = ?", [request.params.id]);
    const filePath = join(uploadDirectory, rows[0].filename);
    if (existsSync(filePath)) unlinkSync(filePath);
    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/messages", authenticateAdmin, async (_request, response, next) => {
  try {
    const [messages] = await database.query(
      "SELECT id, author, text, created_at FROM messages ORDER BY id DESC LIMIT 200"
    );
    response.json(messages);
  } catch (error) {
    next(error);
  }
});

app.delete("/api/admin/messages/:id", authenticateAdmin, async (request, response, next) => {
  try {
    const [result] = await database.execute("DELETE FROM messages WHERE id = ?", [request.params.id]);
    if (!result.affectedRows) return sendError(response, 404, "Mensagem não encontrada.");
    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.use(express.static(join(root, "dist")));
app.get("/{*path}", (_request, response) => response.sendFile(join(root, "dist", "index.html")));

app.use((error, _request, response, _next) => {
  if (error instanceof multer.MulterError) {
    return sendError(response, 400, error.code === "LIMIT_FILE_SIZE" ? "A imagem deve ter no máximo 8 MB." : "Arquivo inválido.");
  }
  if (error?.message?.includes("Unexpected field")) return sendError(response, 400, "Campo de arquivo inválido.");
  console.error(error);
  sendError(response, 500, "Não foi possível concluir a operação.");
});

const port = Number(process.env.PORT) || 4173;
initializeDatabase()
  .then(() => {
    app.listen(port, () => console.log(`MEOW.UNIVERSE disponível em http://localhost:${port}`));
  })
  .catch(error => {
    console.error("Não foi possível conectar ao MySQL:", error.message);
    process.exit(1);
  });
