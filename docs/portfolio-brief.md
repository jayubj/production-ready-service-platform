# JUNIOR DEVOPS PORTFOLIO ASSIGNMENT

# Production-Ready Web Service Platform

สร้างระบบสำหรับ Build, Deploy, Monitor และ Recover Web Service ขนาดเล็ก ให้สามารถสาธิตแนวคิด DevOps ได้ครบตั้งแต่ Source Code จนถึงการดูแลระบบหลัง Deploy

Developer Push Code → CI Test → Build Container → Push Image → Deploy → Health Check → Monitor → Alert

| ระดับ | รูปแบบ |
| :--- | :--- |
| **Junior DevOps / Cloud Engineer** | **Individual Portfolio Project** |

| ระยะเวลาแนะนำ | ผลลัพธ์หลัก |
| :--- | :--- |
| **2-4 สัปดาห์** | **Public Git Repository + Running Demo** |

โจทย์นี้ประเมินความสามารถในการเชื่อมโยง Application, Linux, Networking, Container, CI/CD, Infrastructure as Code, Security, Observability และ Operations เข้าด้วยกัน

---

## 1. Scenario

ทีมพัฒนามี Web Application ขนาดเล็ก เช่น Todo API, Notes API หรือ URL Shortener และต้องการนำระบบขึ้นใช้งานบน Cloud โดยลดขั้นตอน Manual ให้มากที่สุด พร้อมความสามารถในการตรวจสอบสถานะ แจ้งเตือน และย้อนกลับเมื่อ Deployment มีปัญหา

> **เป้าหมาย:** ผู้พัฒนาต้องสามารถ Push Code เข้า Repository แล้วระบบทำการตรวจสอบ Build และ Deploy ได้โดยอัตโนมัติ และทีมต้องตรวจพบได้เมื่อ Service ไม่พร้อมใช้งาน

---

## 2. Required Architecture

```text
Internet
   |
 HTTPS
   |
Nginx / Load Balancer
   |
Application Container
   |
PostgreSQL / Managed Database
```

สามารถเลือก Deploy บน Linux VM, Amazon ECS หรือ Platform อื่นที่เทียบเท่าได้ แต่ต้องอธิบายเหตุผลของทางเลือกที่ใช้

---

## 3. Functional Requirements

1. Application ต้องมี REST API สำหรับสร้างและอ่านข้อมูลอย่างน้อยหนึ่งประเภท
2. Application ต้องมี Endpoint สำหรับตรวจสอบสถานะ เช่น `/health` และ `/ready`
3. Application และ Database ต้องสามารถรันผ่าน Container ได้
4. ข้อมูลของ Database ต้องไม่หายเมื่อ Application Container ถูก Restart
5. ระบบต้องให้บริการผ่าน HTTPS
6. การ Merge หรือ Push เข้า `main` ต้อง Trigger CI/CD Pipeline
7. Deployment ต้องสามารถระบุ Version ที่กำลังใช้งานได้
8. ระบบต้องสามารถ Rollback ไปยัง Version ก่อนหน้าได้

---

## 4. Technical Requirements

| Area | Requirement |
| :--- | :--- |
| **Source Control** | ใช้ Git Repository พร้อม Branching และ Pull Request workflow ที่ชัดเจน |
| **Application** | มี Automated Test อย่างน้อยหนึ่งระดับ และมี Health Check |
| **Container** | มี Dockerfile และ Local runtime ผ่าน Docker Compose หรือเทียบเท่า |
| **CI** | Run Test, Build Image, Lint/Validate และ Security Scan |
| **Registry** | เก็บ Container Image พร้อม Immutable Tag เช่น Git SHA |
| **Infrastructure** | สร้าง Infrastructure ด้วย Terraform หรือ Infrastructure as Code อื่น |
| **Deployment** | Deploy อัตโนมัติ พร้อม Post-deployment Health Check |
| **Security** | ห้าม Commit Secret และต้องจำกัด Network Access ตามหลัก Least Privilege |
| **Observability** | มี Metrics, Logs, Dashboard และ Alert สำหรับ Service Availability |

---

## 5. Infrastructure Scope

Infrastructure ขั้นต่ำต้องประกอบด้วย:

* [ ] Network หรือ VPC
* [ ] Subnet ที่เหมาะสมกับ Runtime ที่เลือก
* [ ] Security Group หรือ Firewall Rule
* [ ] Compute สำหรับรัน Application
* [ ] Container Registry
* [ ] IAM Role หรือ Service Identity
* [ ] DNS และ TLS Certificate
* [ ] Log และ Metric destination

> ห้ามเปิด Administrative Port ให้ Internet ทั้งหมดโดยไม่มีเหตุผล เช่น SSH จาก `0.0.0.0/0`

---

## 6. CI/CD Pipeline

**Pull Request:**
Checkout → Install Dependencies → Test → Lint → Build → Security Scan

**Main Branch:**
Build Image → Tag with Git SHA → Push Registry → Deploy → Health Check → Complete / Rollback

> Pipeline ต้อง Fail เมื่อ Test, Validation, Security Scan หรือ Health Check ไม่ผ่าน

---

## 7. Observability Requirements

**Dashboard ต้องแสดงข้อมูลอย่างน้อย:**
* Application availability
* Request count หรือ throughput
* HTTP 4xx และ 5xx
* Response latency
* CPU และ Memory utilization
* Disk usage หรือ Database capacity ที่เกี่ยวข้อง

> ต้องมี Alert อย่างน้อยหนึ่งรายการเมื่อ Application ไม่พร้อมใช้งาน และต้องระบุ Notification channel ที่ใช้

---

## 8. Failure Simulation

เลือกจำลอง Incident อย่างน้อย 3 กรณี:

| Scenario | Expected Evidence |
| :--- | :--- |
| Application Container ถูกหยุด | Alert ถูก Trigger และ Service สามารถ Recover ได้ |
| Deploy Image ที่ Health Check ไม่ผ่าน | Pipeline หยุดหรือ Rollback อัตโนมัติ |
| Application ตอบ HTTP 500 | Dashboard และ Logs แสดงผลกระทบ |
| Disk Usage สูง | มี Metric, Threshold และ Runbook รองรับ |
| Nginx หรือ Routing Configuration ผิด | ตรวจพบจาก Availability Check และสามารถกู้คืนได้ |

---

## 9. Required Deliverables

1. Public Git Repository
2. Source Code และ Automated Tests
3. Dockerfile และ Local deployment configuration
4. Infrastructure as Code
5. CI/CD workflow
6. Architecture Diagram
7. README สำหรับ Setup และ Deploy
8. Operations Runbook
9. Incident Report จาก Failure Simulation อย่างน้อยหนึ่งเหตุการณ์
10. Screenshot หรือ Demo ของ Dashboard, Alert และ Successful Deployment

---

## 10. Recommended Repository Structure

```text
production-ready-service-platform/
├── app/
│   ├── src/
│   ├── tests/
│   └── Dockerfile
├── infrastructure/
├── deployment/
├── monitoring/
├── .github/workflows/
├── docs/
│   ├── architecture.md
│   ├── runbook.md
│   └── incident-report.md
└── README.md
```

---

## 11. Acceptance Criteria

| Criterion | Expected Result |
| :--- | :--- |
| **Reproducible** | ผู้ประเมินสามารถ Clone Repository และทำตามเอกสารเพื่อ Deploy ได้ |
| **Automated** | Pipeline ตรวจสอบ Build และ Deploy โดยไม่พึ่งขั้นตอน Manual ที่ไม่จำเป็น |
| **Secure** | ไม่มี Hardcoded Secret และ Network Access ถูกจำกัด |
| **Observable** | มี Metrics, Logs, Dashboard และ Alert ที่ใช้งานได้จริง |
| **Recoverable** | สามารถ Rollback หรือ Recover จาก Failure Scenario ได้ |
| **Traceable** | สามารถระบุ Commit, Image Version และ Deployment ที่กำลังใช้งาน |
| **Documented** | Architecture, Setup, Runbook และ Incident Report ครบถ้วน |

---

## 12. Bonus Scope

* Blue/Green Deployment
* Canary Release
* Preview Environment
* SAST
* SBOM
* Cost Estimate
* Backup & Restore Test

---

## 13. Submission

* [ ] Repository URL
* [ ] Running Demo URL
* [ ] Architecture Diagram
* [ ] Short Demo Video ความยาวไม่เกิน 5 นาที
* [ ] สรุปสิ่งที่ตัดสินใจ Trade-off และสิ่งที่จะปรับปรุงหากนำไปใช้ Production จริง
