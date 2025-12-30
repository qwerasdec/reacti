function Header({ currentUser }) {
  return (
    <div style={{ padding: '10px', margin: '10px 0' }}>
      <h2>留言板</h2>
      <div>用户名：{currentUser}</div>
    </div>
  );
}

export default Header;