import React, { PropsWithChildren } from 'react';

const MainContentContainer: React.FC<PropsWithChildren> = (props) => {
  const { children } = props;
  return <div className="mt-14 min-h-[calc(100%-4rem)] w-full px-2 md:px-6 max-w-screen-2xl mx-auto">{children}</div>;
};

export default MainContentContainer;
