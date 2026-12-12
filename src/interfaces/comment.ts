import type { Postuser } from "./postUser";

export interface Comment {
  _id: string;
  content: string;

  image?: string;

  commentCreator: Postuser;
  post: string;
  parentcomment: string | null;
  likes: string[];
  createdAt: string;

}

