import { PropsWithChildren } from "react";
import NewsFeedLayout from "./NewsFeedLayout";
import NewsFeedPage from "./components/NewsFeedPage";

const Page = () => (
  <NewsFeedLayout>
    <NewsFeedPage />
  </NewsFeedLayout>
);

export default Page;
