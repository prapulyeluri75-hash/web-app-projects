const express = require('express');
const router = express.Router();
const multer = require('multer');
const xlsx = require('xlsx');
const path = require('path');
const Certificate = require('../models/Certificate');
const { protectAdmin } = require('../middleware/authMiddleware');

// Multer for excel uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === '.xlsx' || ext === '.xls') cb(null, true);
    else cb(new Error('Only Excel files (.xlsx, .xls) are allowed'), false);
  },
  limits: { fileSize: 10 * 1024 * 1024 },
});

// Helper: parse Excel date serial or date string
const parseDate = (val) => {
  if (!val) return null;
  if (val instanceof Date) return val;
  if (typeof val === 'number') {
    // Excel serial date
    const date = new Date(Math.round((val - 25569) * 86400 * 1000));
    return date;
  }
  if (typeof val === 'string') {
    const parts = val.split('/');
    if (parts.length === 3) {
      const [d, m, y] = parts;
      return new Date(`${y}-${m.padStart(2,'0')}-${d.padStart(2,'0')}`);
    }
    return new Date(val);
  }
  return null;
};

// @route POST /api/admin/upload — admin uploads Excel
router.post('/upload', protectAdmin, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet);

    const requiredCols = ['certificate_id', 'student_name', 'internship_domain', 'start_date', 'end_date'];
    const batchId = `BATCH-${Date.now()}`;

    let inserted = 0, skipped = 0;
    const errors = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const rowNum = i + 2; // Excel rows start at 2 (row 1 is header)

      // Check required fields
      const missing = requiredCols.filter(col => !row[col]);
      if (missing.length > 0) {
        errors.push({ row: rowNum, reason: `Missing fields: ${missing.join(', ')}` });
        skipped++;
        continue;
      }

      const certId = String(row.certificate_id).toUpperCase().trim();
      const startDate = parseDate(row.start_date);
      const endDate = parseDate(row.end_date);

      if (!startDate || !endDate) {
        errors.push({ row: rowNum, certId, reason: 'Invalid date format' });
        skipped++;
        continue;
      }

      try {
        await Certificate.create({
          certificateId: certId,
          studentName: row.student_name,
          domain: row.internship_domain,
          startDate,
          endDate,
          durationWeeks: row.duration_weeks || null,
          grade: row['grade / performance'] || row.grade || null,
          uploadBatch: batchId,
        });
        inserted++;
      } catch (err) {
        if (err.code === 11000) {
          errors.push({ row: rowNum, certId, reason: 'Duplicate Certificate ID' });
        } else {
          errors.push({ row: rowNum, certId, reason: err.message });
        }
        skipped++;
      }
    }

    res.json({
      message: 'Upload complete',
      batchId,
      total: rows.length,
      inserted,
      skipped,
      errors,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/admin/certificates
router.get('/certificates', protectAdmin, async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const query = search ? {
      $or: [
        { certificateId: { $regex: search, $options: 'i' } },
        { studentName: { $regex: search, $options: 'i' } },
        { domain: { $regex: search, $options: 'i' } },
      ]
    } : {};
    const total = await Certificate.countDocuments(query);
    const certs = await Certificate.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ certificates: certs, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route DELETE /api/admin/certificates/:id
router.delete('/certificates/:id', protectAdmin, async (req, res) => {
  try {
    const cert = await Certificate.findByIdAndDelete(req.params.id);
    if (!cert) return res.status(404).json({ message: 'Certificate not found' });
    res.json({ message: 'Certificate deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
