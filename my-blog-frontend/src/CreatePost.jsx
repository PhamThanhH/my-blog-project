import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new'; 
import 'react-quill-new/dist/quill.snow.css';

function CreatePost() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/posts', {
                title,
                content, 
                tags
            });
            alert('Đăng bài thành công!');
            navigate('/');
        } catch (error) {
            console.error(error);
            alert('Có lỗi xảy ra!');
        }
    };

    // Cấu hình thanh công cụ
    const modules = {
        toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{'list': 'ordered'}, {'list': 'bullet'}],
            ['link', 'image'],
            ['clean']
        ],
    };

    return (
        <div style={{ padding: '20px', color: '#fff', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{color: '#fff'}}>Viết Bài Mới</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                <input 
                    type="text" 
                    placeholder="Tiêu đề bài viết" 
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                    style={{ padding: '10px', fontSize: '16px' }}
                />
                
                {/* Khu vực soạn thảo văn bản */}
                <div style={{ background: 'white', color: 'black' }}> 
                    <ReactQuill 
                        theme="snow" 
                        value={content} 
                        onChange={setContent} 
                        modules={modules}
                        style={{ height: '300px', marginBottom: '50px' }} 
                    />
                </div>

                <input 
                    type="text" 
                    placeholder="Tags (cách nhau bởi dấu phẩy)" 
                    value={tags}
                    onChange={e => setTags(e.target.value)}
                    style={{ padding: '10px', marginTop: '10px' }}
                />

                <button type="submit" style={{ padding: '10px', background: 'orange', color: 'white', border: 'none', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
                    Đăng Bài
                </button>
            </form>
        </div>
    );
}

export default CreatePost;