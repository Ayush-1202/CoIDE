import express from 'express';
import cors from 'cors';
import { Server } from 'socket.io';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import http from 'http';
import axios from 'axios';
import path from 'path';

// Load env
dotenv.config({ path: path.resolve('./.env') });

const app = express();
const server = http.createServer(app);

app.use(express.json());

// CORS
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || null;
if (CLIENT_ORIGIN) {
  app.use(
    cors({
      origin: CLIENT_ORIGIN,
      credentials: true
    })
  );
} else {
  app.use(cors());
}

// Socket.IO
const io = new Server(server, {
  cors: CLIENT_ORIGIN
    ? { origin: CLIENT_ORIGIN, methods: ['GET', 'POST'], credentials: true }
    : true
});

// In-memory state
const emailtoSocketMapping = new Map();
const SocketToUserMapping = new Map();
const roomContent = {};
const participants = {};

// Language mapping for code execution
const list = [
  { name: 'java', code: 'java', version: '5' },
  { name: 'python', code: 'python3', version: '3' },
  { name: 'cpp', code: 'cpp', version: '5' },
  { name: 'php', code: 'php', version: '5' },
  { name: 'rust', code: 'rust', version: '5' },
  { name: 'javascript', code: 'typescript', version: '0' },
  { name: 'typescript', code: 'typescript', version: '0' }
];

// Socket handlers
io.on('connection', (socket) => {
  let connectedUser = { username: null, roomId: null };

  socket.on('join-room', (data) => {
    const { username, roomId } = data;
    connectedUser = { username, roomId };

    participants[roomId] = participants[roomId] || [];
    participants[roomId].push(username);

    emailtoSocketMapping.set(username, socket.id);
    SocketToUserMapping.set(socket.id, roomId);

    socket.join(roomId);

    const initialContent = roomContent[roomId] || '';
    if (initialContent || participants[roomId]) {
      socket.emit('initial-content', {
        content: initialContent,
        participants: participants[roomId]
      });
    }

    socket.broadcast.to(roomId).emit('user-joined', {
      username,
      participants: participants[roomId]
    });
  });

  socket.on('user-writing', (data) => {
    const { content, roomId } = data;
    roomContent[roomId] = content;
    socket.broadcast.to(roomId).emit('data-written', { content });
  });

  // Code execution (JDoodle)
  socket.on('run-code', async (data) => {
    const { language, code, roomId, requestId } = data;

    const z = list.find((ele) => language === ele.name);
    if (!z) {
      socket.emit('run-result', { requestId, error: 'Unsupported language' });
      return;
    }

    try {
      const postData = {
        clientId: process.env.CLIENTID,
        clientSecret: process.env.CLIENTSECRET,
        script: code || '',
        stdin: '',
        language: z.code,
        versionIndex: z.version,
        compileOnly: false
      };

      const response = await axios.post('https://api.jdoodle.com/v1/execute', postData, {
        headers: { 'Content-Type': 'application/json' }
      });

      const payload = {
        requestId,
        output: response.data.output ?? null,
        error: response.data.error ?? null,
        raw: response.data
      };

      // send result to origin and room (exclude origin from room broadcast)
      socket.emit('run-result', payload);
      if (roomId) socket.to(roomId).emit('run-result', payload);
    } catch (error) {
      const errPayload = {
        requestId,
        error: error?.response?.data?.error || error?.message || 'Execution failed'
      };
      socket.emit('run-result', errPayload);
    }
  });

  socket.on('disconnect', () => {
    const roomId = SocketToUserMapping.get(socket.id);
    if (roomId) {
      SocketToUserMapping.delete(socket.id);
      participants[roomId] = (participants[roomId] || []).filter(
        (e) => e !== connectedUser.username
      );

      emailtoSocketMapping.delete(connectedUser.username);
      io.to(roomId).emit('user-count-update', {
        participants: participants[roomId]
      });
    }
  });
});

// Generative AI endpoint
const genAI = new GoogleGenerativeAI(process.env.GOOGLE);

app.post('/', async (req, res) => {
  const { prompt } = req.body;
  try {
    const model = await genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    res.json({ output: text });
  } catch (error) {
    res.status(500).json({ error: error?.message || 'AI error' });
  }
});

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
