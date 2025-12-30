import { useState, useEffect } from 'react';

export default function Quiz({ username, questions, setIsLogin }) {
  // 答题状态
  const [currentQuesIndex, setCurrentQuesIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [isCounting, setIsCounting] = useState(false);
  const [countdown, setCountdown] = useState(3);

  // 倒计时逻辑
  useEffect(() => {
    let timer;
    if (isCounting && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (isCounting && countdown === 0) {
      // 倒计时结束，切换下一题
      setIsCounting(false);
      setCountdown(3);
      setCurrentQuesIndex(prev => prev + 1);
      setSelectedAnswer('');
    }
    return () => clearTimeout(timer);
  }, [isCounting, countdown]);

  // 提交答案
  const handleSubmit = () => {
    const currentQues = questions[currentQuesIndex];
    // 统计对错
    if (selectedAnswer === currentQues.correctAnswer) {
      setCorrectCount(prev => prev + 1);
    } else {
      setWrongCount(prev => prev + 1);
    }
    // 启动倒计时
    setIsCounting(true);
  };

  // 重新答题
  const handleRestart = () => {
    setCurrentQuesIndex(0);
    setCorrectCount(0);
    setWrongCount(0);
    setSelectedAnswer('');
  };

  // 退出登录
  const handleLogout = () => {
    setIsLogin(false);
  };

  const currentQues = questions[currentQuesIndex];
  const isLastQues = currentQuesIndex === questions.length - 1;

  return (
    <div>
      <div>
        用户名: {username}
        <button onClick={handleLogout}>退出</button>
      </div>

      {currentQuesIndex < questions.length ? (
        // 显示题目
        <div>
          <h3>{currentQues.title}</h3>
          {currentQues.options.map((opt, idx) => (
            <div key={idx}>
              <input
                type="radio"
                name="answer"
                value={opt}
                checked={selectedAnswer === opt}
                onChange={(e) => setSelectedAnswer(e.target.value)}
                disabled={isCounting}
              />
              <label>{opt}</label>
            </div>
          ))}
          
          {isCounting ? (
            <p>即将进入下一题: {countdown}s</p>
          ) : (
            <button onClick={handleSubmit} disabled={!selectedAnswer}>
              提交答案
            </button>
          )}

          <p>
            共有 {questions.length}/{currentQuesIndex + 1} 道题,
            答对: {correctCount} 答错: {wrongCount}
          </p>
        </div>
      ) : (
        // 答题完成
        <div>
          <h3>答题完成!</h3>
          <p>总题数: {questions.length}</p>
          <p>答对: {correctCount}</p>
          <p>答错: {wrongCount}</p>
          <button onClick={handleRestart}>重新答题</button>
        </div>
      )}
    </div>
  );
}