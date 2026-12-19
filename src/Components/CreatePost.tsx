import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { postsService } from "../services/postsService";

interface CreatePostProps {
  getPosts: () => Promise<void>;
}

export default function CreatePost({ getPosts }: CreatePostProps) {
  const [showForm, setShowForm] = useState<boolean>(false);
  const [caption, setCaption] = useState<string>("");
  const [imgPreview, setImgPreview] = useState<string | null>(null);
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function handleImageChange(e: ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files?.[0];

    if (file) {
      setImgFile(file);
      setImgPreview(URL.createObjectURL(file));
    }
  }

  function removeImg(): void {
    if (imgPreview) URL.revokeObjectURL(imgPreview);
    setImgPreview(null);
    setImgFile(null);
  }

  async function handlePosting(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!caption.trim() && !imgFile) return;

    setIsLoading(true);
    try {
      await postsService.CreatePost(caption, imgFile);
      setCaption("");
      removeImg();
      setShowForm(false);
      await getPosts();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      {showForm ? (
        <form onSubmit={handlePosting} className="space-y-4">
          <div>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full border rounded-lg p-3 outline-none resize-none focus:border-blue-500"
              rows={3}
            />
          </div>

          {imgPreview && (
            <div className="relative">
              <img
                src={imgPreview}
                alt="Image Preview"
                className="w-full max-h-96 object-cover rounded-lg"
              />

              <button
                type="button"
                onClick={removeImg}
                className="absolute top-2 right-2 bg-gray-800 text-white rounded-full w-8 h-8"
              >
                ✕
              </button>
            </div>
          )}

          <div className="flex items-center justify-between">
            <label className="cursor-pointer flex items-center gap-2 text-green-600">
              <span>📷</span>
              Add Photo

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setCaption("");
                  removeImg();
                }}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600"
              >
                Cancel
              </button>
              <button
                disabled={isLoading || (caption == "" && imgFile == null)}
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center space-x-2">
                    <svg
                      className="animate-spin h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      ></path>
                    </svg>
                    <span>Posting...</span>
                  </span>
                ) : (
                  "Post"
                )}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
            U
          </div>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex-1 text-left bg-gray-100 hover:bg-gray-200 rounded-full px-5 py-3 text-gray-500"
          >
            What's on your mind?
          </button>
        </div>
      )}
    </div>
  );
}
