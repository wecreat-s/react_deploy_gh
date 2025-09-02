import Feed from './Feed';
import useAxiosFetch from './hooks/useAxiosFetch';

const Home = () => {
  const { data: posts, fetchError, isLoading } = useAxiosFetch("http://localhost:3500/posts");

  return (
    <main className="Home">
      {isLoading && <p className="statusMsg">Loading posts...</p>}

      {!isLoading && fetchError && (
        <p className="statusMsg" style={{ color: "red" }}>{fetchError}</p>
      )}

      {!isLoading && !fetchError && (
        posts.length
          ? <Feed posts={posts} />
          : <p className="statusMsg">No posts to display.</p>
      )}
    </main>
  );
};

export default Home;
