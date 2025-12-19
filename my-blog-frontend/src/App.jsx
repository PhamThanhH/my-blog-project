import { useState, useEffect } from 'react'
import axios from 'axios'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import CreatePost from './CreatePost'
import PostDetail from './PostDetail'
import EditPost from './EditPost'
import './App.css'

function Home() {
  const [posts, setPosts] = useState([])

  const fetchPosts = async () => {
    const res = await axios.get('http://localhost:5000/api/posts')
    setPosts(res.data)
  }

  useEffect(() => { fetchPosts() }, [])

  const handleDelete = async (e, id) => {
    e.preventDefault()
    e.stopPropagation()
    if (window.confirm("Bạn có chắc muốn xóa bài này không?")) {
      await axios.delete(`http://localhost:5000/api/posts/${id}`)
      fetchPosts()
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Blog Cá Nhân Của Phát</h1>
        <Link className="btn-primary" to="/admin">+ Viết bài</Link>
      </header>

      <div className="post-list">
        {posts.map(post => (
          <Link to={`/post/${post._id}`} className="post-card" key={post._id}>
            <div className="post-actions">
              <Link 
                to={`/edit/${post._id}`} 
                onClick={e => e.stopPropagation()}
                className="btn-edit"
              >
                Sửa
              </Link>
              <button 
                onClick={e => handleDelete(e, post._id)}
                className="btn-delete"
              >
                Xóa
              </button>
            </div>

            <h2>{post.title}</h2>
            <p className="post-date">
              {new Date(post.createdAt).toLocaleString()}
            </p>

            <p className="post-preview">
              Bấm để đọc chi tiết bài viết →
            </p>

            <div className="tags">
              {post.tags.map((tag, i) => (
                <span key={i}>#{tag}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<CreatePost />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/edit/:id" element={<EditPost />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
