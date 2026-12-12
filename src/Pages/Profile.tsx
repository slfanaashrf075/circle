import { usePosts } from "../hooks/usePosts";

export default function Profile() {
  const { posts } = usePosts({onlyMe: true});

  return (
    <div>
      <h1>Profile Page</h1>
      
      {  posts.map((post) => {
          return <h1 >{post.body}</h1>;
        })}
    </div>
  );
}


