import { postsService } from "../services/postsService";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../Components/PostCard";
import CreatePost from "../Components/CreatePost";
import { addToast } from "@heroui/react";
import { commentsService } from "../services/commntsService";

export default function Feed() {
  const { posts, getPosts } = usePosts();

  async function deletePost(postId: string) {
    await postsService.deletePost(postId);
    await getPosts();
    addToast({
      title: "success",
      description: "post deleted Successfully",
      color: "success",
    });
  }

  async function deleteComment(postId: string, commentId: string) {
    await commentsService.deleteComment(postId, commentId);
    await getPosts();
  }

  async function editComment(postId: string, commentId: string, formData: FormData) {
    await commentsService.updateComment(postId, commentId, formData);
    await getPosts();
  }

  return (
    <div>
      <div className="max-w-4xl mx-auto grid gap-8">
        <CreatePost getPosts={getPosts} />
        {posts.map((post) => {
          return (
            <PostCard
              key={post._id}
              {...post}
              deletePost={deletePost}
              deleteComment={deleteComment}
              getPosts={getPosts}
              editComment={editComment}
            />
          );
        })}
      </div>
    </div>
  );
}
