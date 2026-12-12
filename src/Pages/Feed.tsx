
import { postsService } from "../services/postsService";
import { usePosts} from "../hooks/usePosts";
import PostCard from "../Components/PostCard";
import CreatePost from "../Components/CreatePost";
import { addToast } from "@heroui/react";
import { commentsService } from "../services/commntsService";

 export default function Feed() {
   const {posts, getPosts} = usePosts();

async function deletePost(postId: string){
  const response = await postsService.deletePost(postId)
     getPosts();
      addToast({
              title:"success",
              description:"post deleted Successfully",
              color:"success",
            })
}

async function deleteComment(postId: string, commentId: string){
  const response = await commentsService.deleteComment(postId, commentId);
     getPosts();
     
}
 async function editComment(postId: string, commentId: string, formData: FormData){

 const response = await commentsService.updateComment(postId, commentId, formData);
 console.log(response);
  await getPosts();
  }
  return (
    <div>
      <div className="max-w-4xl mx-auto grid gap-8">
        
        <CreatePost getPosts={getPosts}/>
        {posts.map((post) => {
          return <PostCard 
          {...post} 
          deletePost={deletePost} 
          deleteComment={deleteComment} 
          // getPosts={getPosts}
          editComment={editComment}
          
          />;
         
        })}
      </div>
    </div>
  );
}