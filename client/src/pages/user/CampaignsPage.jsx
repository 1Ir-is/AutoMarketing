import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Play,
  Pause,
  Target,
  Calendar,
  Users,
  TrendingUp,
  MoreHorizontal,
} from "lucide-react";

const CampaignsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showActions, setShowActions] = useState(null);

  // Mock data - sẽ được thay thế bằng API call
  const campaigns = [
    {
      id: 1,
      name: "Summer Sale 2024",
      description: "Chiến dịch khuyến mãi mùa hè với giảm giá lên đến 50%",
      status: "active",
      createdDate: "2024-07-01",
      startDate: "2024-07-15",
      endDate: "2024-08-31",
      budget: 50000000,
      spent: 32000000,
      reach: 125000,
      engagement: 8500,
      conversions: 420,
      platforms: ["Facebook", "Instagram", "Google Ads"],
      topics: 12,
      posts: 45,
    },
    {
      id: 2,
      name: "Product Launch iPhone 15",
      description:
        "Ra mắt sản phẩm iPhone 15 với chiến lược marketing toàn diện",
      status: "completed",
      createdDate: "2024-06-15",
      startDate: "2024-07-01",
      endDate: "2024-07-31",
      budget: 100000000,
      spent: 95000000,
      reach: 250000,
      engagement: 18500,
      conversions: 890,
      platforms: ["Facebook", "Instagram", "YouTube", "TikTok"],
      topics: 8,
      posts: 32,
    },
    {
      id: 3,
      name: "Brand Awareness Q3",
      description: "Nâng cao nhận diện thương hiệu trong quý 3",
      status: "draft",
      createdDate: "2024-07-20",
      startDate: "2024-08-01",
      endDate: "2024-09-30",
      budget: 75000000,
      spent: 0,
      reach: 0,
      engagement: 0,
      conversions: 0,
      platforms: ["Facebook", "Instagram", "LinkedIn"],
      topics: 15,
      posts: 0,
    },
    {
      id: 4,
      name: "Holiday Campaign",
      description: "Chiến dịch marketing cho mùa lễ hội cuối năm",
      status: "paused",
      createdDate: "2024-07-25",
      startDate: "2024-12-01",
      endDate: "2024-12-31",
      budget: 120000000,
      spent: 5000000,
      reach: 15000,
      engagement: 850,
      conversions: 25,
      platforms: ["Facebook", "Instagram", "Google Ads", "YouTube"],
      topics: 20,
      posts: 8,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "draft":
        return "bg-gray-100 text-gray-800";
      case "paused":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "active":
        return "Đang chạy";
      case "completed":
        return "Hoàn thành";
      case "draft":
        return "Nháp";
      case "paused":
        return "Tạm dừng";
      default:
        return status;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat("vi-VN").format(num);
  };

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      name: "Tổng chiến dịch",
      value: campaigns.length,
      change: "+12%",
      changeType: "increase",
      icon: Target,
      color: "blue",
    },
    {
      name: "Đang hoạt động",
      value: campaigns.filter((c) => c.status === "active").length,
      change: "+25%",
      changeType: "increase",
      icon: Play,
      color: "green",
    },
    {
      name: "Tổng tiếp cận",
      value: formatNumber(campaigns.reduce((sum, c) => sum + c.reach, 0)),
      change: "+18%",
      changeType: "increase",
      icon: Users,
      color: "purple",
    },
    {
      name: "Tổng chuyển đổi",
      value: formatNumber(campaigns.reduce((sum, c) => sum + c.conversions, 0)),
      change: "+32%",
      changeType: "increase",
      icon: TrendingUp,
      color: "orange",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Quản lý chiến dịch Marketing
          </h1>
          <p className="mt-2 text-sm text-gray-700">
            Tạo, quản lý và theo dõi hiệu suất các chiến dịch marketing của bạn
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link
            to="/dashboard/campaigns/create"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="mr-2" size={16} />
            Tạo chiến dịch mới
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-sm border"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                  <Icon className={`text-${stat.color}-600`} size={24} />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-green-600 font-medium">
                  {stat.change}
                </span>
                <span className="text-gray-600 ml-1">so với tháng trước</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="text"
                placeholder="Tìm kiếm chiến dịch..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter size={16} className="text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="active">Đang chạy</option>
                <option value="completed">Hoàn thành</option>
                <option value="draft">Nháp</option>
                <option value="paused">Tạm dừng</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Campaigns List */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Chiến dịch
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngân sách
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hiệu suất
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nội dung
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCampaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                          <Target className="text-white" size={20} />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {campaign.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {campaign.description}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {campaign.platforms.map((platform, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {platform}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        campaign.status
                      )}`}
                    >
                      {getStatusText(campaign.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <Calendar size={14} className="text-gray-400 mr-1" />
                      <div>
                        <div>{campaign.startDate}</div>
                        <div className="text-gray-500">
                          đến {campaign.endDate}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <div className="font-medium">
                        {formatCurrency(campaign.budget)}
                      </div>
                      <div className="text-gray-500">
                        Đã chi: {formatCurrency(campaign.spent)}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${
                              (campaign.spent / campaign.budget) * 100
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="space-y-1">
                      <div>Tiếp cận: {formatNumber(campaign.reach)}</div>
                      <div>Tương tác: {formatNumber(campaign.engagement)}</div>
                      <div>
                        Chuyển đổi: {formatNumber(campaign.conversions)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <div>{campaign.topics} chủ đề</div>
                      <div>{campaign.posts} bài đăng</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="relative">
                      <button
                        onClick={() =>
                          setShowActions(
                            showActions === campaign.id ? null : campaign.id
                          )
                        }
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <MoreHorizontal size={16} />
                      </button>
                      {showActions === campaign.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                          <div className="py-1">
                            <Link
                              to={`/dashboard/campaigns/${campaign.id}`}
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              <Eye size={14} className="mr-2" />
                              Xem chi tiết
                            </Link>
                            <Link
                              to={`/dashboard/campaigns/${campaign.id}/edit`}
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              <Edit size={14} className="mr-2" />
                              Chỉnh sửa
                            </Link>
                            <Link
                              to={`/dashboard/topics?campaign=${campaign.id}`}
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              <Target size={14} className="mr-2" />
                              Xem topics
                            </Link>
                            {campaign.status === "active" ? (
                              <button className="flex items-center w-full px-4 py-2 text-sm text-yellow-700 hover:bg-gray-100">
                                <Pause size={14} className="mr-2" />
                                Tạm dừng
                              </button>
                            ) : campaign.status === "paused" ? (
                              <button className="flex items-center w-full px-4 py-2 text-sm text-green-700 hover:bg-gray-100">
                                <Play size={14} className="mr-2" />
                                Tiếp tục
                              </button>
                            ) : null}
                            <button className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-gray-100">
                              <Trash2 size={14} className="mr-2" />
                              Xóa
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="text-center py-12">
          <Target className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Không có chiến dịch nào
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Bắt đầu bằng cách tạo chiến dịch marketing đầu tiên của bạn.
          </p>
          <div className="mt-6">
            <Link
              to="/dashboard/campaigns/create"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
            >
              <Plus className="mr-2" size={16} />
              Tạo chiến dịch mới
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignsPage;
