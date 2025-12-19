import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function PostDetail() {
    const { id } = useParams(); 
    const [post, setPost] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/posts/${id}`)
            .then(res => setPost(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!post) return <div style={{color:'white', padding: 20}}>Đang tải...</div>;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', color: '#eee', padding: '20px' }}>
            <Link to="/" style={{ color: 'orange', textDecoration: 'none' }}>Quay lại trang chủ</Link>
            
            <h1 style={{ fontSize: '36px', marginBottom: '10px', color: '#61dafb' }}>{post.title}</h1>
            
            <p style={{ color: '#aaa', fontStyle: 'italic', marginBottom: '30px', borderBottom: '1px solid #444', paddingBottom: '10px' }}>
                Đăng ngày: {new Date(post.createdAt).toLocaleString()} bởi <b>{post.author || 'Admin'}</b>
            </p>

            <div className="content" dangerouslySetInnerHTML={{ __html: post.content }} style={{ lineHeight: '1.8', fontSize: '18px' }} />
            
            <div style={{ marginTop: '30px' }}>
                {post.tags.map((tag, idx) => (
                    <span key={idx} style={{ background: '#333', padding: '5px 10px', borderRadius: '5px', marginRight: '10px' }}>#{tag}</span>
                ))}
            </div>
        </div>
    );
}

export default PostDetail;