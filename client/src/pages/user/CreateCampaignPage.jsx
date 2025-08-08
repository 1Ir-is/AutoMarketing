import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  FileText,
  Wand2,
  Target,
  Calendar,
  DollarSign,
  Users,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  X,
} from "lucide-react";

const CreateCampaignPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Bước 1: Thông tin cơ bản
    name: "",
    description: "",
    objective: "",

    // Bước 2: Nguồn dữ liệu
    dataSource: "manual", // "manual" | "file" | "analysis"
    manualInput: "",
    uploadedFile: null,

    // Bước 3: Cài đặt chiến dịch
    budget: "",
    startDate: "",
    endDate: "",
    targetAudience: "",
    platforms: [],

    // Bước 4: Xác nhận
    autoGenerateTopics: true,
    topicsCount: 10,
  });

  const steps = [
    { id: 1, name: "Thông tin cơ bản", icon: Target },
    { id: 2, name: "Nguồn dữ liệu", icon: FileText },
    { id: 3, name: "Cài đặt chiến dịch", icon: Users },
    { id: 4, name: "Xác nhận", icon: CheckCircle },
  ];

  const objectives = [
    {
      id: "awareness",
      name: "Nhận diện thương hiệu",
      description: "Tăng độ nhận biết thương hiệu",
    },
    {
      id: "traffic",
      name: "Tăng lưu lượng",
      description: "Dẫn traffic về website",
    },
    {
      id: "leads",
      name: "Thu thập leads",
      description: "Thu thập thông tin khách hàng tiềm năng",
    },
    {
      id: "sales",
      name: "Tăng doanh số",
      description: "Bán hàng và tăng doanh thu",
    },
    {
      id: "engagement",
      name: "Tương tác",
      description: "Tăng tương tác trên mạng xã hội",
    },
  ];

  const platforms = [
    { id: "facebook", name: "Facebook", icon: "📘" },
    { id: "instagram", name: "Instagram", icon: "📷" },
    { id: "twitter", name: "Twitter", icon: "🐦" },
    { id: "linkedin", name: "LinkedIn", icon: "💼" },
    { id: "tiktok", name: "TikTok", icon: "🎵" },
    { id: "youtube", name: "YouTube", icon: "📺" },
    { id: "google", name: "Google Ads", icon: "🔍" },
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, uploadedFile: file }));
    }
  };

  const togglePlatform = (platformId) => {
    setFormData((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(platformId)
        ? prev.platforms.filter((p) => p !== platformId)
        : [...prev.platforms, platformId],
    }));
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return (
          formData.name.trim() &&
          formData.description.trim() &&
          formData.objective
        );
      case 2:
        if (formData.dataSource === "manual")
          return formData.manualInput.trim();
        if (formData.dataSource === "file") return formData.uploadedFile;
        return true;
      case 3:
        return (
          formData.budget &&
          formData.startDate &&
          formData.endDate &&
          formData.targetAudience.trim() &&
          formData.platforms.length > 0
        );
      case 4:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canProceedToNext() && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Tạo chiến dịch - sẽ gọi API
    console.log("Creating campaign:", formData);

    // Redirect về trang campaigns với thông báo thành công
    navigate("/dashboard/campaigns", {
      state: {
        message: "Chiến dịch đã được tạo thành công! AI đang tạo các topics...",
      },
    });
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Thông tin cơ bản</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tên chiến dịch *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          placeholder="VD: Summer Sale 2024"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mô tả chiến dịch *
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          placeholder="Mô tả mục tiêu và nội dung chính của chiến dịch..."
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mục tiêu chiến dịch *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {objectives.map((objective) => (
            <div
              key={objective.id}
              onClick={() => handleInputChange("objective", objective.id)}
              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                formData.objective === objective.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <h4 className="font-medium text-gray-900">{objective.name}</h4>
              <p className="text-sm text-gray-600 mt-1">
                {objective.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">
        Nguồn dữ liệu cho chiến dịch
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Chọn nguồn dữ liệu
        </label>
        <div className="space-y-4">
          {/* Manual Input */}
          <div
            onClick={() => handleInputChange("dataSource", "manual")}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              formData.dataSource === "manual"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <div className="flex items-center">
              <FileText className="text-blue-600 mr-3" size={20} />
              <div>
                <h4 className="font-medium text-gray-900">Nhập thủ công</h4>
                <p className="text-sm text-gray-600">
                  Nhập nội dung và ý tưởng cho chiến dịch
                </p>
              </div>
            </div>
          </div>

          {/* File Upload */}
          <div
            onClick={() => handleInputChange("dataSource", "file")}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              formData.dataSource === "file"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <div className="flex items-center">
              <Upload className="text-green-600 mr-3" size={20} />
              <div>
                <h4 className="font-medium text-gray-900">Upload file</h4>
                <p className="text-sm text-gray-600">
                  Upload file phân tích thị trường hoặc brief
                </p>
              </div>
            </div>
          </div>

          {/* AI Analysis */}
          <div
            onClick={() => handleInputChange("dataSource", "analysis")}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              formData.dataSource === "analysis"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <div className="flex items-center">
              <Wand2 className="text-purple-600 mr-3" size={20} />
              <div>
                <h4 className="font-medium text-gray-900">
                  AI tự động phân tích
                </h4>
                <p className="text-sm text-gray-600">
                  Để AI phân tích thị trường và tạo chiến dịch
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content based on selected source */}
      {formData.dataSource === "manual" && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nội dung chiến dịch *
          </label>
          <textarea
            value={formData.manualInput}
            onChange={(e) => handleInputChange("manualInput", e.target.value)}
            placeholder="Nhập ý tưởng, nội dung, thông tin sản phẩm/dịch vụ, đối tượng mục tiêu..."
            rows={8}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-sm text-gray-500 mt-2">
            AI sẽ sử dụng thông tin này để tạo ra các topics và nội dung cho
            chiến dịch
          </p>
        </div>
      )}

      {formData.dataSource === "file" && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload file *
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <div className="mt-4">
              <label className="cursor-pointer">
                <span className="text-blue-600 hover:text-blue-500">
                  Upload file
                </span>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.txt,.xlsx,.xls"
                  onChange={handleFileUpload}
                />
              </label>
              <p className="text-gray-500">hoặc kéo thả file vào đây</p>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Hỗ trợ: PDF, Word, Excel, Text (Tối đa 10MB)
            </p>
            {formData.uploadedFile && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-green-800">
                    {formData.uploadedFile.name}
                  </span>
                  <button
                    onClick={() => handleInputChange("uploadedFile", null)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {formData.dataSource === "analysis" && (
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="flex items-center">
            <Wand2 className="text-purple-600 mr-2" size={20} />
            <h4 className="font-medium text-purple-900">
              AI sẽ tự động phân tích
            </h4>
          </div>
          <p className="text-purple-700 mt-2">
            AI sẽ phân tích thị trường, xu hướng và tạo ra chiến dịch marketing
            phù hợp dựa trên thông tin cơ bản bạn đã cung cấp.
          </p>
        </div>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Cài đặt chiến dịch</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ngân sách (VNĐ) *
          </label>
          <div className="relative">
            <DollarSign
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="number"
              value={formData.budget}
              onChange={(e) => handleInputChange("budget", e.target.value)}
              placeholder="50,000,000"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ngày bắt đầu *
          </label>
          <div className="relative">
            <Calendar
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => handleInputChange("startDate", e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ngày kết thúc *
          </label>
          <div className="relative">
            <Calendar
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => handleInputChange("endDate", e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Đối tượng mục tiêu *
          </label>
          <input
            type="text"
            value={formData.targetAudience}
            onChange={(e) =>
              handleInputChange("targetAudience", e.target.value)
            }
            placeholder="VD: Nam nữ 20-35 tuổi, quan tâm công nghệ"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nền tảng marketing *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {platforms.map((platform) => (
            <div
              key={platform.id}
              onClick={() => togglePlatform(platform.id)}
              className={`p-3 border rounded-lg cursor-pointer transition-all text-center ${
                formData.platforms.includes(platform.id)
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <div className="text-2xl mb-1">{platform.icon}</div>
              <div className="text-sm font-medium">{platform.name}</div>
            </div>
          ))}
        </div>
        {formData.platforms.length === 0 && (
          <p className="text-red-500 text-sm mt-2">
            Vui lòng chọn ít nhất một nền tảng
          </p>
        )}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Xác nhận thông tin</h3>

      {/* Summary */}
      <div className="bg-gray-50 p-6 rounded-lg space-y-4">
        <div>
          <h4 className="font-medium text-gray-900">Thông tin chiến dịch</h4>
          <div className="mt-2 space-y-2 text-sm">
            <div>
              <span className="font-medium">Tên:</span> {formData.name}
            </div>
            <div>
              <span className="font-medium">Mô tả:</span> {formData.description}
            </div>
            <div>
              <span className="font-medium">Mục tiêu:</span>{" "}
              {objectives.find((o) => o.id === formData.objective)?.name}
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-900">Cài đặt</h4>
          <div className="mt-2 space-y-2 text-sm">
            <div>
              <span className="font-medium">Ngân sách:</span>{" "}
              {new Intl.NumberFormat("vi-VN").format(formData.budget)} VNĐ
            </div>
            <div>
              <span className="font-medium">Thời gian:</span>{" "}
              {formData.startDate} đến {formData.endDate}
            </div>
            <div>
              <span className="font-medium">Đối tượng:</span>{" "}
              {formData.targetAudience}
            </div>
            <div>
              <span className="font-medium">Nền tảng:</span>{" "}
              {formData.platforms
                .map((id) => platforms.find((p) => p.id === id)?.name)
                .join(", ")}
            </div>
          </div>
        </div>
      </div>

      {/* AI Generation Settings */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Cài đặt AI</h4>

        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
          <div>
            <h5 className="font-medium text-blue-900">Tự động tạo topics</h5>
            <p className="text-sm text-blue-700">
              AI sẽ tự động tạo các chủ đề từ thông tin chiến dịch
            </p>
          </div>
          <input
            type="checkbox"
            checked={formData.autoGenerateTopics}
            onChange={(e) =>
              handleInputChange("autoGenerateTopics", e.target.checked)
            }
            className="h-4 w-4 text-blue-600"
          />
        </div>

        {formData.autoGenerateTopics && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Số lượng topics
            </label>
            <select
              value={formData.topicsCount}
              onChange={(e) =>
                handleInputChange("topicsCount", parseInt(e.target.value))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={5}>5 topics</option>
              <option value={10}>10 topics</option>
              <option value={15}>15 topics</option>
              <option value={20}>20 topics</option>
            </select>
          </div>
        )}
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg">
        <div className="flex items-center">
          <AlertCircle className="text-yellow-600 mr-2" size={20} />
          <h4 className="font-medium text-yellow-900">Lưu ý</h4>
        </div>
        <p className="text-yellow-700 mt-2 text-sm">
          Sau khi tạo chiến dịch, AI sẽ mất 2-3 phút để phân tích và tạo ra các
          topics. Bạn có thể theo dõi tiến trình trong trang quản lý chiến dịch.
        </p>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate("/dashboard/campaigns")}
          className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Tạo chiến dịch Marketing mới
          </h1>
          <p className="text-sm text-gray-600">
            Tạo chiến dịch marketing với AI để tự động sinh topics và nội dung
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <div key={step.id} className="flex items-center">
                <div className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isCompleted
                        ? "bg-green-500 text-white"
                        : isActive
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle size={20} />
                    ) : (
                      <Icon size={20} />
                    )}
                  </div>
                  <div className="ml-3">
                    <p
                      className={`text-sm font-medium ${
                        isActive || isCompleted
                          ? "text-gray-900"
                          : "text-gray-500"
                      }`}
                    >
                      {step.name}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <ChevronRight className="mx-4 text-gray-400" size={20} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className={`px-4 py-2 text-sm font-medium rounded-lg ${
            currentStep === 1
              ? "text-gray-400 cursor-not-allowed"
              : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          Quay lại
        </button>

        <div className="flex space-x-3">
          {currentStep < 4 ? (
            <button
              onClick={handleNext}
              disabled={!canProceedToNext()}
              className={`px-6 py-2 text-sm font-medium rounded-lg ${
                canProceedToNext()
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Tiếp tục
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700"
            >
              Tạo chiến dịch
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateCampaignPage;
