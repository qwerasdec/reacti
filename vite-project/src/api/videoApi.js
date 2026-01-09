// 模拟视频列表接口
export const getVideoList = (category = "首页") => {
  const mockData = {
    首页: [
      { id: 1, title: "《崩坏3》动画短片", play: "178.5万", danmu: "9.5万" },
      { id: 2, title: "[散人]国产民俗恐怖", play: "105.9万", danmu: "4.7万" },
      { id: 3, title: "我在废土学造船", play: "117.6万", danmu: "4979" },
      { id: 4, title: "一开始我以为他是作家", play: "299.2万", danmu: "3414" },
    ],
    动画: [
      { id: 5, title: "动画番剧1", play: "100万", danmu: "1万" },
      { id: 6, title: "动画番剧2", play: "200万", danmu: "2万" },
    ],
    番剧: [{ id: 7, title: "新番推荐", play: "300万", danmu: "5万" }],
    国创: [{ id: 8, title: "国产动画精选", play: "250万", danmu: "3万" }],
  };
  return new Promise(resolve => setTimeout(() => resolve(mockData[category] || mockData.首页), 300));
};