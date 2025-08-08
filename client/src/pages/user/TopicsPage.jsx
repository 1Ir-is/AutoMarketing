import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Lightbulb,
  Plus,
  Wand2,
} from "lucide-react";
import AITopicGenerator from "../../components/AITopicGenerator";
import AIContentGenerator from "../../components/AIContentGenerator";

const TopicsPage = () => {
  const [searchParams] = useSearchParams();
  const [statusFilter] = useState("all");
  const [campaignFilter] = useState(
    searchParams.get("campaign") || "all"
  );
  const [generating] = useState(false);
  const [showTopicGenerator, setShowTopicGenerator] = useState(false);
  const [showContentGenerator, setShowContentGenerator] = useState(false);
  const [selectedTopicForContent, setSelectedTopicForContent] = useState(null);
  const [topicsList, setTopicsList] = useState([]);

  // Mock campaigns data
  const campaigns = [
    {
      id: 1,
      name: "Summer Sale 2024",
      platforms: ["Facebook", "Instagram", "Google Ads"],
    },
    {
      id: 2,
      name: "Product Launch iPhone 15",
      platforms: ["Facebook", "Instagram", "YouTube", "TikTok"],
    },
    {
      id: 3,
      name: "Brand Awareness Q3",
      platforms: ["Facebook", "Instagram", "LinkedIn"],
    },
    {
      id: 4,
      name: "Holiday Campaign",
      platforms: ["Facebook", "Instagram", "Google Ads", "YouTube"],
    },
  ];

  // Initialize topics từ state hoặc mock data

  // Handlers
  const handleTopicGenerated = (newTopics) => {
    setTopicsList((prev) => [...prev, ...newTopics]);
    setShowTopicGenerator(false);
  };

  const handleContentGenerated = (newContent) => {
    // Cập nhật số lượng posts trong topic
    setTopicsList((prev) =>
      prev.map((topic) => {
        if (topic.id === selectedTopicForContent?.id) {
          return {
            ...topic,
            posts: topic.posts + newContent.length,
            pendingPosts: topic.pendingPosts + newContent.length,
            status: "active",
          };
        }
        return topic;
      })
    );
    setShowContentGenerator(false);
    setSelectedTopicForContent(null);
  };

  const handleGenerateContent = (topic) => {
    setSelectedTopicForContent(topic);
    setShowContentGenerator(true);
  };

  const filteredTopics = topicsList.filter((topic) => {
    const matchesStatus =
      statusFilter === "all" || topic.status === statusFilter;
    const matchesCampaign =
      campaignFilter === "all" ||
      topic.campaignId.toString() === campaignFilter;
    return matchesStatus && matchesCampaign;
  });

  const handleGenerateTopics = () => {
    setShowTopicGenerator(true);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6">
          <Lightbulb className="text-white" size={40} />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          🎯 Tạo chủ đề & nội dung
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Để AI tạo ra những chủ đề thú vị và nội dung chất lượng cho chiến dịch marketing của bạn. 
          Chỉ cần vài click đơn giản!
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-2xl mx-auto">
        <button
          onClick={handleGenerateTopics}
          disabled={generating}
          className={`inline-flex items-center px-10 py-5 text-xl font-medium rounded-3xl transition-all transform hover:scale-105 shadow-xl ${
            generating
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800"
          }`}
        >
          {generating ? (
            <>
              <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-white mr-4"></div>
              Đang tạo chủ đề...
            </>
          ) : (
            <>
              <Wand2 className="mr-4" size={28} />
              ✨ AI tạo chủ đề mới
            </>
          )}
        </button>
        <button className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xl font-medium rounded-3xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-xl">
          <Plus className="mr-4" size={28} />
          ➕ Tạo chủ đề thủ công
        </button>
      </div>

      {/* Topics Grid - User-Friendly Design */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {filteredTopics.map((topic) => (
          <div
            key={topic.id}
            className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          >
            {/* Topic Header */}
            <div className="text-center mb-6">
              <div className="flex justify-center items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Lightbulb className="text-white" size={24} />
                </div>
                {topic.aiGenerated && (
                  <div className="ml-3 flex items-center px-3 py-1 bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 text-xs rounded-full font-medium">
                    <Wand2 size={12} className="mr-1" />
                    AI ✨
                  </div>
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{topic.title}</h3>
            </div>

            {/* Topic Content */}
            <div className="mb-8">
              <p className="text-gray-600 text-center leading-relaxed">
                {topic.description}
              </p>
            </div>

            {/* Action Button */}
            <div className="text-center">
              <button
                onClick={() => handleGenerateContent(topic)}
                className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 rounded-2xl font-medium transition-all transform hover:scale-105 shadow-lg"
              >
                <Wand2 size={20} className="mr-3" />
                🚀 Tạo content ngay
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State - User-Friendly */}
      {filteredTopics.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lightbulb className="text-gray-400" size={40} />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            🎯 Chưa có chủ đề nào
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
            {campaignFilter !== "all"
              ? "Chiến dịch này chưa có chủ đề nào. Hãy để AI tạo ra những chủ đề thú vị!"
              : "Hãy bắt đầu bằng cách tạo chủ đề đầu tiên cho chiến dịch marketing của bạn!"}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {campaignFilter !== "all" ? (
              <button
                onClick={handleGenerateTopics}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-lg font-medium rounded-2xl hover:from-purple-700 hover:to-purple-800 transition-all transform hover:scale-105 shadow-lg"
              >
                <Wand2 className="mr-3" size={24} />
                ✨ AI tạo chủ đề cho chiến dịch
              </button>
            ) : (
              <Link
                to="/dashboard/campaigns/create"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-medium rounded-2xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg"
              >
                <Plus className="mr-3" size={24} />
                🚀 Tạo chiến dịch mới
              </Link>
            )}
          </div>
        </div>
      )}

      {/* AI Topic Generator Modal */}
      <AITopicGenerator
        isOpen={showTopicGenerator}
        onClose={() => setShowTopicGenerator(false)}
        onGenerate={handleTopicGenerated}
        campaigns={campaigns}
      />

      {/* AI Content Generator Modal */}
      <AIContentGenerator
        isOpen={showContentGenerator}
        onClose={() => {
          setShowContentGenerator(false);
          setSelectedTopicForContent(null);
        }}
        onGenerate={handleContentGenerated}
        selectedTopic={selectedTopicForContent}
        campaigns={campaigns}
      />
    </div>
  );
};

export default TopicsPage;
