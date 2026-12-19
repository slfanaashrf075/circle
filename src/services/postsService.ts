import axios from "axios";
import type { CreatePostResponse, DeletePostResponse, PostsResponse, SinglePostResponse } from "../types/responses";

interface GetPostsParams {
  onlyMe?: boolean;
}

class PostsService {
  #baseURL = "https://route-posts.routemisr.com";

  async getAllposts(params: GetPostsParams = {}): Promise<PostsResponse> {
    const endpoint = params.onlyMe ? "/posts/feed?only=me" : "/posts";
    const { data } = await axios.get(this.#baseURL + endpoint, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });

    return data;
  }

  async getPostDetails(postId: string): Promise<SinglePostResponse> {
    const { data } = await axios.get(this.#baseURL + "/posts/" + postId, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  }

  async CreatePost(caption: string, file: File | null): Promise<CreatePostResponse> {
    const formData = new FormData();
    if (caption) formData.set("body", caption);
    if (file) formData.set("image", file);

    const { data } = await axios.post(this.#baseURL + "/posts", formData, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  }

  async deletePost(postId: string): Promise<DeletePostResponse> {
    const { data } = await axios.delete(this.#baseURL + "/posts/" + postId, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });

    return data;
  }
}

export const postsService = new PostsService();
