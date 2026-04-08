require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");
const axios = require("axios");
const twilio = require("twilio");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

/* ================= TWILIO ================= */
const client = new twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_TOKEN
);

async function sendWhatsApp(phone, status) {
  try {
    await client.messages.create({
      from: "whatsapp:+14155238886",
      to: "whatsapp:+91" + phone,
      body: "📢 Your complaint status is now: " + status
    });
    console.log("WhatsApp sent!");
  } catch (err) {
    console.log("WhatsApp error:", err.message);
  }
}

/* ================= NODEMAILER ================= */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendResolvedEmail(toEmail, studentName, complaintTitle) {
  try {
    await transporter.sendMail({
      from: `"College CMS" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: "✅ Your Complaint Has Been Resolved",
      html: `
        <div style="font-family:'Segoe UI',sans-serif;max-width:560px;margin:0 auto;background:#0d0f1a;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);">
          <div style="background:linear-gradient(135deg,#7c3aed,#f43f8e);padding:32px 36px;text-align:center;">
            <div style="font-size:40px;margin-bottom:10px;">🎓</div>
            <h1 style="color:#fff;margin:0;font-size:22px;">College Complaint Management System</h1>
          </div>
          <div style="padding:32px 36px;background:#13162b;">
            <div style="background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);border-radius:12px;padding:16px 20px;margin-bottom:24px;text-align:center;">
              <div style="font-size:28px;margin-bottom:6px;">✅</div>
              <div style="color:#4ade80;font-size:16px;font-weight:700;">Complaint Resolved!</div>
            </div>
            <p style="color:#e8eaf6;font-size:15px;margin-bottom:16px;">Hi <strong style="color:#f43f8e;">${studentName}</strong>,</p>
            <p style="color:#9ca3af;font-size:14px;line-height:1.7;margin-bottom:20px;">Your complaint has been reviewed and resolved by our admin team.</p>
            <div style="background:#1a1e35;border-left:4px solid #f43f8e;border-radius:10px;padding:16px 20px;margin-bottom:24px;">
              <div style="color:#6b7280;font-size:11px;text-transform:uppercase;margin-bottom:6px;">Complaint</div>
              <div style="color:#e8eaf6;font-size:15px;font-weight:600;">📌 ${complaintTitle}</div>
            </div>
            <p style="color:#9ca3af;font-size:13px;">Please log in and leave your feedback. Your feedback helps us improve! 💖</p>
          </div>
          <div style="padding:20px 36px;background:#0d0f1a;text-align:center;border-top:1px solid rgba(255,255,255,0.05);">
            <p style="color:#6b7280;font-size:12px;margin:0;">Automated message from College CMS. Do not reply.</p>
          </div>
        </div>
      `,
    });
    console.log("✅ Email sent to", toEmail);
  } catch (err) {
    console.log("❌ Email error:", err.message);
  }
}

/* ================= GROQ API KEY ================= */
const GROQ_KEY = process.env.GROQ_KEY;


/* ================= AI GENUINENESS CHECK ================= */
async function checkGenuineness(title, category, description) {
  const prompt = `
You are a college complaint verification assistant.
Analyze this student complaint and decide if it is GENUINE or SUSPICIOUS.

SUSPICIOUS means:
- Random or nonsense text like "asdfgh", "test123", "hello", "abc"
- Abusive or offensive language
- Too vague with no real issue (e.g. "everything is bad", "i dont like it")
- Not related to the selected category at all

GENUINE means:
- Describes a real problem a student could face in college
- Is relevant to the selected category
- Written in a reasonable, understandable way

Complaint Title: "${title}"
Category: "${category}"
Description: "${description}"

Reply ONLY in this exact JSON format, no extra text:
{
  "ai_status": "Genuine",
  "ai_confidence": 90,
  "ai_reason": "One sentence explanation here."
}
`;

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const text = response.data.choices?.[0]?.message?.content?.trim();
    const result = JSON.parse(text);
    return {
      ai_status: result.ai_status || "Genuine",
      ai_confidence: result.ai_confidence || 80,
      ai_reason: result.ai_reason || "No reason provided."
    };
  } catch (err) {
    console.log("AI check error:", err.message);
    return { ai_status: "Genuine", ai_confidence: 50, ai_reason: "AI check unavailable." };
  }
}


/* ================= SIGNUP ================= */
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, password, "student"],
    (err) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY")
          return res.status(400).json({ message: "Email already exists" });
        return res.status(500).json({ message: "Database error" });
      }
      res.json({ message: "Signup successful" });
    }
  );
});


/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password are required" });

  db.query(
    "SELECT id, name, email, role, photo, age, branch, division, roll_no FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (err) return res.status(500).json({ message: "DB error" });
      if (result.length === 0)
        return res.status(401).json({ message: "Invalid email/password" });
      res.json({ message: "Login successful", user: result[0] });
    }
  );
});


/* ================= GET ALL STUDENTS (admin) ================= */
app.get("/students", (req, res) => {
  db.query(
    "SELECT id, name, email, photo, age, branch, division, roll_no FROM users WHERE role='student'",
    (err, result) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json(result);
    }
  );
});


/* ================= GET ALL COMPLAINTS (admin) ================= */
app.get("/complaints", (req, res) => {
  db.query("SELECT * FROM complaints", (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(result);
  });
});


/* ================= GET COMPLAINTS BY USER (student) ================= */
app.get("/complaints/user/:user_id", (req, res) => {
  const { user_id } = req.params;
  db.query(
    "SELECT * FROM complaints WHERE user_id=?",
    [user_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json(result);
    }
  );
});


/* ================= ADD COMPLAINT (auto AI check) ================= */
app.post("/complaints", async (req, res) => {
  const { title, category, description, phone, user_id, image } = req.body;

  if (!title || !category || !description || !user_id)
    return res.status(400).json({ error: "Title, category, description and user_id are required" });

  const ai = await checkGenuineness(title, category, description);

  const sql = `INSERT INTO complaints
    (title, category, description, status, phone, user_id, image, ai_status, ai_confidence, ai_reason)
    VALUES (?, ?, ?, 'Pending', ?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [title, category, description, phone, user_id, image || null, ai.ai_status, ai.ai_confidence, ai.ai_reason],
    (err) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.json({ message: "Complaint saved", ai_check: ai });
    }
  );
});


/* ================= RECHECK COMPLAINT (admin button) ================= */
app.post("/recheck/:id", async (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM complaints WHERE id=?", [id], async (err, rows) => {
    if (err || rows.length === 0)
      return res.status(404).json({ error: "Complaint not found" });

    const c = rows[0];
    const ai = await checkGenuineness(c.title, c.category, c.description);

    db.query(
      "UPDATE complaints SET ai_status=?, ai_confidence=?, ai_reason=? WHERE id=?",
      [ai.ai_status, ai.ai_confidence, ai.ai_reason, id],
      (err2) => {
        if (err2) return res.status(500).json({ error: "Update failed" });
        res.json({ message: "Re-check done", ai_check: ai });
      }
    );
  });
});


/* ================= UPDATE STATUS ================= */
app.post("/status", (req, res) => {
  const { id, status } = req.body;

  if (!id || !status)
    return res.status(400).json({ error: "id and status are required" });

  const allowed = ["Pending", "In Progress", "Resolved", "Rejected"];
  if (!allowed.includes(status))
    return res.status(400).json({ error: "Invalid status value" });

  db.query("UPDATE complaints SET status=? WHERE id=?", [status, id], (err) => {
    if (err) return res.status(500).json({ error: "Update failed" });

    db.query(
      `SELECT c.phone, c.title, u.email, u.name
       FROM complaints c
       LEFT JOIN users u ON c.user_id = u.id
       WHERE c.id = ?`,
      [id],
      async (err2, result) => {
        if (!err2 && result.length > 0) {
          const { phone, title, email, name } = result[0];
          if (phone) await sendWhatsApp(phone, status);
          if (status === "Resolved" && email)
            await sendResolvedEmail(email, name, title);
        }
        res.json({ message: "Status updated + notifications sent" });
      }
    );
  });
});


/* ================= FEEDBACK ================= */
app.post("/feedback", (req, res) => {
  const { id, rating, comment } = req.body;

  if (!id || !rating)
    return res.status(400).json({ error: "id and rating are required" });

  db.query(
    "UPDATE complaints SET rating=?, feedback=? WHERE id=?",
    [rating, comment, id],
    (err) => {
      if (err) return res.status(500).json({ error: "Feedback failed" });
      res.json({ message: "Feedback saved" });
    }
  );
});


/* ================= UPLOAD PHOTO ================= */
app.post("/upload-photo", (req, res) => {
  const { email, photo } = req.body;
  if (!email || !photo)
    return res.status(400).json({ message: "Email and photo required" });
  db.query("UPDATE users SET photo=? WHERE email=?", [photo, email], (err) => {
    if (err) return res.status(500).json({ message: "Photo upload failed" });
    res.json({ message: "Photo saved", photo });
  });
});


/* ================= GET PHOTO ================= */
app.get("/get-photo/:email", (req, res) => {
  const { email } = req.params;
  db.query("SELECT photo FROM users WHERE email=?", [email], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error" });
    if (result.length === 0) return res.status(404).json({ message: "User not found" });
    res.json({ photo: result[0].photo });
  });
});


/* ================= UPDATE STUDENT INFO ================= */
app.post("/update-info", (req, res) => {
  const { email, age, branch, division, roll_no } = req.body;

  if (!email)
    return res.status(400).json({ message: "Email is required" });

  db.query(
    "UPDATE users SET age=?, branch=?, division=?, roll_no=? WHERE email=?",
    [age, branch, division, roll_no, email],
    (err) => {
      if (err) return res.status(500).json({ message: "Update failed" });
      res.json({ message: "Info updated" });
    }
  );
});


/* ================= AI CATEGORY SUGGESTION ================= */
app.post("/suggest-category", async (req, res) => {
  const { description } = req.body;
  if (!description) return res.status(400).json({ category: null });

  const prompt = `
A student submitted this complaint description:
"${description}"

Which ONE category best fits this complaint?
Choose only from these options: Wi-Fi, Water, Electricity, Classroom, Hostel

Reply with ONLY the category name, nothing else. Example: Hostel
`;

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.1,
        max_tokens: 10,
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    const raw = response.data.choices?.[0]?.message?.content?.trim();
    const categories = ["Wi-Fi", "Water", "Electricity", "Classroom", "Hostel"];
    const matched = categories.find((c) => raw.toLowerCase().includes(c.toLowerCase()));
    res.json({ category: matched || null });
  } catch (err) {
    console.log("Suggest category error:", err.message);
    res.json({ category: null });
  }
});


/* ================= AI CHATBOT ================= */
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message)
      return res.status(400).json({ reply: "Message is required" });

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: "You are a helpful assistant for a college complaint management system." },
          { role: "user", content: message }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );
    const reply = response.data.choices?.[0]?.message?.content || "Sorry, AI error.";
    res.json({ reply });
  } catch (err) {
    console.log("CHATBOT ERROR:", err.message);
    res.status(500).json({ reply: "AI error" });
  }
});


/* ================= BROADCAST ================= */
app.post("/broadcast", async (req, res) => {
  const { subject, message, audience } = req.body;

  if (!subject || !message)
    return res.status(400).json({ error: "Subject and message are required" });

  try {
    let query = "SELECT u.email, u.name FROM users u WHERE u.role='student'";

    if (audience === "pending") {
      query = `SELECT DISTINCT u.email, u.name FROM users u
               JOIN complaints c ON c.user_id = u.id
               WHERE c.status != 'Resolved' AND u.role='student'`;
    } else if (audience === "resolved") {
      query = `SELECT DISTINCT u.email, u.name FROM users u
               JOIN complaints c ON c.user_id = u.id
               WHERE c.status = 'Resolved' AND u.role='student'`;
    }

    db.query(query, async (err, students) => {
      if (err) return res.status(500).json({ error: "DB error" });

      let sentCount = 0;
      for (const student of students) {
        try {
          await transporter.sendMail({
            from: `"College CMS" <${process.env.EMAIL_USER}>`,
            to: student.email,
            subject: subject,
            html: `
              <div style="font-family:'Segoe UI',sans-serif;max-width:560px;margin:0 auto;background:#0d0f1a;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);">
                <div style="background:linear-gradient(135deg,#7c3aed,#f43f8e);padding:32px 36px;text-align:center;">
                  <div style="font-size:40px;margin-bottom:10px;">🎓</div>
                  <h1 style="color:#fff;margin:0;font-size:22px;">College Complaint Management System</h1>
                </div>
                <div style="padding:32px 36px;background:#13162b;">
                  <p style="color:#e8eaf6;font-size:15px;margin-bottom:16px;">Hi <strong style="color:#f43f8e;">${student.name}</strong>,</p>
                  <div style="background:#1a1e35;border-left:4px solid #7c3aed;border-radius:10px;padding:20px 24px;margin-bottom:24px;color:#e8eaf6;font-size:14px;line-height:1.8;">
                    ${message}
                  </div>
                  <p style="color:#9ca3af;font-size:13px;">— College CMS Admin Team</p>
                </div>
                <div style="padding:20px 36px;background:#0d0f1a;text-align:center;border-top:1px solid rgba(255,255,255,0.05);">
                  <p style="color:#6b7280;font-size:12px;margin:0;">Automated message from College CMS. Do not reply.</p>
                </div>
              </div>
            `,
          });
          sentCount++;
        } catch (mailErr) {
          console.log(`❌ Failed to send to ${student.email}:`, mailErr.message);
        }
      }

      console.log(`[BROADCAST] ✅ Sent to ${sentCount}/${students.length} students`);
      res.json({ success: true, sent: sentCount, total: students.length });
    });
  } catch (err) {
    console.log("Broadcast error:", err.message);
    res.status(500).json({ error: "Broadcast failed" });
  }
});


/* ================= START SERVER ================= */
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
