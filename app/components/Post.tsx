"use client";
import moment from "moment";
import Image from "next/image";
import { IPost } from "../types/post";
import React, { useState } from "react";

interface IProps {
  post: IPost;
}

const reactionEmojis = [
  { label: "Like", icon: "👍", color: "bg-blue-500" },
  { label: "Love", icon: "❤️", color: "bg-red-500" },
  { label: "Care", icon: "🥰", color: "bg-yellow-400" },
  { label: "Haha", icon: "😆", color: "bg-yellow-400" },
  { label: "Wow", icon: "😮", color: "bg-yellow-400" },
  { label: "Angry", icon: "😡", color: "bg-red-700" },
];

const Post: React.FC<IProps> = (props) => {
  const { post } = props;
  const { user } = post;
  const [showReactions, setShowReactions] = useState(false);

  return (
    <div className="h-auto w-full rounded-md bg-white shadow dark:bg-neutral-800 mb-2">
      <div className="flex items-center space-x-2 p-2.5 px-4">
        {user.dp ? (
          <Image
            src={user.dp}
            alt="dp"
            width={0}
            height={0}
            className="h-full w-full rounded-full"
            style={{ objectFit: "cover", height: 40, width: 40 }}
          />
        ) : (
          <div
            className="h-10 w-10 rounded-full bg-gray-200"
            aria-hidden="true"
          />
        )}
        <div className="flex flex-grow flex-col">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {user.fullName}
          </p>
          <span className="text-xs font-thin text-gray-400">
            {moment(post.createdAt).fromNow()}
          </span>
        </div>
        <div className="h-8 w-8">
          <button className="h-full w-full rounded-full text-gray-400 hover:bg-gray-100 focus:outline-none dark:text-gray-500 dark:hover:bg-neutral-700">
            <i className="fas fa-ellipsis-h"></i>
          </button>
        </div>
      </div>
      {post.caption ? (
        <div className="mb-1">
          <p className="max-h-10 truncate px-3 text-sm text-gray-700 dark:text-gray-300">
            {post.caption}
          </p>
        </div>
      ) : null}
      {post.image ? (
        <div className="h-76 max-h-100 w-full overflow-hidden">
          <img
            src={post.image}
            alt="postImage"
            className="h-76 max-h-100 w-full object-cover"
          />
        </div>
      ) : null}

      <div className="flex w-full flex-col space-y-2 p-2 px-4">
        <div className="flex items-center justify-between border-b border-gray-300 pb-2 text-sm dark:border-neutral-700">
          <div className="flex items-center">
            <div className="flex items-center">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white focus:outline-none">
                <i style={{ fontSize: 10 }} className="fas fa-heart"></i>
              </span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white focus:outline-none">
                <i style={{ fontSize: 10 }} className="fas fa-thumbs-up"></i>
              </span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500 text-white focus:outline-none">
                <i style={{ fontSize: 10 }} className="fas fa-surprise"></i>
              </span>
              <div className="ml-1">
                <p className="text-gray-500 dark:text-gray-300">{post.likes}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="text-gray-500 dark:text-gray-300">
              {post.comments} Comments
            </button>
            <button className="text-gray-500 dark:text-gray-300">
              {post.shares} Shares
            </button>
          </div>
        </div>
        <div className="flex space-x-3 text-sm font-thin text-gray-500">
          <div
            className="relative flex-1"
            onMouseEnter={() => setShowReactions(true)}
            onMouseLeave={() => setShowReactions(false)}
          >
            {/* Emoji Reaction Bar */}
            {showReactions && (
              <div
                className="absolute bottom-10 ml-5 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full bg-white px-1 py-0.5 shadow-lg border border-gray-200 dark:bg-neutral-800 dark:border-neutral-700"
                onMouseEnter={() => setShowReactions(true)}
                onMouseLeave={() => setShowReactions(false)}
                style={{
                  transition: "opacity 0.2s",
                  opacity: showReactions ? 1 : 0,
                }}
              >
                {reactionEmojis.map((emoji) => (
                  <span
                    key={emoji.label}
                    className={`mx-0.5 flex h-6 w-6 items-center justify-center rounded-full text-base cursor-pointer ${emoji.color} transition-transform duration-150 hover:scale-110`}
                    title={emoji.label}
                    style={{
                      minWidth: 24,
                      minHeight: 24,
                      fontSize: "1.1rem",
                    }}
                  >
                    {emoji.icon}
                  </span>
                ))}
              </div>
            )}
            <button className="flex h-8 w-full items-center justify-center space-x-2 rounded-md hover:bg-gray-100 focus:bg-gray-200 focus:outline-none dark:text-gray-300 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
              <div>
                <i className="fas fa-thumbs-up"></i>
              </div>
              <div>
                <p className="font-semibold">Like</p>
              </div>
            </button>
          </div>
          <button className="flex h-8 flex-1 items-center justify-center space-x-2 rounded-md hover:bg-gray-100 focus:bg-gray-200 focus:outline-none dark:text-gray-300 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
            <div>
              <i className="fas fa-comment"></i>
            </div>
            <div>
              <p className="font-semibold">Comment</p>
            </div>
          </button>
          <button className="flex h-8 flex-1 items-center justify-center space-x-2 rounded-md hover:bg-gray-100 focus:bg-gray-200 focus:outline-none dark:text-gray-300 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
            <div>
              <i className="fas fa-share"></i>
            </div>
            <div>
              <p className="font-semibold">Share</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Post;
