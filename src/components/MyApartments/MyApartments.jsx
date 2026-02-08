import axios from "axios";
import { useEffect, useState } from "react";

const MyApartments = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const get_data_fn = async () => {
        try {
            const res = await axios.get('https://dummyjson.com/posts');
            const serverPosts = res.data.posts;

            const modifiedPosts = serverPosts.map((item, index) => {
                return {
                    ...item,
                    status: index < serverPosts.length / 2 
                };
            });

            setPosts(modifiedPosts); 
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false); 
        }
    };

    useEffect(() => {
        get_data_fn();
    }, []);

    const deletePost = (id) => {
        const updatedList = posts.filter(post => post.id !== id);
        setPosts(updatedList); 
    };

    if (isLoading) {
        return <h1>Loading....</h1>;
    }

    return (
        <div style={{ padding: '20px' }}>
            
            {posts.map((post) => (
                <div key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <p>Статус: {post.status ? "True" : "False"}</p>
                    <button 
                        onClick={() => deletePost(post.id)}
                        style={{ backgroundColor: 'red', color: 'white' }}
                    > Delete</button>
                </div>
            ))}
        </div>
    );
};

export default MyApartments;