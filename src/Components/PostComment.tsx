import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Input,
} from "@heroui/react";
import { Edit2, MoreHorizontal, Trash } from "lucide-react";
import { useContext, useState } from "react";
import { timeAgo } from "../Pages/helpers/date";
import { authContext } from "../contexts/auth-context";
import type { Comment } from "../interfaces/comment";

interface PostCommentProps {
  comment: Comment;
  postCreatorId: string;
  deleteComment: (postId: string, commentId: string) => Promise<void>;
  editComment: (postId: string, commentId: string, formData: FormData) => Promise<void>;
}

export default function PostComment({
  comment,
  postCreatorId,
  deleteComment,
  editComment,
}: PostCommentProps) {
  const { user } = useContext(authContext);
  const [isInEditMode, setIsInEditMode] = useState(false);
  const [commentContent, setCommentContent] = useState(comment.content);

  const canManageComment =
    comment.commentCreator._id == user?._id || postCreatorId == user?._id;

  async function handleEditComment() {
    const formData = new FormData();
    formData.set("content", commentContent);
    await editComment(comment.post, comment._id, formData);
    setIsInEditMode(false);
  }

  return (
    <div className="flex items-start gap-2 pt-1">
      <Avatar
        src={comment.commentCreator.photo}
        name={comment.commentCreator.name}
        size="sm"
        className="shrink-0"
      />

      <div className="flex-1 min-w-0">
        <div className="bg-default-100 rounded-2xl px-3 py-2 flex justify-between items-start">
          <div className="grow">
            <p className="text-xs font-semibold">
              {comment.commentCreator.name}
            </p>
            {isInEditMode ? (
              <div>
                <Input
                  variant="bordered"
                  className="mt-2 w-full"
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                />
                <div className="mt-3 flex gap-2 justify-end">
                  <Button onPress={() => setIsInEditMode(false)}>Cancel</Button>
                  <Button
                    isDisabled={commentContent.trim() == ""}
                    onPress={handleEditComment}
                    color="primary"
                  >
                    Edit
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-default-700 wrap-break-word">
                {comment.content}
              </p>
            )}
          </div>

          {canManageComment && (
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Button
                  isIconOnly
                  variant="light"
                  size="sm"
                  radius="full"
                  aria-label="More options"
                >
                  <MoreHorizontal size={20} />
                </Button>
              </DropdownTrigger>

              <DropdownMenu aria-label="Comment Actions" variant="flat">
                <DropdownItem
                  key="edit"
                  color="warning"
                  startContent={<Edit2 size={14} />}
                  onPress={() => {
                    setCommentContent(comment.content);
                    setIsInEditMode(true);
                  }}
                >
                  Edit
                </DropdownItem>

                <DropdownItem
                  key="delete"
                  color="danger"
                  startContent={<Trash size={14} />}
                  onPress={() => deleteComment(comment.post, comment._id)}
                >
                  Delete
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )}
        </div>

        <span className="text-xs text-default-400 ml-3 mt-1 block">
          {timeAgo(comment.createdAt ?? "")}
        </span>
      </div>
    </div>
  );
}
