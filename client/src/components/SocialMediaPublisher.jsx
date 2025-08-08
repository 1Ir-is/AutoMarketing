import React, { useState, useEffect } from "react";
import {
  X,
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Eye,
  Loader,
} from "lucide-react";
import { useSocialMediaConnections } from "../hooks/useSocialMedia";

const SocialMediaPublisher = ({
  isOpen,
  onClose,
  selectedContent,
  onPublishSuccess,
}) => {
  const { connections, publishToPllatform } = useSocialMediaConnections();

  const [publishSettings, setPublishSettings] = useState({
    scheduleType: "now", // now, scheduled, draft
    scheduledTime: "",
    selectedPlatforms: [],
    customMessage: "",
    useOriginalContent: true,
  });

  const [publishStatus, setPublishStatus] = useState({
    isPublishing: false,
    publishedPlatforms: [],
    failedPlatforms: [],
    currentPlatform: "",
  });

  const [showPreview, setShowPreview] = useState(false);

  // Danh sách platforms với thông tin chi tiết
  const platforms = [
    {
      id: "facebook",
      name: "Facebook",
      icon: "📘",
      color: "bg-blue-600",
      maxLength: 63206,
      features: ["text", "images", "links", "hashtags"],
      connected: connections.facebook?.connected || false,
    },
    {
      id: "instagram",
      name: "Instagram",
      icon: "📷",
      color: "bg-gradient-to-r from-purple-500 to-pink-500",
      maxLength: 2200,
      features: ["text", "images", "hashtags"],
      connected: connections.instagram?.connected || false,
    },
    {
      id: "twitter",
      name: "Twitter/X",
      icon: "🐦",
      color: "bg-gray-900",
      maxLength: 280,
      features: ["text", "images", "hashtags", "threads"],
      connected: connections.twitter?.connected || false,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      icon: "💼",
      color: "bg-blue-700",
      maxLength: 3000,
      features: ["text", "images", "links", "hashtags"],
      connected: connections.linkedin?.connected || false,
    },
    {
      id: "tiktok",
      name: "TikTok",
      icon: "🎵",
      color: "bg-black",
      maxLength: 300,
      features: ["text", "hashtags"],
      connected: connections.tiktok?.connected || false,
    },
  ];

  // Initialize selected platforms based on content
  useEffect(() => {
    if (selectedContent && selectedContent.length > 0) {
      // Get unique platforms from all selected content
      const contentPlatforms = selectedContent.reduce((acc, content) => {
        content.platforms?.forEach((platform) => {
          if (!acc.includes(platform.toLowerCase())) {
            acc.push(platform.toLowerCase());
          }
        });
        return acc;
      }, []);

      // Define connected platforms locally to avoid dependency issues
      const connectedPlatformIds = ["facebook", "instagram", "linkedin"];

      // Only select platforms that are connected
      const connectedPlatforms = contentPlatforms.filter((platformId) =>
        connectedPlatformIds.includes(platformId)
      );

      setPublishSettings((prev) => ({
        ...prev,
        selectedPlatforms: connectedPlatforms,
      }));
    }
  }, [selectedContent]);

  // Handle platform toggle
  const handlePlatformToggle = (platformId) => {
    const platform = platforms.find((p) => p.id === platformId);
    if (!platform?.connected) return; // Can't select disconnected platforms

    setPublishSettings((prev) => ({
      ...prev,
      selectedPlatforms: prev.selectedPlatforms.includes(platformId)
        ? prev.selectedPlatforms.filter((id) => id !== platformId)
        : [...prev.selectedPlatforms, platformId],
    }));
  };

  // Handle publish action
  const handlePublish = async () => {
    if (publishSettings.selectedPlatforms.length === 0) {
      alert("Vui lòng chọn ít nhất một nền tảng để đăng bài!");
      return;
    }

    setPublishStatus({
      isPublishing: true,
      publishedPlatforms: [],
      failedPlatforms: [],
      currentPlatform: "",
    });

    // Simulate publishing to each platform
    for (const platformId of publishSettings.selectedPlatforms) {
      const platform = platforms.find((p) => p.id === platformId);
      setPublishStatus((prev) => ({
        ...prev,
        currentPlatform: platform.name,
      }));

      try {
        // Publish each selected content to this platform
        for (const content of selectedContent) {
          await publishToPllatform(platformId, content, publishSettings);
        }

        // Mark platform as successful
        setPublishStatus((prev) => ({
          ...prev,
          publishedPlatforms: [...prev.publishedPlatforms, platformId],
        }));
      } catch (error) {
        console.error(`Error publishing to ${platformId}:`, error);
        setPublishStatus((prev) => ({
          ...prev,
          failedPlatforms: [...prev.failedPlatforms, platformId],
        }));
      }
    }

    setPublishStatus((prev) => ({
      ...prev,
      isPublishing: false,
      currentPlatform: "",
    }));

    // Call success callback if any platform succeeded
    if (publishStatus.publishedPlatforms.length > 0) {
      setTimeout(() => {
        onPublishSuccess &&
          onPublishSuccess({
            publishedContent: selectedContent,
            publishedPlatforms: publishStatus.publishedPlatforms,
            publishSettings,
          });
      }, 1000);
    }
  };

  // Get scheduled time for display
  const getScheduledTimeDisplay = () => {
    if (
      publishSettings.scheduleType !== "scheduled" ||
      !publishSettings.scheduledTime
    ) {
      return "Đăng ngay";
    }

    const date = new Date(publishSettings.scheduledTime);
    return date.toLocaleString("vi-VN");
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;

      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed bg-black bg-opacity-60 backdrop-blur-sm"
        style={{
          zIndex: 99999,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: "100vw",
          height: "100vh",
          margin: 0,
          padding: 0,
        }}
      />

      {/* Modal container */}
      <div
        className="fixed flex items-center justify-center"
        style={{
          zIndex: 100000,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: "100vw",
          height: "100vh",
          margin: 0,
          padding: "16px",
        }}
      >
        <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Send className="text-green-600" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Publish Lên Mạng Xã Hội
                </h2>
                <p className="text-sm text-gray-600">
                  Đăng {selectedContent?.length || 0} nội dung lên các nền tảng
                  mạng xã hội
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              disabled={publishStatus.isPublishing}
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Publishing Status */}
            {publishStatus.isPublishing && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center mb-3">
                  <Loader
                    className="animate-spin text-blue-600 mr-3"
                    size={20}
                  />
                  <h3 className="font-semibold text-blue-900">
                    Đang đăng bài...
                  </h3>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-blue-700">
                    Hiện tại: <strong>{publishStatus.currentPlatform}</strong>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {publishStatus.publishedPlatforms.map((platformId) => {
                      const platform = platforms.find(
                        (p) => p.id === platformId
                      );
                      return (
                        <span
                          key={platformId}
                          className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs flex items-center"
                        >
                          <CheckCircle size={12} className="mr-1" />
                          {platform?.name} ✓
                        </span>
                      );
                    })}
                    {publishStatus.failedPlatforms.map((platformId) => {
                      const platform = platforms.find(
                        (p) => p.id === platformId
                      );
                      return (
                        <span
                          key={platformId}
                          className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs flex items-center"
                        >
                          <AlertCircle size={12} className="mr-1" />
                          {platform?.name} ✗
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Success/Error Results */}
            {!publishStatus.isPublishing &&
              (publishStatus.publishedPlatforms.length > 0 ||
                publishStatus.failedPlatforms.length > 0) && (
                <div className="space-y-3">
                  {publishStatus.publishedPlatforms.length > 0 && (
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <div className="flex items-center mb-2">
                        <CheckCircle
                          className="text-green-600 mr-2"
                          size={20}
                        />
                        <h3 className="font-semibold text-green-900">
                          Đăng thành công trên{" "}
                          {publishStatus.publishedPlatforms.length} nền tảng
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {publishStatus.publishedPlatforms.map((platformId) => {
                          const platform = platforms.find(
                            (p) => p.id === platformId
                          );
                          return (
                            <span
                              key={platformId}
                              className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                            >
                              {platform?.icon} {platform?.name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {publishStatus.failedPlatforms.length > 0 && (
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <div className="flex items-center mb-2">
                        <AlertCircle className="text-red-600 mr-2" size={20} />
                        <h3 className="font-semibold text-red-900">
                          Thất bại trên {publishStatus.failedPlatforms.length}{" "}
                          nền tảng
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {publishStatus.failedPlatforms.map((platformId) => {
                          const platform = platforms.find(
                            (p) => p.id === platformId
                          );
                          return (
                            <span
                              key={platformId}
                              className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                            >
                              {platform?.icon} {platform?.name}
                            </span>
                          );
                        })}
                      </div>
                      <p className="text-sm text-red-600 mt-2">
                        Vui lòng kiểm tra kết nối và thử lại sau.
                      </p>
                    </div>
                  )}
                </div>
              )}

            {/* Platform Selection */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Chọn nền tảng
                </h3>
                <span className="text-sm text-gray-500">
                  {publishSettings.selectedPlatforms.length} đã chọn
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {platforms.map((platform) => {
                  const isSelected = publishSettings.selectedPlatforms.includes(
                    platform.id
                  );
                  const isDisabled =
                    !platform.connected || publishStatus.isPublishing;

                  return (
                    <div
                      key={platform.id}
                      onClick={() =>
                        !isDisabled && handlePlatformToggle(platform.id)
                      }
                      className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        isDisabled
                          ? "opacity-50 cursor-not-allowed bg-gray-50"
                          : isSelected
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                    >
                      {/* Connection Status */}
                      <div className="absolute top-2 right-2">
                        {platform.connected ? (
                          <div
                            className="w-3 h-3 bg-green-500 rounded-full"
                            title="Đã kết nối"
                          />
                        ) : (
                          <div
                            className="w-3 h-3 bg-red-500 rounded-full"
                            title="Chưa kết nối"
                          />
                        )}
                      </div>

                      {/* Platform Info */}
                      <div className="flex items-center space-x-3 mb-3">
                        <div
                          className={`w-12 h-12 ${platform.color} rounded-lg flex items-center justify-center text-white text-xl`}
                        >
                          {platform.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {platform.name}
                          </h4>
                          <p className="text-xs text-gray-500">
                            Tối đa {platform.maxLength.toLocaleString()} ký tự
                          </p>
                        </div>
                      </div>

                      {/* Platform Features */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {platform.features.map((feature) => (
                          <span
                            key={feature}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* Selection Indicator */}
                      {isSelected && (
                        <div className="flex items-center text-green-600 text-sm font-medium">
                          <CheckCircle size={16} className="mr-1" />
                          Đã chọn
                        </div>
                      )}

                      {/* Connection Status Text */}
                      {!platform.connected && (
                        <div className="text-red-600 text-sm">
                          <AlertCircle size={16} className="mr-1 inline" />
                          Chưa kết nối
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Schedule Settings */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Lên lịch đăng
              </h3>

              <div className="space-y-4">
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      value="now"
                      checked={publishSettings.scheduleType === "now"}
                      onChange={(e) =>
                        setPublishSettings((prev) => ({
                          ...prev,
                          scheduleType: e.target.value,
                        }))
                      }
                      className="text-green-600"
                      disabled={publishStatus.isPublishing}
                    />
                    <span className="text-sm">Đăng ngay</span>
                  </label>

                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      value="scheduled"
                      checked={publishSettings.scheduleType === "scheduled"}
                      onChange={(e) =>
                        setPublishSettings((prev) => ({
                          ...prev,
                          scheduleType: e.target.value,
                        }))
                      }
                      className="text-green-600"
                      disabled={publishStatus.isPublishing}
                    />
                    <span className="text-sm">Lên lịch</span>
                  </label>

                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      value="draft"
                      checked={publishSettings.scheduleType === "draft"}
                      onChange={(e) =>
                        setPublishSettings((prev) => ({
                          ...prev,
                          scheduleType: e.target.value,
                        }))
                      }
                      className="text-green-600"
                      disabled={publishStatus.isPublishing}
                    />
                    <span className="text-sm">Lưu nháp</span>
                  </label>
                </div>

                {publishSettings.scheduleType === "scheduled" && (
                  <div className="flex items-center space-x-3">
                    <Calendar className="text-gray-400" size={20} />
                    <input
                      type="datetime-local"
                      value={publishSettings.scheduledTime}
                      onChange={(e) =>
                        setPublishSettings((prev) => ({
                          ...prev,
                          scheduledTime: e.target.value,
                        }))
                      }
                      min={new Date().toISOString().slice(0, 16)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      disabled={publishStatus.isPublishing}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Content Preview */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Nội dung sẽ đăng
                </h3>
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                >
                  <Eye size={16} className="mr-1" />
                  {showPreview ? "Ẩn preview" : "Xem preview"}
                </button>
              </div>

              <div className="text-sm text-gray-600 mb-4">
                Sẽ đăng <strong>{selectedContent?.length || 0}</strong> nội dung
                lên <strong>{publishSettings.selectedPlatforms.length}</strong>{" "}
                nền tảng
              </div>

              {showPreview && selectedContent && (
                <div className="space-y-4 max-h-64 overflow-y-auto">
                  {selectedContent.slice(0, 2).map((content, index) => (
                    <div key={content.id} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">
                          Nội dung #{index + 1}
                        </h4>
                        <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                          {content.type}
                        </span>
                      </div>
                      <div className="text-sm text-gray-700 whitespace-pre-line mb-2">
                        {content.content.substring(0, 150)}
                        {content.content.length > 150 && "..."}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {content.hashtags?.slice(0, 3).map((tag, i) => (
                          <span
                            key={i}
                            className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                        {content.hashtags?.length > 3 && (
                          <span className="text-xs text-gray-500">
                            +{content.hashtags.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  {selectedContent.length > 2 && (
                    <div className="text-center text-sm text-gray-500">
                      ... và {selectedContent.length - 2} nội dung khác
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center p-6 border-t bg-gray-50">
            <div className="text-sm text-gray-600">
              <Clock className="inline mr-1" size={16} />
              {getScheduledTimeDisplay()}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={onClose}
                disabled={publishStatus.isPublishing}
                className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                {publishStatus.isPublishing ? "Đang xử lý..." : "Hủy"}
              </button>

              <button
                onClick={handlePublish}
                disabled={
                  publishSettings.selectedPlatforms.length === 0 ||
                  publishStatus.isPublishing ||
                  (publishSettings.scheduleType === "scheduled" &&
                    !publishSettings.scheduledTime)
                }
                className={`px-6 py-2 text-sm font-medium rounded-lg transition-colors flex items-center space-x-2 ${
                  publishSettings.selectedPlatforms.length === 0 ||
                  publishStatus.isPublishing
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                {publishStatus.isPublishing ? (
                  <>
                    <Loader className="animate-spin" size={16} />
                    <span>Đang đăng...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>
                      {publishSettings.scheduleType === "now"
                        ? "Đăng ngay"
                        : publishSettings.scheduleType === "scheduled"
                        ? "Lên lịch đăng"
                        : "Lưu nháp"}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SocialMediaPublisher;
