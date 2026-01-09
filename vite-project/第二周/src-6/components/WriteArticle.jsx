import { useState, useEffect } from 'react';
const LocalData = {
  getCollections: () => {
    const data = localStorage.getItem('collections');
    return data ? JSON.parse(data) : [{ id: 1, name: '默认文集' }];
  },
  saveCollections: (cols) => {
    localStorage.setItem('collections', JSON.stringify(cols));
  },
  getArticles: (colId) => {
    const data = localStorage.getItem('articles');
    const allArticles = data ? JSON.parse(data) : [];
    return allArticles.filter(art => art.collectionId === colId);
  },
  saveArticle: (art) => {
    const data = localStorage.getItem('articles');
    const allArticles = data ? JSON.parse(data) : [];
    if (art.id) {
     
      const newArticles = allArticles.map(a => a.id === art.id ? art : a);
      localStorage.setItem('articles', JSON.stringify(newArticles));
      return art;
    } else {
      const newArt = { ...art, id: Date.now() }; 
      allArticles.push(newArt);
      localStorage.setItem('articles', JSON.stringify(allArticles));
      return newArt;
    }
  },
  deleteCollection: (colId) => {
    let cols = LocalData.getCollections().filter(c => c.id !== colId);
    LocalData.saveCollections(cols);
    const arts = JSON.parse(localStorage.getItem('articles') || '[]');
    const newArts = arts.filter(a => a.collectionId !== colId);
    localStorage.setItem('articles', JSON.stringify(newArts));
  },
  deleteArticle: (artId) => {
    const arts = JSON.parse(localStorage.getItem('articles') || '[]');
    const newArts = arts.filter(a => a.id !== artId);
    localStorage.setItem('articles', JSON.stringify(newArts));
  },
  getArticle: (artId) => {
    const arts = JSON.parse(localStorage.getItem('articles') || '[]');
    return arts.find(a => a.id === artId) || { title: '', content: '' };
  }
};
const WriteArticle = () => {
  const [collections, setCollections] = useState([]);
  const [articles, setArticles] = useState([]);
  const [activeCol, setActiveCol] = useState(null);
  const [activeArt, setActiveArt] = useState(null);
  const [showColForm, setShowColForm] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [artForm, setArtForm] = useState({ title: '', content: '' });
  useEffect(() => {
    const cols = LocalData.getCollections();
    setCollections(cols);
    if (cols.length > 0) {
      setActiveCol(cols[0]);
      setArticles(LocalData.getArticles(cols[0].id));
    }
  }, []);
  useEffect(() => {
    if (activeCol) {
      setArticles(LocalData.getArticles(activeCol.id));
      setActiveArt(null);
      setArtForm({ title: '', content: '' });
    }
  }, [activeCol]);
  useEffect(() => {
    if (activeArt) {
      setArtForm(LocalData.getArticle(activeArt.id));
    } else {
      setArtForm({ title: '', content: '' });
    }
  }, [activeArt]);
  const addCollection = () => {
    if (!newColName.trim()) return alert('文集名称不能为空');
    const newCol = { id: Date.now(), name: newColName.trim() };
    const newCols = [...collections, newCol];
    LocalData.saveCollections(newCols);
    setCollections(newCols);
    setNewColName('');
    setShowColForm(false);
  };
  const deleteCollection = (colId) => {
    if (!confirm('确定删除该文集吗？')) return;
    LocalData.deleteCollection(colId);
    const newCols = collections.filter(c => c.id !== colId);
    setCollections(newCols);
    setActiveCol(newCols.length > 0 ? newCols[0] : null);
  };
  const saveArticle = () => {
    if (!activeCol) return alert('请先选择文集');
    if (!artForm.title.trim()) return alert('文章标题不能为空');
    
    const artData = {
      ...artForm,
      collectionId: activeCol.id,
      id: activeArt ? activeArt.id : null
    };
    const savedArt = LocalData.saveArticle(artData);
    if (activeArt) {
      setArticles(articles.map(a => a.id === savedArt.id ? savedArt : a));
    } else {
      setArticles([...articles, savedArt]);
      setActiveArt(savedArt);
    }
    alert(activeArt ? '文章修改成功！' : '文章发布成功！');
  };
  const deleteArticle = (artId) => {
    if (!confirm('确定删除该文章吗？')) return;
    LocalData.deleteArticle(artId);
    setArticles(articles.filter(a => a.id !== artId));
    if (activeArt?.id === artId) {
      setActiveArt(null);
      setArtForm({ title: '', content: '' });
    }
  };
  const createArticle = () => {
    setActiveArt(null);
    setArtForm({ title: '', content: '' });
  };
  return (
    <div style={{ display: 'flex', height: '100vh', boxSizing: 'border-box' }}>

      <div style={{ width: '280px', background: '#f5f5f5', padding: '15px', borderRight: '1px solid #eee' }}>
        <button 
          onClick={() => setShowColForm(!showColForm)}
          style={{ width: '100%', padding: '8px', marginBottom: '15px', border: '1px solid #4096ff', background: '#fff', color: '#4096ff', borderRadius: '4px', cursor: 'pointer' }}
        >
          新建文集
        </button>
        {showColForm && (
          <div style={{ marginBottom: '15px', display: 'flex', gap: '8px' }}>
            <input
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
              placeholder="输入文集名称"
              style={{ flex: 1, padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <button onClick={addCollection} style={{ padding: '8px 15px', background: '#4096ff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>确定</button>
          </div>
        )}
        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ margin: '0 0 10px 0' }}>文集列表</h4>
          {collections.map(col => (
            <div 
              key={col.id}
              style={{ 
                padding: '10px', 
                marginBottom: '5px',
                background: activeCol?.id === col.id ? '#4096ff' : '#fff',
                color: activeCol?.id === col.id ? '#fff' : '#333',
                borderRadius: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer'
              }}
              onClick={() => setActiveCol(col)}>
              <span>{col.name}</span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  deleteCollection(col.id);}}
                style={{ background: 'transparent', border: 'none', color: activeCol?.id === col.id ? '#fff' : '#999', cursor: 'pointer' }}>×</button>
            </div>
          ))}
        </div>
        {activeCol && (
          <div>
            <button 
              onClick={createArticle}
              style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #4096ff', background: '#fff', color: '#4096ff', borderRadius: '4px', cursor: 'pointer' }}
            >
              新建文章
            </button>
            <h4 style={{ margin: '0 0 10px 0' }}>文章列表</h4>
            {articles.length === 0 ? (
              <div style={{ color: '#999' }}>暂无文章，点击"新建文章"创建</div>
            ) : (
              articles.map(art => (
                <div 
                  key={art.id}
                  style={{ 
                    padding: '10px', 
                    marginBottom: '5px',
                    background: activeArt?.id === art.id ? '#4096ff' : '#fff',
                    color: activeArt?.id === art.id ? '#fff' : '#333',
                    borderRadius: '4px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}
                  onClick={() => setActiveArt(art)}>
                  <span>{art.title}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteArticle(art.id);
                    }}
                    style={{ background: 'transparent', border: 'none', color: activeArt?.id === art.id ? '#fff' : '#999', cursor: 'pointer' }}
                  >×</button></div>)))}</div>
        )}
      </div>

      <div style={{ flex: 1, padding: '20px', overflow: 'auto' }}>
        {!activeCol ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#999' }}>
            请先选择左侧文集
          </div>
        ) : (
          <>
            <input
              value={artForm.title}
              onChange={(e) => setArtForm({ ...artForm, title: e.target.value })}
              placeholder="请输入文章标题"
              style={{ width: '100%', fontSize: '20px', padding: '10px', border: '1px solid #eee', borderRadius: '4px', marginBottom: '15px', boxSizing: 'border-box' }}
            />
            <textarea
              value={artForm.content}
              onChange={(e) => setArtForm({ ...artForm, content: e.target.value })}
              placeholder="请输入文章内容"
              style={{ width: '100%', height: 'calc(100vh - 150px)', padding: '10px', border: '1px solid #eee', borderRadius: '4px', fontSize: '14px', lineHeight: '1.5', boxSizing: 'border-box', resize: 'none' }}
            />
            <button 
              onClick={saveArticle}
              style={{ marginTop: '15px', padding: '10px 20px', background: '#4096ff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              {activeArt ? '保存修改' : '发布文章'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default WriteArticle;