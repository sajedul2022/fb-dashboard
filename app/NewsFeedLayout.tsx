import { PropsWithChildren } from "react";
import Navbar from "./components/Navbar";
import MainContentContainer from "./MainContentContainer";
import LeftSidebar from "./components/LeftSidebar";
import RightSidebar from "./components/RightSidebar";

const NewsFeedLayout: React.FC<PropsWithChildren> = (props) => {
  const { children } = props;
  return (
    <div className="flex min-h-full w-full flex-col">
      <Navbar />
      <MainContentContainer>
        <div className="flex flex-col md:flex-row w-full">
          <LeftSidebar />
          <div className="flex-1 min-w-0">{children}</div>
          <RightSidebar />
        </div>
      </MainContentContainer>
    </div>
  );
};

export default NewsFeedLayout;
