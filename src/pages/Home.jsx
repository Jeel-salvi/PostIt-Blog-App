import React, {useEffect, useState} from 'react'
import appwriteService from "../appwrite/config";
import {Container, PostCard} from '../components'


function Home() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])
  
    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-6xl text-center ">
                            <h2 className="text-4xl font-extrabold text-blue-600 mb-4">
                            Welcome to PostIt Blog ✍️
                            </h2>
                            <p className="text-lg text-gray-700 mb-6">
                            Share your voice. Discover ideas. Connect with others.<br />
                            <span className="text-blue-500 font-semibold">Login</span> or <span className="text-blue-500 font-semibold">Register</span> to get started and join our growing community of writers and readers.
                            </p>
                            <div className="flex justify-center space-x-4">
                            <a href="/login" className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-medium shadow-md">
                                Login
                            </a>
                            <a href="/signup" className="px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-xl hover:bg-blue-50 transition font-medium shadow-md">
                                Register
                            </a>
                            </div>
                        </div>


                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home