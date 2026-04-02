import React, { type FC } from "react";

interface ChatWrapperProps {
  children: React.ReactNode;
}

const ChatWrapper: FC<ChatWrapperProps> = ({ children }) => {
  return (
    <div className="flex h-screen w-screen font-sans overflow-hidden">
      {children}
    </div>
  )
}

export default ChatWrapper;