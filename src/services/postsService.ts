import axios from "axios";
import type { CreatePostResponse, DeletePostResponse, PostsResponse, SinglePostResponse } from "../types/responses";

type getPostsParams ={
  onlyMe?: boolean 
}

class PostsService {
  #baseURL = "https://route-posts.routemisr.com";

  async getAllposts(): Promise<PostsResponse> {
    const { data } = await axios.get(
      this.#baseURL + "/posts",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }
  async getPostDetails(postId: string) : Promise<SinglePostResponse>{
    const { data } = await axios.get(
      this.#baseURL + "/posts/" + postId,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
     return data;
  }
  async CreatePost(caption: string, file: File | null): Promise<CreatePostResponse>{
    const formData = new FormData()
   caption && formData.set("body", caption)
  file && formData.set("image", file)
const {data} = await axios.post(this.#baseURL + "/posts", formData, {
  headers: {
    token: localStorage.getItem("token")
  }
})
return data;
}
  async deletePost(postId: string): Promise<DeletePostResponse> {
  const { data } = await axios.delete(this.#baseURL + "/posts/" + postId, {
    headers: {
      token: localStorage.getItem("token")
    }
  });

  return data;
}

}


export const postsService = new PostsService();
