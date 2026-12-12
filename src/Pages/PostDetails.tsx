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

  async function getPostDetails() {
    const response = await postsService.getPostDetails(postId!);
    setPost(response.data.post);
  }

  async function getPostComments() {
    const response = await commentsService.getPostComments(postId!);
    setComments(response.data.comments);
  }

  async function deletePost(postId: string) {
    const response = await postsService.deletePost(postId);
    navigate("/");
  }

  async function createComment(postId: string, commentContent: string) {
    const formData = new FormData();
    formData.set("content", commentContent);

    const response = await commentsService.createComment(postId, formData);

    getPostDetails();
    getPostComments();
  }

  async function deleteComment(postId: string, commentId: string) {
    const response = await commentsService.deleteComment(postId, commentId);
 getPostDetails();
    getPostComments();
  }

  async function editComment(postId: string,commentId: string,formData: FormData) {
    const response = await commentsService.updateComment(
      postId,
      commentId,
      formData
    );
 getPostDetails();
   await getPostComments();
    console.log(response);
    
  }

  useEffect(() => {
    getPostDetails();
    getPostComments();
  }, []);

  return (
    <div>
      <h1>PostDetails</h1>

      {post && (
        <PostCard
          {...post}
          comments={comments}
          deletePost={deletePost}
          createComment={createComment}
          deleteComment={deleteComment}
          editComment={editComment}
        />
      )}
    </div>
  );
}


