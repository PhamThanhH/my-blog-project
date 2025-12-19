import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill-new'; 
import 'react-quill-new/dist/quill.snow.css'; 

function EditPost() {
    const { id } = useParams(); 
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState('');

    // 1. Lấy dữ liệu cũ để điền vào Form
    useEffect(() => {
        axios.get(`http://localhost:5000/api/posts/${id}`)
            .then(res => {
                const post = res.data;
                setTitle(post.title);
                setContent(post.content);
                setTags(post.tags.join(', '));
            })
            .catch(err => alert("Không tìm thấy bài viết!"));
    }, [id]);

    // 2. Gửi dữ liệu đã sửa lên Server (PUT)
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:5000/api/posts/${id}`, {
                title,
                content, 
                tags
            });
            alert('Cập nhật bài viết thành công!');
            navigate('/'); 
        } catch (error) {
            console.error(error);
            alert('Lỗi khi cập nhật!');
        }
    };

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
            <h2 style={{color: '#fff'}}>Chỉnh Sửa Bài Viết</h2>
            <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                <input 
                    type="text" 
                    placeholder="Tiêu đề bài viết" 
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                    style={{ padding: '10px', fontSize: '16px' }}
                />
                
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

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="submit" style={{ flex: 1, padding: '10px', background: 'orange', color: 'white', border: 'none', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
                        Lưu Thay Đổi
                    </button>
                    <button type="button" onClick={() => navigate('/')} style={{ padding: '10px', background: '#555', color: 'white', border: 'none', cursor: 'pointer', fontSize: '16px' }}>
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditPost;