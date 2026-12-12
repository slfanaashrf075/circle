 import {
  Card,
  CardHeader,
  CardBody,
 
  Divider,
  Input,
 
} from "@heroui/react";
import { Heart, MessageCircle, Share2, MoreHorizontal, Edit2, Trash } from "lucide-react";
import type { Post } from "../interfaces/post";
import { timeAgo } from "../Pages/helpers/date";
import { Link } from "react-router-dom";
import type { Comment } from "../interfaces/comment";
import PostComment from "./PostComment";
 
import {
  Button,

  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";

import { authContext } from "../contexts/authContext";
import { useContext, useState } from "react";
import { commentsService } from "../services/commntsService";

interface PostCardProps extends Post {
  comments?: Comment[];
  createComment: (postId: string, commentContent: string) => Promise<void>;
  deletePost: (postId: string) => Promise<void>
   deleteComment: (postId: string, commentId: string) => Promise<void>
  getPosts: () => Promise<void>
  editComment: (postId: string, commentId: string, formData: FormData) => Promise<void>

}

export default function PostCard({
  body,
  image,
  user,
  createdAt,
  commentsCount,
  topComment,
  sharesCount,
  likesCount,
  _id,
  comments,

  deletePost,
  getPosts,
editComment,


}: PostCardProps) {
 const { user: myUser } = useContext(authContext)
 const [commentContent, setCommentContent] = useState("")
const [IsLoading, setIsLoading] = useState(false)



 async function createComment() {
  setIsLoading(true);

  const response = await commentsService.createComment(_id, commentContent).then((res) => {
    console.log(res)
  }).finally(() => {
    setIsLoading(false);
  })

  console.log(response);

   getPosts();
  setCommentContent("");
}

  return (

    <Card className={`w-full mx-auto border border-default-200 shadow-sm `}>
      {/* User Header */}
      <CardHeader className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <Avatar
            src={user?.photo}
            name={user?.name}
            size="md"
            className="shrink-0"
          />

          <div className="flex flex-col">
            <span className="font-semibold text-sm">{user?.name}</span>
            <div className="flex items-center gap-2 text-xs text-default-500">
              <span>@{user?.username}</span>
              <span>•</span>
              <span>{timeAgo(createdAt)}</span>
            </div>
          </div>
        </div>

        
         {user._id == myUser?._id && 
         <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Button
          isIconOnly
          variant="light"
          size="sm"
          radius="full"
          aria-label="More options"
        >
          <MoreHorizontal size={18} />
        </Button>
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem  key="Edit" color="warning"  startContent={<Edit2 size={12}/>}>
           Edit
            </DropdownItem>
            <DropdownItem  key="delete" color="danger"  startContent={<Trash size={12}/>}
            onPress={() => deletePost(_id)}
            >
            Delete
            </DropdownItem>
            
          </DropdownMenu>
        </Dropdown>}
      </CardHeader>

      <CardBody className="px-4 pt-2 pb-3 gap-3">
        {/* Post Body */}
        {body && (
          <p className="text-sm leading-6 whitespace-pre-wrap wrap-break-word">
            {body}
          </p>
        )}

        {/* Post Image */}
        {image && (
          <div className="overflow-hidden rounded-xl border border-default-100">
            <img
              src={image}
              alt="Post attachment"
              className={`w-full ${!comments && "max-h-125 object-cover"}`}
              loading="lazy"
            />
          </div>
        )}

        {/* Engagement Counts */}
        <div className="flex items-center justify-between text-xs text-default-500 py-1">
          <span>{likesCount} likes</span>

          <div className="flex items-center gap-3">
            <span>{commentsCount} comments</span>
            <span>{sharesCount} shares</span>
          </div>
        </div>

        <Divider />

   {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="light"
            size="sm"
            className="text-default-500"
            startContent={<Heart size={18} />}
          >
            Like
          </Button>
<Link to={"/" + _id} className="text-center">
          <Button
            variant="light"
            size="sm"
            className="text-default-500"
            startContent={<MessageCircle size={18} />}
          >
            Comment
          </Button>
</Link>
          <Button
            variant="light"
            size="sm"
            className="text-default-500"
            startContent={<Share2 size={18} />}
          >
            Share
          </Button>
        </div>
<div>
  <Divider/>
<Input
value={commentContent}
onChange={(e) => setCommentContent(e.target.value)}
  className="mt-5"
  placeholder="Comment..."
  endContent={
    <Button isLoading={IsLoading} color="primary" onPress={createComment}>
      Comment
    </Button>
  }
/>
</div>
       
        {/* Top Comment */}

      <Divider />
   
   {topComment && ! comments &&  <PostComment comment={topComment}    editComment={editComment}
   />}

{comments &&
  comments.map((comment) => {
    return (
    <PostComment comment={comment}  editComment={editComment}
   />
    );
  })}
      </CardBody>
    </Card>
  );
}