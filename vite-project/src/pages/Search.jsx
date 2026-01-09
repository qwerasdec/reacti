import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addHistory, clearHistory, moveToTop } from '../store/searchSlice';

const Search = () => {
  const [inputVal, setInputVal] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchHistory = useSelector(state => state.search.history);

  // 搜索操作
  const handleSearch = () => {
    if (inputVal.trim()) {
      dispatch(addHistory(inputVal.trim()));
      setInputVal("");
    }
  };

  // JSX渲染
  return (
    <div>
      {/* 搜索框 */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          style={{ padding: '6px', width: '200px' }}
          placeholder="输入搜索内容"
        />
        <button onClick={handleSearch} style={{ marginLeft: '8px' }}>搜索</button>
        <button onClick={() => navigate("/")} style={{ marginLeft: '8px' }}>返回首页</button>
      </div>

      {/* 搜索历史 */}
      <div>
        <h4 style={{ margin: '10px 0' }}>搜索历史</h4>
        {searchHistory.length > 0 ? (
          <div>
            {searchHistory.map((item, index) => (
              <div
                key={index}
                style={{ margin: '5px 0', cursor: 'pointer' }}
                onClick={() => {
                  dispatch(moveToTop(item));
                  setInputVal(item);
                }}
              >
                {item}
              </div>
            ))}
            <button onClick={() => dispatch(clearHistory())} style={{ marginTop: '10px' }}>
              清空历史
            </button>
          </div>
        ) : (
          <div style={{ color: '#999' }}>暂无搜索历史</div>
        )}
      </div>
    </div>
  );
};

export default Search;