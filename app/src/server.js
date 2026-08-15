import express from 'express';

// สร้าง instance ของ Express app
const app = express();

// ทุก request ผ่าน middleware นี้: แปลง body ที่เป็น JSON ให้เป็น object
app.use(express.json());

// เก็บ notes ไว้ใน memory (ขั้น 2 จะเปลี่ยนเป็น PostgreSQL)
const notes = new Map();
let nextId = 1;

// --------------------------------------------------
// Health & Readiness endpoints
// --------------------------------------------------

// /health = "process มีชีวิตไหม" (liveness)
// ตอบ 200 เสมอถ้าแอปรันอยู่ ใช้สำหรับ restart policy / load balancer
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// /ready = "พร้อมรับ request ไหม" (readiness)
// ตอนนี้ยังไม่มี dependency ที่ต้องเช็ค (DB) ขั้น 2 จะเพิ่มการเช็ค DB connection
app.get('/ready', (_req, res) => {
  res.status(200).json({ status: 'ready' });
});

// --------------------------------------------------
// Notes REST API
// --------------------------------------------------

// สร้าง note ใหม่: POST /notes พร้อม body { "content": "..." }
app.post('/notes', (req, res) => {
  const { content } = req.body;

  if (!content || typeof content !== 'string' || content.trim() === '') {
    return res.status(400).json({ error: 'content is required and must be a non-empty string' });
  }

  const id = nextId++;
  const note = {
    id,
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };
  notes.set(id, note);

  res.status(201).json(note);
});

// อ่าน notes ทั้งหมด: GET /notes
app.get('/notes', (_req, res) => {
  res.json({ notes: Array.from(notes.values()) });
});

// อ่าน note เดียวตาม id: GET /notes/:id
app.get('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const note = notes.get(id);

  if (!note) {
    return res.status(404).json({ error: 'note not found' });
  }

  res.json(note);
});

// --------------------------------------------------
// เริ่ม server (เฉพาะตอนรันตรง ๆ; ไฟล์ test จะ import app โดยไม่ start)
// --------------------------------------------------
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Notes API listening on port ${PORT}`);
  });
}

export { app };
