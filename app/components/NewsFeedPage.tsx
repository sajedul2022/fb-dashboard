import CreatePostBox from "./CreatePostBox";
import { storiesData } from "../data/PostsData";
import Story from "./Story";
import PostContainer from "./PostContainer";

const NewsFeedPage = () => {
  return (
    <div className="mx-auto w-full max-w-2xl px-2 md:px-0">
      <div className="mt-6 h-full w-full pb-5">
        {/* Story Section */}

        {/* <div className="z-20 h-50 my-6 flex w-full cursor-pointer items-center  space-x-2 overflow-x-auto">
          <div
            className="relative h-48 w-28 rounded-xl shadow"
            style={{
              backgroundImage: `url('https://random.imagecdn.app/500/400')`,
            }}
          >
            <div
              className="absolute flex w-full justify-center"
              style={{ bottom: "11%" }}
            >
              <button className="z-40 h-10 w-10 rounded-full border-4 bg-blue-600 text-white border-white bg-primary focus:outline-none dark:border-neutral-800">
                <i className="fas fa-plus"></i>
              </button>
            </div>

            <div className="absolute bottom-0 z-30 h-auto w-full rounded-b-lg bg-white p-2 mb-[-5px] pt-4 text-center dark:bg-neutral-800">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-200">
                Create Story
              </p>
            </div>
          </div>

          {storiesData.length
            ? storiesData.map((story, idx) => <Story key={idx} story={story} />)
            : null}
        </div> */}

        <div className="flex w-full space-x-2 overflow-x-auto py-4 scrollbar-hide">
          {/* CREATE STORY CARD */}
          <div className="relative flex-shrink-0 cursor-pointer rounded-xl shadow-md h-40 w-24 md:h-48 md:w-28 overflow-hidden group">
            {/* Top Image Part (65% height) */}
            <div
              className="h-[80%] w-full bg-cover bg-center bg-no-repeat transition-transform duration-200 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://random.imagecdn.app/500/400')`,
              }}
            >
              {/* Dark Overlay on hover (optional facebook style) */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>

            {/* Bottom White Part (35% height) */}
            <div className="relative flex h-[20%] w-full flex-col justify-end bg-white pb-2 text-center dark:bg-neutral-800">
              {/* The + Button - Positioned absolutely to overlap the seam */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-white dark:border-neutral-800">
                  <i className="fas fa-plus text-xs"></i>
                </div>
              </div>

              <p className="text-xs font-semibold text-gray-500 dark:text-gray-200">
                Create Story
              </p>
            </div>
          </div>

          {/* MAPPED STORIES */}
          {storiesData.length
            ? storiesData.map((story, idx) => <Story key={idx} story={story} />)
            : null}
        </div>

        {/* Create Post       */}
        <CreatePostBox />
        {/* All posts */}
        <PostContainer />
      </div>
    </div>
  );
};

export default NewsFeedPage;
