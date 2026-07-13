const VideoGrid = ({ children }) => (
  <div className="grid grid-cols-1 justify-items-center gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
    {children}
  </div>
);

export default VideoGrid;
