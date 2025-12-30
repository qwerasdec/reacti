// 模拟删除回复接口
const mockDeleteReplyApi = (messageId, replyId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ code: 200, msg: '删除成功' });
    }, 300);
  });
};

function ReplyItem({ reply, messageId, deleteReply }) {
  const handleDeleteReply = async () => {
    await mockDeleteReplyApi(messageId, reply.id);
    deleteReply(messageId, reply.id);
  };

  return (
    <div style={{ marginLeft: '30px', borderLeft: '2px solid #ccc', paddingLeft: '10px', margin: '10px 0' }}>
      <div>• {reply.username}</div>
      <div>{reply.content}</div>
      <div style={{ fontSize: '12px', color: '#999' }}>{reply.time}</div>
      <button onClick={handleDeleteReply} style={{ fontSize: '12px', marginRight: '5px' }}>删除</button>
    </div>
  );
}
export default ReplyItem;
