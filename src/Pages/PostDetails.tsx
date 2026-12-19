import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { postsService } from "../services/postsService";
import PostCard from "../Components/PostCard";
import type { Post } from "../interfaces/post";
import { commentsService } from "../services/commntsService";
import type { Comment } from "../interfaces/comment";

export default function PostDetails() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState<Post>();
  const [comments, setComments] = useState<Comment[]>([]);

  async function refreshPost() {
    if (!postId) return;
    const [postResponse, commentsResponse] = await Promise.all([
      postsService.getPostDetails(postId),
      commentsService.getPostComments(postId),
    ]);
    setPost(postResponse.data.post);
    setComments(commentsResponse.data.comments);
  }

  async function deletePost(id: string) {
    await postsService.deletePost(id);
    navigate("/");
  }

  async function deleteComment(id: string, commentId: string) {
    await commentsService.deleteComment(id, commentId);
    await refreshPost();
  }

  async function editComment(id: string, commentId: string, formData: FormData) {
    await commentsService.updateComment(id, commentId, formData);
    await refreshPost();
  }

  useEffect(() => {
    if (!postId) return;

    let isCancelled = false;

    Promise.all([
      postsService.getPostDetails(postId),
      commentsService.getPostComments(postId),
    ]).then(([postResponse, commentsResponse]) => {
      if (isCancelled) return;
      setPost(postResponse.data.post);
      setComments(commentsResponse.data.comments);
    });

    return () => {
      isCancelled = true;
    };
  }, [postId]);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">Post Details</h1>

      {post && (
        <PostCard
          {...post}
          comments={comments}
          deletePost={deletePost}
          deleteComment={deleteComment}
          getPosts={refreshPost}
          editComment={editComment}
        />
      )}
    </div>
  );
}
