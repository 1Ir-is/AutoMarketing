import { useState, useEffect } from "react";

// Hook để quản lý kết nối với các nền tảng mạng xã hội
export const useSocialMediaConnections = () => {
  const [connections, setConnections] = useState({
    facebook: {
      connected: true,
      accessToken: "mock_fb_token_123",
      pages: [
        { id: "1", name: "My Business Page", category: "Business" },
        { id: "2", name: "Personal Profile", category: "Personal" },
      ],
      lastSync: new Date().toISOString(),
    },
    instagram: {
      connected: true,
      accessToken: "mock_ig_token_456",
      accounts: [
        { id: "1", username: "@mybusiness", followers: 15420 },
        { id: "2", username: "@personal", followers: 892 },
      ],
      lastSync: new Date().toISOString(),
    },
    linkedin: {
      connected: true,
      accessToken: "mock_li_token_789",
      pages: [{ id: "1", name: "Company Page", followers: 2340 }],
      lastSync: new Date().toISOString(),
    },
    twitter: {
      connected: false,
      accessToken: null,
      accounts: [],
      lastSync: null,
    },
    tiktok: {
      connected: false,
      accessToken: null,
      accounts: [],
      lastSync: null,
    },
  });

  // Simulate API calls
  const connectPlatform = async (platformId) => {
    // Mock OAuth flow
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setConnections((prev) => ({
      ...prev,
      [platformId]: {
        ...prev[platformId],
        connected: true,
        accessToken: `mock_${platformId}_token_${Date.now()}`,
        lastSync: new Date().toISOString(),
      },
    }));

    return {
      success: true,
      message: `Đã kết nối thành công với ${platformId}`,
    };
  };

  const disconnectPlatform = async (platformId) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setConnections((prev) => ({
      ...prev,
      [platformId]: {
        ...prev[platformId],
        connected: false,
        accessToken: null,
        lastSync: null,
      },
    }));

    return { success: true, message: `Đã ngắt kết nối với ${platformId}` };
  };

  // Mock publish function
  const publishToPllatform = async (platformId, content, settings = {}) => {
    if (!connections[platformId]?.connected) {
      throw new Error(`Chưa kết nối với ${platformId}`);
    }

    // Simulate API call
    await new Promise((resolve) =>
      setTimeout(resolve, Math.random() * 3000 + 1000)
    );

    // Simulate 95% success rate
    const success = Math.random() > 0.05;

    if (!success) {
      throw new Error(
        `Lỗi khi đăng bài lên ${platformId}: API rate limit exceeded`
      );
    }

    // Mock post data
    const postData = {
      id: `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      platform: platformId,
      content: content.content,
      hashtags: content.hashtags,
      publishedAt: new Date().toISOString(),
      status: settings.scheduleType === "draft" ? "draft" : "published",
      scheduledFor: settings.scheduledTime || null,
      engagement: {
        likes: 0,
        comments: 0,
        shares: 0,
        views: 0,
      },
      url: `https://${platformId}.com/posts/${Math.random()
        .toString(36)
        .substr(2, 9)}`,
    };

    return postData;
  };

  return {
    connections,
    connectPlatform,
    disconnectPlatform,
    publishToPllatform,
  };
};

// Mock social media statistics
export const useSocialMediaStats = () => {
  const [stats, setStats] = useState({
    totalPosts: 127,
    totalReach: 45230,
    totalEngagement: 3420,
    topPerformingPosts: [
      {
        id: "1",
        platform: "facebook",
        content: "Khuyến mãi đặc biệt cuối tuần...",
        engagement: 245,
        reach: 2340,
        publishedAt: "2025-08-07T10:30:00Z",
      },
      {
        id: "2",
        platform: "instagram",
        content: "Sản phẩm mới nhất của chúng tôi...",
        engagement: 189,
        reach: 1890,
        publishedAt: "2025-08-06T15:45:00Z",
      },
    ],
    platformStats: {
      facebook: { posts: 45, reach: 18420, engagement: 1240 },
      instagram: { posts: 52, reach: 15230, engagement: 1580 },
      linkedin: { posts: 30, reach: 11580, engagement: 600 },
    },
  });

  const updateStats = (newPostData) => {
    setStats((prev) => ({
      ...prev,
      totalPosts: prev.totalPosts + 1,
      totalReach: prev.totalReach + (newPostData.estimatedReach || 0),
      platformStats: {
        ...prev.platformStats,
        [newPostData.platform]: {
          ...prev.platformStats[newPostData.platform],
          posts: prev.platformStats[newPostData.platform].posts + 1,
        },
      },
    }));
  };

  return {
    stats,
    updateStats,
  };
};
