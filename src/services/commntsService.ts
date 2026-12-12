import axios from "axios";
import type { CommentsResponse, CreateCommentResponse } from "../types/responses";

class CommentsService {
  #baseURL = "https://route-posts.routemisr.com";

  async getPostComments(postId: string): Promise<CommentsResponse> {
    const { data } = await axios.get(this.#baseURL + "/posts/" + postId +"/comments",{
      
        headers: {
        token:localStorage.getItem("token")
        }
      })
    return data;
  }
   createComment(postId: string, commentContent: string): Promise<any>{
    const formData =  new FormData()
    formData.set("contentw", commentContent)
   return  axios.post(this.#baseURL + "/posts/" + postId + "/comments", formData, {
        headers: {
        token: localStorage.getItem("token")
      }
    })
  }
  async deleteComment(postId: string, commentId: string){
     const { data } = await axios.delete(this.#baseURL + "/posts/" + postId +"/comments/" + commentId,{
      
        headers: {
        token:localStorage.getItem("token")
        }
      })
    return data;
  }
  async updateComment(postId: string, commentId: string, formData:FormData){
      
     const {data} = await axios.put(this.#baseURL + "/posts/" + postId + "/comments/" + commentId, formData, {
        headers: {
        token: localStorage.getItem("token")
      }
    })
    return data;
  }
  }



export const commentsService = new CommentsService();

