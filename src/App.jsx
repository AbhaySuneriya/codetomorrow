import React, { useContext } from "react";
import { StoreContext, StoreProvider } from "./context/Store";
import Card from "./component/Card";
import Pagination from "./component/Pagination";

const Home = () => {
  const { state } = useContext(StoreContext);
  const { posts, loading, currentPage, postsPerPage } = state;

  if (loading) return <div className="text-center mt-10 text-xl">Loading...</div>;

  // Pagination logic
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = posts.slice(indexOfFirst, indexOfLast);

  return (
    <div className="p-6">
      <div className="grid grid-cols-3 gap-4">
        {currentPosts.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </div>
      <Pagination totalPosts={posts.length} />
    </div>
  );
};

const App = () => (
  <StoreProvider>
    <Home />
  </StoreProvider>
);

export default App;
