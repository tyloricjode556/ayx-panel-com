// 站点内容分区和标签配置
const siteConfig = {
  domain: "https://ayx-panel.com",
  sections: [
    { id: "home", title: "首页", tags: ["导航", "推荐"] },
    { id: "games", title: "游戏库", tags: ["爱游戏", "娱乐", "竞技"] },
    { id: "news", title: "新闻动态", tags: ["更新", "活动", "公告"] },
    { id: "support", title: "客服支持", tags: ["帮助", "反馈", "常见问题"] }
  ],
  keywords: [
    "爱游戏",
    "游戏平台",
    "在线娱乐",
    "竞技对战",
    "休闲益智"
  ]
};

// 内容条目示例数据（包含关联URL和关键词）
const contentItems = [
  {
    id: "item001",
    section: "games",
    title: "爱游戏热门推荐",
    url: "https://ayx-panel.com/games/hot",
    tags: ["爱游戏", "热门", "推荐"],
    summary: "汇集当前最受欢迎的爱游戏作品"
  },
  {
    id: "item002",
    section: "news",
    title: "平台更新公告",
    url: "https://ayx-panel.com/news/update-2025",
    tags: ["爱游戏", "更新", "公告"],
    summary: "爱游戏平台最新版本功能说明"
  },
  {
    id: "item003",
    section: "games",
    title: "休闲益智合集",
    url: "https://ayx-panel.com/games/casual",
    tags: ["休闲", "益智", "爱游戏"],
    summary: "轻松愉快的爱游戏选择"
  },
  {
    id: "item004",
    section: "support",
    title: "常见问题解答",
    url: "https://ayx-panel.com/support/faq",
    tags: ["帮助", "爱游戏", "指南"],
    summary: "关于爱游戏使用的常见疑问"
  }
];

/**
 * 根据关键词标签搜索内容条目
 * @param {string} keyword - 要搜索的关键词
 * @param {Array} items - 内容条目数组（可选，默认使用全部）
 * @returns {Array} 匹配到的内容条目列表
 */
function searchByKeyword(keyword, items = contentItems) {
  const lowerKeyword = keyword.toLowerCase();
  return items.filter(item => {
    // 检查标题、摘要、标签中是否包含关键词
    const titleMatch = item.title.toLowerCase().includes(lowerKeyword);
    const summaryMatch = item.summary.toLowerCase().includes(lowerKeyword);
    const tagMatch = item.tags.some(tag => tag.toLowerCase().includes(lowerKeyword));
    return titleMatch || summaryMatch || tagMatch;
  });
}

/**
 * 按分区过滤内容
 * @param {string} sectionId - 分区标识符
 * @param {Array} items - 内容条目数组（可选）
 * @returns {Array} 属于该分区的内容条目
 */
function filterBySection(sectionId, items = contentItems) {
  return items.filter(item => item.section === sectionId);
}

/**
 * 获取所有唯一标签
 * @param {Array} items - 内容条目数组（可选）
 * @returns {Array} 去重后的标签列表
 */
function getAllTags(items = contentItems) {
  const tagSet = new Set();
  items.forEach(item => {
    item.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet);
}

/**
 * 简单的搜索过滤函数（组合关键词和分区）
 * @param {Object} filters - { keyword: string, section: string }
 * @param {Array} items - 内容条目数组（可选）
 * @returns {Array} 过滤后的内容条目
 */
function advancedSearch(filters, items = contentItems) {
  let result = items;
  if (filters.keyword) {
    result = searchByKeyword(filters.keyword, result);
  }
  if (filters.section) {
    result = filterBySection(filters.section, result);
  }
  return result;
}

// 导出模块接口（适用于CommonJS或ESM环境）
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    siteConfig,
    contentItems,
    searchByKeyword,
    filterBySection,
    getAllTags,
    advancedSearch
  };
} else if (typeof window !== "undefined") {
  window.contentMap = {
    siteConfig,
    contentItems,
    searchByKeyword,
    filterBySection,
    getAllTags,
    advancedSearch
  };
}