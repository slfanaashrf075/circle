import { addToast } from "@heroui/react";
import PostCard from "../Components/PostCard";
import { usePosts } from "../hooks/usePosts";
import { commentsService } from "../services/commntsService";
import { postsService } from "../services/postsService";

export default function Profile() {
  const { posts, getPosts } = usePosts({ onlyMe: true });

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
    <div className="max-w-4xl mx-auto grid gap-8">
      <h1 className="text-2xl font-bold">Profile Page</h1>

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
  );
}
