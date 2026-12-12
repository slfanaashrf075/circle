import { useEffect, useState } from "react";
import type { Post } from "../interfaces/post";
import { postsService } from "../services/postsService";

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);

  async function getPosts() {
  const response: any = await postsService.getAllposts();
  setPosts(response.data?.posts ?? []);
}
  useEffect(() => {
    getPosts();
  }, []);

  return {
    posts,
    getPosts
  };
}



