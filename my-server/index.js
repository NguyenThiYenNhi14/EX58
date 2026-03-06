const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ===== KẾT NỐI MONGODB =====
mongoose.connect('mongodb://localhost:27017/Fashion_store_db')
  .then(() => console.log('Kết nối MongoDB thành công!'))
  .catch(err => console.log('Lỗi kết nối:', err));

// ===== SCHEMA =====
const FashionSchema = new mongoose.Schema({
  fashion_subject: { type: String, required: true },
  fashion_detail:  { type: String, default: '' },
  fashion_image:   { type: String, default: '' },
  style:           { type: String, required: true },
  createdAt:       { type: Date, default: Date.now }
});
const Fashion = mongoose.model('Fashion', FashionSchema, 'fashion');

// ===== API =====
// GET tất cả hoặc lọc theo style
app.get('/fashions', async (req, res) => {
  try {
    const filter = req.query.style ? { style: req.query.style } : {};
    const list = await Fashion.find(filter).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET 1 theo id
app.get('/fashions/:id', async (req, res) => {
  try {
    const item = await Fashion.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Không tìm thấy!' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST thêm mới
app.post('/fashions', async (req, res) => {
  try {
    const item = new Fashion(req.body);
    const saved = await item.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT sửa
app.put('/fashions/:id', async (req, res) => {
  try {
    const updated = await Fashion.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE xóa
app.delete('/fashions/:id', async (req, res) => {
  try {
    await Fashion.findByIdAndDelete(req.params.id);
    res.json({ message: 'Đã xóa thành công!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ===== CHẠY SERVER =====
app.listen(4000, () => {
  console.log('Server chạy tại http://localhost:4000');
});