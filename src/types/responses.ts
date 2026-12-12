import type { Comment } from "../interfaces/comment";
import type { CreatedComment } from "../interfaces/createdComment";
import type { CreatedPost } from "../interfaces/createdPost";
import type { Post } from "../interfaces/post";
import type { CommentsPagination, Pagination } from "./paginations";

export type PostsResponse ={
  success: boolean;
  message: string;
  data: {
    posts: Post[];
  };
  meta: {
    pagination: Pagination;
      
  };
}

export type SinglePostResponse = {
  success: boolean;
  message: string;
  data: {
    post: Post;
  };
}
export type CommentsResponse = {
  success: boolean;
  message: string;
  data: {
    comments: Comment[];
  };
  meta: {
    pagination: CommentsPagination;
  };
}
export type CreatePostResponse = {
  success: boolean;
  message: string;
  data: {
    post: CreatedPost;
  };
}
export type DeletePostResponse = CreatePostResponse;
export interface CreateCommentResponse {
  success: boolean;
  message: string;
  data: {
    comment: CreatedComment;
  };
}
