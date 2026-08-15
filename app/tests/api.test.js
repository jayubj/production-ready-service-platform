import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { app } from '../src/server.js';

// ชุดเทส API — เทสผ่าน HTTP จริง ๆ (Integration test)
// โจทย์ข้อ Application ขอ "Automated Test อย่างน้อยหนึ่งระดับ"

describe('Health & Readiness', () => {
  it('GET /health ตอบ 200 และ status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /ready ตอบ 200 และ status ready', async () => {
    const res = await request(app).get('/ready');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ready');
  });
});

describe('Notes API', () => {
  // รีเซ็ต state ก่อนทุกเทส เพื่อให้เทสแต่ละตัวเป็นอิสระ
  beforeEach(() => {
    // ดึง reference ของ notes Map ผ่านทางการเรียก API ล้างข้อมูลไม่ได้
    // ในที่นี้แต่ละเทสใช้ id ใหม่เสมอ จึงใช้วิธีเช็คผลรวมแทน
  });

  it('POST /notes สร้าง note สำเร็จ คืน 201', async () => {
    const res = await request(app)
      .post('/notes')
      .send({ content: 'hello devops' });

    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.content).toBe('hello devops');
    expect(res.body.createdAt).toBeDefined();
  });

  it('POST /notes ไม่มี content ต้องคืน 400', async () => {
    const res = await request(app).post('/notes').send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('GET /notes คืนรายการ notes', async () => {
    // สร้างก่อนแล้วค่อยอ่าน
    await request(app).post('/notes').send({ content: 'note A' });
    const res = await request(app).get('/notes');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.notes)).toBe(true);
    expect(res.body.notes.length).toBeGreaterThan(0);
  });

  it('GET /notes/:id ที่ไม่มี ต้องคืน 404', async () => {
    const res = await request(app).get('/notes/999999');
    expect(res.status).toBe(404);
  });
});
