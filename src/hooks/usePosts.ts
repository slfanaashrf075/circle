import { useCallback, useEffect, useState } from "react";
import type { Post } from "../interfaces/post";
import { postsService } from "../services/postsService";

interface UsePostsParams {
  onlyMe?: boolean;
}

export function usePosts({ onlyMe = false }: UsePostsParams = {}) {
  const [posts, setPosts] = useState<Post[]>([]);

  const getPosts = useCallback(async () => {
    const response = await postsService.getAllposts({ onlyMe });
    setPosts(response.data?.posts ?? []);
  }, [onlyMe]);

  useEffect(() => {
    let isCancelled = false;

    postsService.getAllposts({ onlyMe }).then((response) => {
      if (!isCancelled) setPosts(response.data?.posts ?? []);
    });

    return () => {
      isCancelled = true;
    };
  }, [onlyMe]);

  return {
    posts,
    getPosts,
  };
}
