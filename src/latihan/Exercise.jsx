import React from "react";
import PostCard from "./PostCard";
import posts from "./postsData";

function Exercise() {
  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-5xl font-bold text-center mb-5" style={{ color: 'var(--color-special-red2)' }}>
          Post Cards
        </h1>
        <section className="max-w-screen-2xl mx-auto mt-12">
          <h2 className="text-3xl font-semibold text-center mb-6"></h2>
          <div className="posts-grid"> ....
            {posts.map((p) => (
              <PostCard key={p.id} {...p} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default Exercise;