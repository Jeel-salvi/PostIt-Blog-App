

import React, { useState, useEffect } from 'react';
import { Container, PostCard } from '../components';
import appwriteService from '../appwrite/config';
import authService from '../appwrite/auth';
import { Query } from 'appwrite'; // 👈 import Appwrite query

function AllPosts() {
  const [posts, setPosts] = useState([]);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    authService.getCurrentUser().then((user) => {
      if (user) {
        setUserId(user.$id);

        appwriteService
          .getPosts([Query.equal('userId', user.$id)])
          .then((res) => {
            if (res) {
              setPosts(res.documents);
            }
          });
      }
    });
  }, []);

  return (
    <div className="w-full py-8">
      <Container>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">My Posts</h2>
        <div className="flex flex-wrap">
          {posts.length > 0 ? (
            posts.map((post) => (
              <div key={post.$id} className="p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
                <PostCard {...post} />
              </div>
            ))
          ) : (
            <p className="text-gray-600">You haven't posted anything yet.</p>
          )}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;
