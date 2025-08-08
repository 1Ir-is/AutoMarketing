import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Target,
  TrendingUp,
  Plus,
  Folder,
  Wand2,
  BarChart3,
  Settings,
  Play,
  MoreHorizontal,
  Edit3,
  Trash2,
  Eye,
  Send,
} from "lucide-react";
import AITopicGenerator from "../../components/AITopicGenerator";
import AIContentGenerator from "../../components/AIContentGenerator";
import SocialMediaPublisher from "../../components/SocialMediaPublisher";

const WorkspaceDetailPage = () => {
  const { workspaceId } = useParams();
  const [activeTab, setActiveTab] = useState("overview");
  const [showTopicGenerator, setShowTopicGenerator] = useState(false);
  const [newlyCreatedTopics, setNewlyCreatedTopics] = useState([]);
  const [showContentGenerator, setShowContentGenerator] = useState(false);
  const [selectedTopicForContent, setSelectedTopicForContent] = useState(null);
  const [showPublisher, setShowPublisher] = useState(false);
  const [publishableContent, setPublishableContent] = useState([]);

  // Mock data - trong thực tế sẽ lấy từ API dựa trên workspaceId
  const initialWorkspace = {
    id: parseInt(workspaceId),
    name: "Summer Sale Campaign",
    description: "Chiến dịch khuyến mãi mùa hè 2024",
    template: "ecommerce",
    status: "active",
    createdAt: "2024-08-01",
    budget: 50000000,
    duration: "3 tháng",
    goals: ["Tăng doanh số bán hàng", "Nâng cao nhận diện thương hiệu"],
    channels: ["facebook", "instagram", "email", "google"],
    campaigns: [
      {
        id: 1,
        name: "Summer Sale Week 1",
        description: "Tuần lễ khuyến mãi đầu tiên",
        status: "active",
        startDate: "2024-08-01",
        endDate: "2024-08-07",
        budget: 15000000,
        platforms: ["Facebook", "Instagram"],
        topics: 5,
        content: 12,
        performance: { reach: 125000, engagement: 8500, conversions: 450 },
        topicsList: [
          {
            id: 1,
            title: "Top 10 sản phẩm hot nhất mùa hè",
            description:
              "Giới thiệu những sản phẩm bán chạy và được yêu thích nhất trong mùa hè này",
            campaignId: 1,
            status: "active",
            posts: 5,
            pendingPosts: 2,
            aiGenerated: true,
            createdAt: "2024-08-01",
          },
          {
            id: 2,
            title: "Tips chọn outfit mùa hè",
            description:
              "Hướng dẫn phối đồ thời trang phù hợp với thời tiết nóng bức",
            campaignId: 1,
            status: "active",
            posts: 3,
            pendingPosts: 1,
            aiGenerated: false,
            createdAt: "2024-08-02",
          },
        ],
      },
      {
        id: 2,
        name: "Flash Sale Weekend",
        description: "Sale cuối tuần với giảm giá sốc",
        status: "draft",
        startDate: "2024-08-10",
        endDate: "2024-08-11",
        budget: 8000000,
        platforms: ["Facebook", "Instagram", "Google Ads"],
        topics: 3,
        content: 6,
        performance: { reach: 0, engagement: 0, conversions: 0 },
        topicsList: [
          {
            id: 3,
            title: "Flash Sale 24h - Giảm giá sốc",
            description:
              "Thông báo về chương trình flash sale với mức giảm giá không thể bỏ lỡ",
            campaignId: 2,
            status: "draft",
            posts: 0,
            pendingPosts: 3,
            aiGenerated: true,
            createdAt: "2024-08-03",
          },
        ],
      },
      {
        id: 3,
        name: "Back to School",
        description: "Chiến dịch mùa khai học",
        status: "completed",
        startDate: "2024-07-15",
        endDate: "2024-07-31",
        budget: 20000000,
        platforms: ["Facebook", "Instagram", "YouTube"],
        topics: 8,
        content: 25,
        performance: { reach: 280000, engagement: 15200, conversions: 820 },
        topicsList: [
          {
            id: 4,
            title: "Checklist chuẩn bị cho năm học mới",
            description:
              "Danh sách đầy đủ những vật dụng cần thiết cho học sinh",
            campaignId: 3,
            status: "completed",
            posts: 8,
            pendingPosts: 0,
            aiGenerated: true,
            createdAt: "2024-07-15",
          },
        ],
      },
    ],
  };

  // State quản lý workspace data
  const [workspace, setWorkspace] = useState(initialWorkspace);

  const stats = [
    {
      label: "Tổng chiến dịch",
      value: workspace.campaigns.length,
      color: "blue",
      icon: <Target size={24} />,
    },
    {
      label: "Đang chạy",
      value: workspace.campaigns.filter((c) => c.status === "active").length,
      color: "green",
      icon: <Play size={24} />,
    },
    {
      label: "Tổng topics",
      value: workspace.campaigns.reduce((sum, c) => sum + c.topics, 0),
      color: "purple",
      icon: <Folder size={24} />,
    },
    {
      label: "Tổng content",
      value: workspace.campaigns.reduce((sum, c) => sum + c.content, 0),
      color: "orange",
      icon: <BarChart3 size={24} />,
    },
  ];

  const quickActions = [
    {
      title: "Tạo Campaign mới",
      description: "Tạo chiến dịch marketing mới cho workspace",
      icon: <Target size={24} />,
      color: "from-blue-600 to-blue-700",
      action: "create-campaign",
    },
    {
      title:
        newlyCreatedTopics.length > 0
          ? "Generate lại Topics"
          : "Tạo Topics đầu tiên",
      description: "AI tạo ra các chủ đề cho campaigns",
      icon: <Wand2 size={24} />,
      color: "from-purple-600 to-purple-700",
      action: "generate-topics",
    },
    {
      title: "Xem Analytics",
      description: "Phân tích hiệu suất các chiến dịch",
      icon: <BarChart3 size={24} />,
      color: "from-green-600 to-green-700",
      action: "view-analytics",
    },
    {
      title: "Cài đặt Workspace",
      description: "Quản lý thông tin và cấu hình",
      icon: <Settings size={24} />,
      color: "from-gray-600 to-gray-700",
      action: "settings",
    },
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: "bg-green-100 text-green-800", text: "Đang chạy" },
      draft: { color: "bg-yellow-100 text-yellow-800", text: "Nháp" },
      completed: { color: "bg-gray-100 text-gray-800", text: "Hoàn thành" },
      paused: { color: "bg-red-100 text-red-800", text: "Tạm dừng" },
    };

    const config = statusConfig[status] || statusConfig.draft;
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}
      >
        {config.text}
      </span>
    );
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case "create-campaign":
        // Navigate to create campaign page
        window.location.href = `/dashboard/campaigns/create?workspace=${workspaceId}`;
        break;
      case "generate-topics":
        // Show AI Topic Generator modal
        setShowTopicGenerator(true);
        break;
      case "view-analytics":
        // Navigate to analytics page
        window.location.href = `/dashboard/analytics?workspace=${workspaceId}`;
        break;
      case "settings":
        // Open settings modal or page
        alert("Tính năng đang phát triển");
        break;
      default:
        break;
    }
  };

  const handleTopicGenerated = async (newTopics) => {
    // Cập nhật topics vào campaigns tương ứng
    console.log("Topics được tạo:", newTopics);

    const createdTopicIds = [];

    // Cập nhật workspace với topics mới
    setWorkspace((prevWorkspace) => {
      const updatedWorkspace = { ...prevWorkspace };

      // Thêm topics mới vào campaign tương ứng
      newTopics.forEach((topic) => {
        const campaignIndex = updatedWorkspace.campaigns.findIndex(
          (c) => c.id === topic.campaignId
        );
        if (campaignIndex !== -1) {
          // Khởi tạo topicsList nếu chưa có
          if (!updatedWorkspace.campaigns[campaignIndex].topicsList) {
            updatedWorkspace.campaigns[campaignIndex].topicsList = [];
          }

          // Tạo ID duy nhất cho topic mới
          const newTopicId = Date.now() + Math.random();
          createdTopicIds.push(newTopicId);

          // Thêm topic mới với ID duy nhất
          const newTopic = {
            ...topic,
            id: newTopicId,
            status: "active",
            posts: 0,
            pendingPosts: 0,
            aiGenerated: true,
            createdAt: new Date().toISOString().split("T")[0],
            isNew: true, // Flag để đánh dấu topics mới
          };

          updatedWorkspace.campaigns[campaignIndex].topicsList.push(newTopic);
          // Cập nhật số lượng topics
          updatedWorkspace.campaigns[campaignIndex].topics += 1;
        }
      });

      return updatedWorkspace;
    });

    // Lưu danh sách topics mới tạo (sẽ hiển thị cho đến khi người dùng chủ động ẩn)
    setNewlyCreatedTopics(createdTopicIds);

    setShowTopicGenerator(false);
    // Chuyển sang tab topics để xem topics mới
    setActiveTab("topics");

    // Hiển thị thông báo success với react-hot-toast
    toast.success(`✅ Đã tạo thành công ${newTopics.length} topics mới!`, {
      duration: 3000,
      position: "top-center",
      style: {
        background: "linear-gradient(to right, #10b981, #059669)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        padding: "16px 24px",
      },
    });
  };

  // Danh sách campaigns để truyền vào AITopicGenerator
  const campaignsForGenerator = workspace.campaigns.map((campaign) => ({
    id: campaign.id,
    name: campaign.name,
    platforms: campaign.platforms,
  }));

  // Function để ẩn section AI topics
  const handleHideAITopics = () => {
    setNewlyCreatedTopics([]);
    toast.success("Đã ẩn section AI Topics!", {
      duration: 2000,
      style: {
        background: "#10B981",
        color: "white",
      },
    });
  };

  // Function để tự động tạo content cho topic
  const generateContentForTopic = async (selectedTopic) => {
    // Mock AI content generation với logic tương tự AIContentGenerator
    const contentTemplates = [
      {
        type: "promotional",
        template:
          "🔥 Đừng bỏ lỡ cơ hội! {topic_name} với ưu đãi lên đến {discount}%!\n\n✨ Chất lượng cao đảm bảo\n✨ Giá cả phải chăng\n✨ Hỗ trợ 24/7\n\n👉 Đặt hàng ngay!",
        priority: 1,
      },
      {
        type: "educational",
        template:
          "💡 Bạn có biết? {topic_name} có thể giúp bạn:\n\n📌 Tiết kiệm thời gian hiệu quả\n📌 Tăng năng suất làm việc\n📌 Cải thiện chất lượng cuộc sống\n\nHãy thử ngay và chia sẻ kết quả nhé! 💪\n\n👆 Đặt hàng ngay!",
        priority: 2,
      },
      {
        type: "social_proof",
        template:
          '🌟 Khách hàng nói gì về {topic_name}?\n\n💬 "Sản phẩm tuyệt vời, tôi rất hài lòng!"\n- Nguyễn Thị Lan\n\n🎯 Kết quả: Tăng 150% hiệu quả\n⭐ Đánh giá: 5/5 sao\n\n👆 Đặt hàng ngay!',
        priority: 3,
      },
    ];

    const mockContent = [];
    const contentCount = 3; // Tạo 3 content cho mỗi topic

    // Sắp xếp templates theo mức độ ưu tiên
    const sortedTemplates = contentTemplates.sort(
      (a, b) => a.priority - b.priority
    );

    for (let i = 0; i < contentCount; i++) {
      const templateIndex =
        i < sortedTemplates.length ? i : i % sortedTemplates.length;
      const template = sortedTemplates[templateIndex];

      const content = {
        id: Date.now() + i + Math.random(),
        type: template.type,
        topicId: selectedTopic.id,
        topicName: selectedTopic.title,
        platforms: ["Facebook", "Instagram"], // Mặc định
        content: template.template
          .replace(/{topic_name}/g, selectedTopic.title)
          .replace(/{discount}/g, Math.floor(Math.random() * 50) + 10),
        hashtags: [
          `#${selectedTopic.title.replace(/\s+/g, "")}`,
          "#Marketing",
          "#Sale",
          "#Quality",
          "#Vietnam",
        ],
        suggestedImages: [
          "product-showcase",
          "discount-banner",
          "lifestyle-shot",
        ],
        estimatedReach: Math.floor(Math.random() * 10000) + 1000,
        bestTimeToPost: "14:00 - 16:00",
        status: "generated",
        createdDate: new Date().toISOString(),
      };

      mockContent.push(content);
    }

    // Simulate AI processing time
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return mockContent;
  };

  // Function để chọn topic và mở modal tạo content
  const handleSelectTopicForContent = (topicId) => {
    // Tìm topic trong workspace
    let selectedTopic = null;
    workspace.campaigns.forEach((campaign) => {
      if (campaign.topicsList) {
        const topic = campaign.topicsList.find((t) => t.id === topicId);
        if (topic) {
          selectedTopic = topic;
        }
      }
    });

    if (selectedTopic) {
      setSelectedTopicForContent(selectedTopic);
      setShowContentGenerator(true);

      toast.success(
        `Mở AI Content Generator cho topic: ${selectedTopic.title}`,
        {
          duration: 3000,
          style: {
            background: "linear-gradient(to right, #3b82f6, #1d4ed8)",
            color: "white",
          },
        }
      );
    }
  };

  // Function để xử lý khi AI tạo content thành công
  const handleContentGenerated = (generatedContent) => {
    console.log("Content được tạo:", generatedContent);

    setShowContentGenerator(false);

    // Hiển thị thông báo thành công
    toast.success(
      `🎉 Đã tạo thành công ${generatedContent.length} nội dung cho topic "${selectedTopicForContent?.title}"!`,
      {
        duration: 6000,
        position: "top-center",
        style: {
          background: "linear-gradient(to right, #10b981, #059669)",
          color: "white",
          fontWeight: "bold",
          padding: "16px 24px",
        },
      }
    );

    // TODO: Lưu content vào database hoặc chuyển đến trang quản lý content
    // navigate(`/dashboard/content?topicId=${selectedTopicForContent.id}`);
  };

  // Function để xử lý khi publish thành công từ tab Publish
  const handlePublishSuccess = (publishResult) => {
    toast.success(
      `🎉 Đã publish thành công ${publishResult.publishedContent.length} nội dung lên ${publishResult.publishedPlatforms.length} nền tảng!`,
      {
        duration: 4000,
        position: "top-center",
        style: {
          background: "linear-gradient(to right, #10b981, #059669)",
          color: "white",
          fontWeight: "bold",
          padding: "16px 24px",
        },
      }
    );

    setShowPublisher(false);
    setPublishableContent([]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/dashboard/workspaces"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {workspace.name}
            </h1>
            <p className="text-gray-600">{workspace.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          {getStatusBadge(workspace.status)}
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreHorizontal size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stat.value}
                </p>
              </div>
              <div
                className={`w-12 h-12 bg-gradient-to-r ${
                  stat.color === "blue"
                    ? "from-blue-500 to-blue-600"
                    : stat.color === "green"
                    ? "from-green-500 to-green-600"
                    : stat.color === "purple"
                    ? "from-purple-500 to-purple-600"
                    : "from-orange-500 to-orange-600"
                } rounded-lg flex items-center justify-center text-white`}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          🚀 Hành động nhanh
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => handleQuickAction(action.action)}
              className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-all text-left group"
            >
              <div
                className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}
              >
                {action.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {action.title}
              </h3>
              <p className="text-sm text-gray-600">{action.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              {
                id: "overview",
                label: "Tổng quan",
                icon: <BarChart3 size={16} />,
              },
              {
                id: "campaigns",
                label: "Campaigns",
                icon: <Target size={16} />,
              },
              {
                id: "topics",
                label: "Topics",
                icon: <Folder size={16} />,
              },
              {
                id: "publish",
                label: "Publish",
                icon: <Send size={16} />,
              },
              {
                id: "analytics",
                label: "Phân tích",
                icon: <TrendingUp size={16} />,
              },
              {
                id: "settings",
                label: "Cài đặt",
                icon: <Settings size={16} />,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Thông tin workspace
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Template:</span>
                      <span className="font-medium">E-commerce Marketing</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ngân sách:</span>
                      <span className="font-medium">
                        {formatCurrency(workspace.budget)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Thời gian:</span>
                      <span className="font-medium">{workspace.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tạo ngày:</span>
                      <span className="font-medium">{workspace.createdAt}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Mục tiêu
                  </h3>
                  <div className="space-y-2">
                    {workspace.goals.map((goal, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">{goal}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "campaigns" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  Campaigns trong workspace
                </h3>
                <Link
                  to={`/dashboard/campaigns/create?workspace=${workspaceId}`}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all flex items-center"
                >
                  <Plus size={16} className="mr-2" />
                  Tạo campaign mới
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {workspace.campaigns.map((campaign) => (
                  <div
                    key={campaign.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">
                            {campaign.name}
                          </h4>
                          {getStatusBadge(campaign.status)}
                        </div>
                        <p className="text-gray-600 mb-4">
                          {campaign.description}
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Ngân sách:</span>
                            <p className="font-medium">
                              {formatCurrency(campaign.budget)}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-500">Topics:</span>
                            <p className="font-medium">{campaign.topics}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Content:</span>
                            <p className="font-medium">{campaign.content}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Platforms:</span>
                            <p className="font-medium">
                              {campaign.platforms.join(", ")}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2 ml-4">
                        <Link
                          to={`/dashboard/topics?campaign=${campaign.id}`}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Xem topics"
                        >
                          <Eye size={16} />
                        </Link>
                        <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                          <Edit3 size={16} />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {campaign.status === "active" && (
                      <div className="border-t border-gray-200 pt-4">
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div className="text-center">
                            <p className="text-gray-500">Reach</p>
                            <p className="text-lg font-semibold text-gray-900">
                              {campaign.performance.reach.toLocaleString()}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-gray-500">Engagement</p>
                            <p className="text-lg font-semibold text-gray-900">
                              {campaign.performance.engagement.toLocaleString()}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-gray-500">Conversions</p>
                            <p className="text-lg font-semibold text-gray-900">
                              {campaign.performance.conversions.toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "publish" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  🚀 Publish Content lên Mạng Xã Hội
                </h3>
                <button
                  onClick={() => {
                    // Get all available content from all campaigns
                    const allContent = workspace.campaigns.reduce(
                      (acc, campaign) => {
                        if (campaign.topicsList) {
                          campaign.topicsList.forEach((topic) => {
                            // Mock some content for each topic
                            for (let i = 0; i < topic.posts; i++) {
                              acc.push({
                                id: `${topic.id}_content_${i}`,
                                topicId: topic.id,
                                topicName: topic.title,
                                campaignName: campaign.name,
                                type: [
                                  "promotional",
                                  "educational",
                                  "social_proof",
                                ][i % 3],
                                content: `Nội dung mẫu cho topic "${
                                  topic.title
                                }" - Post ${
                                  i + 1
                                }.\n\n🔥 Khuyến mãi đặc biệt!\n✨ Chất lượng cao\n💯 Uy tín hàng đầu\n\n👉 Đặt hàng ngay!`,
                                hashtags: [
                                  `#${topic.title.replace(/\s+/g, "")}`,
                                  "#Marketing",
                                  "#Sale",
                                  "#Quality",
                                ],
                                platforms: ["Facebook", "Instagram"],
                                estimatedReach:
                                  Math.floor(Math.random() * 5000) + 1000,
                                bestTimeToPost: "14:00 - 16:00",
                                status: "ready",
                                createdDate: new Date().toISOString(),
                              });
                            }
                          });
                        }
                        return acc;
                      },
                      []
                    );

                    setPublishableContent(allContent);
                    setShowPublisher(true);
                  }}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2 rounded-lg font-medium hover:from-green-700 hover:to-green-800 transition-all flex items-center"
                >
                  <Send size={16} className="mr-2" />
                  Publish Content
                </button>
              </div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-blue-900">
                      Content Sẵn Sàng
                    </h4>
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Folder className="text-white" size={20} />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-blue-900 mb-2">
                    {workspace.campaigns.reduce(
                      (total, campaign) =>
                        total +
                        (campaign.topicsList?.reduce(
                          (topicTotal, topic) => topicTotal + topic.posts,
                          0
                        ) || 0),
                      0
                    )}
                  </div>
                  <p className="text-sm text-blue-700">
                    Nội dung đã tạo và sẵn sàng publish
                  </p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-green-900">Đã Publish</h4>
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                      <Send className="text-white" size={20} />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-green-900 mb-2">
                    24
                  </div>
                  <p className="text-sm text-green-700">
                    Bài đăng đã được publish thành công
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-purple-900">Tương Tác</h4>
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                      <TrendingUp className="text-white" size={20} />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-purple-900 mb-2">
                    1.2K
                  </div>
                  <p className="text-sm text-purple-700">
                    Lượt tương tác trong 30 ngày qua
                  </p>
                </div>
              </div>

              {/* Recent Published Content */}
              <div className="bg-white border border-gray-200 rounded-xl">
                <div className="p-6 border-b border-gray-200">
                  <h4 className="font-semibold text-gray-900">
                    Nội dung gần đây
                  </h4>
                </div>
                <div className="divide-y divide-gray-200">
                  {[
                    {
                      id: 1,
                      title: "Flash Sale Weekend - Khuyến mãi đặc biệt",
                      platform: "Facebook + Instagram",
                      status: "published",
                      publishedAt: "2 giờ trước",
                      engagement: { likes: 45, comments: 12, shares: 8 },
                    },
                    {
                      id: 2,
                      title: "Tips sử dụng sản phẩm hiệu quả",
                      platform: "LinkedIn",
                      status: "published",
                      publishedAt: "5 giờ trước",
                      engagement: { likes: 23, comments: 7, shares: 3 },
                    },
                    {
                      id: 3,
                      title: "Khách hàng đánh giá 5 sao",
                      platform: "Instagram",
                      status: "scheduled",
                      publishedAt: "Lên lịch 18:00 hôm nay",
                      engagement: { likes: 0, comments: 0, shares: 0 },
                    },
                  ].map((post) => (
                    <div
                      key={post.id}
                      className="p-6 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-900 mb-1">
                            {post.title}
                          </h5>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>📱 {post.platform}</span>
                            <span>⏰ {post.publishedAt}</span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                post.status === "published"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {post.status === "published"
                                ? "Đã đăng"
                                : "Đã lên lịch"}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <span>👍</span>
                            <span>{post.engagement.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span>💬</span>
                            <span>{post.engagement.comments}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span>🔄</span>
                            <span>{post.engagement.shares}</span>
                          </div>
                          <button className="text-blue-600 hover:text-blue-800">
                            <Eye size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 border-t border-gray-200 text-center">
                  <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                    Xem tất cả nội dung đã publish →
                  </button>
                </div>
              </div>

              {/* Platform Connection Status */}
              <div className="bg-white border border-gray-200 rounded-xl">
                <div className="p-6 border-b border-gray-200">
                  <h4 className="font-semibold text-gray-900">
                    Trạng thái kết nối
                  </h4>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      {
                        name: "Facebook",
                        icon: "📘",
                        connected: true,
                        posts: 15,
                      },
                      {
                        name: "Instagram",
                        icon: "📷",
                        connected: true,
                        posts: 12,
                      },
                      {
                        name: "LinkedIn",
                        icon: "💼",
                        connected: true,
                        posts: 8,
                      },
                      {
                        name: "Twitter/X",
                        icon: "🐦",
                        connected: false,
                        posts: 0,
                      },
                      {
                        name: "TikTok",
                        icon: "🎵",
                        connected: false,
                        posts: 0,
                      },
                    ].map((platform) => (
                      <div
                        key={platform.name}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{platform.icon}</span>
                          <div>
                            <div className="font-medium text-gray-900">
                              {platform.name}
                            </div>
                            <div className="text-sm text-gray-600">
                              {platform.connected
                                ? `${platform.posts} bài đăng`
                                : "Chưa kết nối"}
                            </div>
                          </div>
                        </div>
                        <div
                          className={`w-3 h-3 rounded-full ${
                            platform.connected ? "bg-green-500" : "bg-red-500"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "topics" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  🎯 Topics trong workspace
                </h3>
                {/* Chỉ hiển thị nút Generate lại khi đã có topics được tạo */}
                {newlyCreatedTopics.length > 0 && (
                  <button
                    onClick={() => setShowTopicGenerator(true)}
                    className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all flex items-center"
                  >
                    <Wand2 size={16} className="mr-2" />
                    🔄 Generate lại Topics
                  </button>
                )}
              </div>

              {/* Section hiển thị topics vừa được AI tạo */}
              {newlyCreatedTopics.length > 0 && (
                <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 border-2 border-purple-300 rounded-2xl overflow-hidden shadow-2xl mb-8">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center animate-pulse">
                        <Wand2 className="text-white" size={28} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">
                          🎉 AI đã tạo {newlyCreatedTopics.length} topics mới!
                        </h3>
                        <p className="text-purple-100 text-base">
                          Dưới đây là các topics vừa được AI tạo ra cho bạn. Hãy
                          xem và chỉnh sửa nếu cần.
                        </p>
                      </div>
                      <button
                        onClick={handleHideAITopics}
                        className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2"
                      >
                        <span>✕ Ẩn section</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {newlyCreatedTopics.map((topicId) => {
                        // Tìm topic trong workspace
                        let foundTopic = null;
                        let foundCampaign = null;

                        workspace.campaigns.forEach((campaign) => {
                          const topic = campaign.topicsList?.find(
                            (t) => t.id === topicId
                          );
                          if (topic) {
                            foundTopic = topic;
                            foundCampaign = campaign;
                          }
                        });

                        if (!foundTopic) return null;

                        return (
                          <div
                            key={foundTopic.id}
                            className="bg-white border-2 border-purple-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                          >
                            {/* Hiệu ứng sáng */}
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 opacity-30"></div>

                            {/* Badge NEW */}
                            <div className="absolute -top-2 -right-2 z-10">
                              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg animate-pulse border-2 border-white">
                                ⭐ AI TẠO MỚI
                              </div>
                            </div>

                            <div className="relative z-10">
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                    <Wand2 className="text-white" size={18} />
                                  </div>
                                  <div>
                                    <div className="text-xs text-purple-600 font-medium">
                                      {foundCampaign.name}
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className="flex items-center px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full font-bold">
                                        <Wand2 size={10} className="mr-1" />
                                        AI Generated
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <h4 className="text-lg font-bold text-purple-900 mb-3 line-clamp-2">
                                {foundTopic.title}
                              </h4>
                              <p className="text-purple-700 text-sm mb-4 line-clamp-3">
                                {foundTopic.description}
                              </p>

                              <div className="grid grid-cols-2 gap-3 text-xs text-gray-600 mb-4">
                                <div>
                                  <span>Posts: </span>
                                  <span className="font-medium text-purple-800">
                                    {foundTopic.posts}
                                  </span>
                                </div>
                                <div>
                                  <span>Pending: </span>
                                  <span className="font-medium text-purple-800">
                                    {foundTopic.pendingPosts}
                                  </span>
                                </div>
                              </div>

                              <div className="flex space-x-2">
                                <button
                                  onClick={() =>
                                    handleSelectTopicForContent(foundTopic.id)
                                  }
                                  className="flex-1 text-center py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
                                >
                                  📝 Tạo Content
                                </button>
                                <Link
                                  to={`/dashboard/topics?campaign=${foundCampaign.id}&topic=${foundTopic.id}`}
                                  className="flex-1 text-center py-2.5 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-sm font-bold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                                >
                                  🔥 Xem chi tiết
                                </Link>
                                <button className="py-2.5 px-4 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-all">
                                  <Edit3 size={14} />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Topics by Campaign */}
              {workspace.campaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden"
                >
                  <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <Target className="text-white" size={20} />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900">
                            {campaign.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {campaign.description}
                          </p>
                        </div>
                      </div>
                      {getStatusBadge(campaign.status)}
                    </div>
                  </div>

                  <div className="p-6">
                    {campaign.topicsList &&
                    campaign.topicsList.filter(
                      (topic) => !newlyCreatedTopics.includes(topic.id)
                    ).length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {campaign.topicsList
                          .filter(
                            (topic) => !newlyCreatedTopics.includes(topic.id)
                          ) // Lọc bỏ topics mới tạo
                          .map((topic) => (
                            <div
                              key={topic.id}
                              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-300"
                            >
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center space-x-2">
                                  <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                      topic.isNew
                                        ? "bg-gradient-to-r from-red-500 to-red-600 animate-pulse"
                                        : "bg-gradient-to-r from-blue-500 to-purple-600"
                                    }`}
                                  >
                                    <Folder className="text-white" size={16} />
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    {topic.aiGenerated && !topic.isNew && (
                                      <div className="flex items-center px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full font-medium">
                                        <Wand2 size={10} className="mr-1" />
                                        AI
                                      </div>
                                    )}
                                    {topic.isNew && (
                                      <div className="flex items-center px-3 py-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full font-bold shadow-lg animate-pulse border-2 border-white">
                                        🔥 MỚI TẠO
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <h5
                                className={`font-semibold mb-2 line-clamp-2 ${
                                  topic.isNew
                                    ? "text-red-700 font-bold text-lg"
                                    : "text-gray-900"
                                }`}
                              >
                                {topic.title}
                              </h5>
                              <p
                                className={`text-sm mb-4 line-clamp-3 ${
                                  topic.isNew
                                    ? "text-red-600 font-medium"
                                    : "text-gray-600"
                                }`}
                              >
                                {topic.description}
                              </p>

                              <div className="grid grid-cols-2 gap-3 text-xs text-gray-500 mb-4">
                                <div>
                                  <span>Posts: </span>
                                  <span className="font-medium text-gray-900">
                                    {topic.posts}
                                  </span>
                                </div>
                                <div>
                                  <span>Pending: </span>
                                  <span className="font-medium text-gray-900">
                                    {topic.pendingPosts}
                                  </span>
                                </div>
                              </div>

                              <div className="flex space-x-2">
                                <Link
                                  to={`/dashboard/topics?campaign=${campaign.id}&topic=${topic.id}`}
                                  className="flex-1 text-center py-2 px-3 rounded-lg text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                                >
                                  Xem chi tiết
                                </Link>
                                <button className="py-2 px-3 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg text-sm font-medium transition-colors">
                                  <Wand2 size={14} />
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Folder className="text-gray-400" size={24} />
                        </div>
                        <h5 className="text-lg font-semibold text-gray-900 mb-2">
                          Chưa có topics nào
                        </h5>
                        <p className="text-gray-600 mb-4">
                          Campaign "{campaign.name}" chưa có topics nào. Hãy để
                          AI tạo ra những chủ đề thú vị!
                        </p>
                        {campaign.status !== "completed" && (
                          <button
                            onClick={() => setShowTopicGenerator(true)}
                            className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                          >
                            <Wand2 size={14} className="mr-2 inline" />
                            🎯 Tạo Topics
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Empty state nếu không có campaign nào */}
              {workspace.campaigns.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="text-gray-400" size={40} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Chưa có campaign nào
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Để tạo topics, bạn cần có ít nhất một campaign trong
                    workspace này.
                  </p>
                  <Link
                    to={`/dashboard/campaigns/create?workspace=${workspaceId}`}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Plus size={16} className="mr-2 inline" />
                    Tạo Campaign đầu tiên
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="text-center py-12">
              <TrendingUp size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Analytics Dashboard
              </h3>
              <p className="text-gray-600">
                Tính năng phân tích chi tiết đang được phát triển
              </p>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="text-center py-12">
              <Settings size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Cài đặt Workspace
              </h3>
              <p className="text-gray-600">
                Tính năng cài đặt đang được phát triển
              </p>
            </div>
          )}
        </div>
      </div>

      {/* AI Topic Generator Modal */}
      <AITopicGenerator
        isOpen={showTopicGenerator}
        onClose={() => setShowTopicGenerator(false)}
        onGenerate={handleTopicGenerated}
        campaigns={campaignsForGenerator}
      />

      {/* AI Content Generator Modal */}
      <AIContentGenerator
        isOpen={showContentGenerator}
        onClose={() => setShowContentGenerator(false)}
        onGenerate={handleContentGenerated}
        selectedTopic={selectedTopicForContent}
        campaigns={campaignsForGenerator}
      />

      {/* Social Media Publisher Modal */}
      <SocialMediaPublisher
        isOpen={showPublisher}
        onClose={() => setShowPublisher(false)}
        selectedContent={publishableContent}
        onPublishSuccess={handlePublishSuccess}
      />
    </div>
  );
};

export default WorkspaceDetailPage;
