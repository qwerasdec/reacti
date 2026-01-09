import { useState, useEffect } from 'react';

// ========== 1. 模拟数据库模型（对应题干/选项表） ==========
// 题干模型（id、题干、解析、是否收藏）
const questionDB = [
  { id: 1, content: "1. 一台计算机有30个终端用户同时使用C语言系统，则该计算机使用的操作系统是？", analysis: "分时操作系统支持多用户并发", isCollected: false },
  { id: 2, content: "2. React中声明式导航的核心组件是？", analysis: "Link组件用于声明式导航", isCollected: false },
  { id: 3, content: "3. localStorage存储的数据类型是？", analysis: "仅能存储字符串类型", isCollected: false }
];

// 选项模型（id、选项内容、关联题干id、是否为答案）
const optionDB = [
  // 第1题选项
  { id: 1, content: "A、实时操作系统", questionId: 1, isAnswer: false },
  { id: 2, content: "B、嵌入式操作系统", questionId: 1, isAnswer: false },
  { id: 3, content: "C、分时操作系统", questionId: 1, isAnswer: true },
  { id: 4, content: "D、分布式操作系统", questionId: 1, isAnswer: false },
  // 第2题选项
  { id: 5, content: "A、Router", questionId: 2, isAnswer: false },
  { id: 6, content: "B、Link", questionId: 2, isAnswer: true },
  { id: 7, content: "C、Route", questionId: 2, isAnswer: false },
  { id: 8, content: "D、Switch", questionId: 2, isAnswer: false },
  // 第3题选项
  { id: 9, content: "A、对象", questionId: 3, isAnswer: false },
  { id: 10, content: "B、字符串", questionId: 3, isAnswer: true },
  { id: 11, content: "C、数字", questionId: 3, isAnswer: false },
  { id: 12, content: "D、布尔值", questionId: 3, isAnswer: false }
];

// ========== 2. 模拟后端接口（带分页，一页1条） ==========
/**
 * 模拟题目列表接口
 * @param {number} page - 当前页码（对应题干id）
 * @returns {object} 接口返回数据
 */
const getQuestionListAPI = (page = 1) => {
  return new Promise((resolve) => {
    // 模拟异步接口延迟
    setTimeout(() => {
      const currentQuestion = questionDB.find(q => q.id === page) || null;
      const currentOptions = optionDB.filter(opt => opt.questionId === page) || [];
      resolve({
        code: 200,
        msg: "success",
        data: {
          question: currentQuestion,
          options: currentOptions,
          total: questionDB.length, // 总题数
          currentPage: page
        }
      });
    }, 100);
  });
};

// ========== 3. 核心React组件（所有功能实现） ==========
function ExamSystem() {
  // 核心状态
  const [currentQuestion, setCurrentQuestion] = useState(null); // 当前题干
  const [currentOptions, setCurrentOptions] = useState([]);     // 当前选项
  const [currentPage, setCurrentPage] = useState(1);             // 当前页码
  const [totalPage, setTotalPage] = useState(0);                // 总页数
  const [errorQuestions, setErrorQuestions] = useState([]);      // 错误题id列表
  const [loading, setLoading] = useState(true);                 // 加载状态

  // ========== 4. 初始化：从缓存加载 + 请求接口 ==========
  useEffect(() => {
    // 1. 优先从本地缓存读取持久化数据
    const cachedData = localStorage.getItem('examSystemData');
    if (cachedData) {
      const { 
        question, options, page, total, errorIds 
      } = JSON.parse(cachedData);
      setCurrentQuestion(question);
      setCurrentOptions(options);
      setCurrentPage(page);
      setTotalPage(total);
      setErrorQuestions(errorIds);
      setLoading(false);
      return;
    }

    // 2. 缓存无数据，请求接口
    fetchQuestionData(1);
  }, []);

  // ========== 5. 持久化存储：状态变化自动缓存 ==========
  useEffect(() => {
    if (currentQuestion && totalPage) {
      const cacheData = {
        question: currentQuestion,
        options: currentOptions,
        page: currentPage,
        total: totalPage,
        errorIds: errorQuestions
      };
      localStorage.setItem('examSystemData', JSON.stringify(cacheData));
    }
  }, [currentQuestion, currentOptions, currentPage, totalPage, errorQuestions]);

  // ========== 6. 接口请求封装 ==========
  const fetchQuestionData = async (page) => {
    setLoading(true);
    try {
      const res = await getQuestionListAPI(page);
      if (res.code === 200) {
        setCurrentQuestion(res.data.question);
        setCurrentOptions(res.data.options);
        setCurrentPage(res.data.currentPage);
        setTotalPage(res.data.total);
      }
    } catch (err) {
      console.error("请求题目失败：", err);
    } finally {
      setLoading(false);
    }
  };

  // ========== 7. 分页功能：点击题号切换 ==========
  const handlePageClick = (page) => {
    if (page < 1 || page > totalPage) return;
    fetchQuestionData(page);
  };

  // ========== 8. 上一题/下一题切换 ==========
  const handlePrev = () => {
    if (currentPage > 1) fetchQuestionData(currentPage - 1);
  };
  const handleNext = () => {
    if (currentPage < totalPage) fetchQuestionData(currentPage + 1);
  };

  // ========== 9. 收藏/取消收藏功能 ==========
  const toggleCollect = () => {
    if (!currentQuestion) return;
    const updatedQuestion = {
      ...currentQuestion,
      isCollected: !currentQuestion.isCollected
    };
    setCurrentQuestion(updatedQuestion);
    // 同步更新数据库（模拟后端更新）
    const dbIndex = questionDB.findIndex(q => q.id === updatedQuestion.id);
    if (dbIndex > -1) {
      questionDB[dbIndex] = updatedQuestion;
    }
  };

  // ========== 10. 纠错功能：记录错误题 + 查看错误题号 ==========
  const handleErrorReport = () => {
    if (!currentQuestion) return;
    // 已记录过则不重复添加
    if (!errorQuestions.includes(currentQuestion.id)) {
      setErrorQuestions([...errorQuestions, currentQuestion.id]);
    }
    // 弹窗展示所有错误题号
    alert(`错误题题号：${errorQuestions.length > 0 ? [...errorQuestions, currentQuestion.id].join(', ') : currentQuestion.id}`);
  };

  if (loading) return <div>加载中...</div>;
  if (!currentQuestion) return <div>暂无题目数据</div>;

  return (
    <div>
      {/* 题干区域 */}
      <div>
        <h4>{currentQuestion.content}</h4>
        <p>解析：{currentQuestion.analysis}</p>
        
        {/* 选项列表 */}
        <div>
          {currentOptions.map(option => (
            <div key={option.id}>
              {option.content} {option.isAnswer ? '(正确答案)' : ''}
            </div>
          ))}
        </div>

        {/* 功能按钮：收藏 + 纠错 */}
        <button onClick={toggleCollect}>
          {currentQuestion.isCollected ? '取消收藏' : '收藏题干'}
        </button>
        <button onClick={handleErrorReport}>纠错（查看错误题号）</button>
      </div>

      {/* 分页区域：题号 + 上下题 */}
      <div style={{ marginTop: '20px' }}>
        {/* 题号按钮（分页） */}
        {Array.from({ length: totalPage }).map((_, idx) => {
          const pageNum = idx + 1;
          return (
            <button 
              key={pageNum}
              onClick={() => handlePageClick(pageNum)}
              style={{ margin: '0 5px' }}
            >
              {pageNum}
            </button>
          );
        })}

        {/* 上一题/下一题 */}
        <button onClick={handlePrev} disabled={currentPage === 1}>
          上一题
        </button>
        <button onClick={handleNext} disabled={currentPage === totalPage}>
          下一题
        </button>
      </div>
    </div>
  );
}

export default ExamSystem;