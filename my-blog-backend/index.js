require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Post = require('./models/Post'); 

const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(cors());
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Đã kết nối MongoDB Local thành công!'))
    .catch(err => console.error('Lỗi kết nối:', err));

app.get('/api/posts', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. Tạo bài viết mới (POST)
app.post('/api/posts', async (req, res) => {
    try {
        const { title, content, tags } = req.body;

        const slug = title.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d").replace(/Đ/g, "D")
            .replace(/\s+/g, '-') + '-' + Date.now(); 

        const newPost = new Post({
            title,
            content,
            tags: tags.split(',').map(tag => tag.trim()), 
            slug
        });

        await newPost.save();
        
        res.status(201).json(newPost); 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. API Xóa bài viết (DELETE)
app.delete('/api/posts/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Post.findByIdAndDelete(id); 
        res.json({ message: 'Đã xóa thành công' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 5. API Lấy chi tiết 1 bài viết (GET by ID)
app.get('/api/posts/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id); 
        if (!post) {
            return res.status(404).json({ message: 'Bài viết không tồn tại' });
        }
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 6. API Cập nhật bài viết (PUT)
app.put('/api/posts/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, tags } = req.body;

        const slug = title.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d").replace(/Đ/g, "D")
            .replace(/\s+/g, '-') + '-' + Date.now();

        const tagsArray = Array.isArray(tags) ? tags : tags.split(',').map(tag => tag.trim());

        const updatedPost = await Post.findByIdAndUpdate(
            id,
            { title, content, tags: tagsArray, slug }, 
            { new: true } 
        );

        res.json(updatedPost);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server đang chạy tại http://localhost:${PORT}`));