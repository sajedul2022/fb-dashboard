 

interface PostProps {
  username: string;
  content: string;
  image?: string;
}

const PostCard: React.FC<PostProps> = ({ username, content, image }) => {
  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h2 className="font-bold">{username}</h2>
      <p className="my-2">{content}</p>
      {image && <img src={image} alt="" className="rounded mt-2" />}
    </div>
  );
};

export default PostCard;
