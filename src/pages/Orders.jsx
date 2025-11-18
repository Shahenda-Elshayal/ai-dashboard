import React, { useState, useMemo } from "react";
import OrderSummaryCard from "../components/ui/OrderSummaryCard";
import OrdersSearchBar from "../components/ui/OrdersSearchBar";
import OrdersTable from "../components/ui/OrdersTable";
import CO2ImpactSummary from "../components/ui/CO2ImpactSummary";

function Orders() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Icons for summary cards
  const ShoppingCartIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
  );

  const CheckmarkIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );

  const ChartIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#4A90E2"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );

  const LeafIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 11"></path>
    </svg>
  );

  // Orders data
  const allOrders = [
    {
      id: 1,
      orderId: "ORD-2025-001",
      date: "2025-01-15",
      material: "Recycled Steel",
      quantity: "5,000 kg",
      totalValue: "$12,500",
      status: "completed",
      co2Impact: -2.3,
    },
    {
      id: 2,
      orderId: "ORD-2025-002",
      date: "2025-01-14",
      material: "Sustainable Timber",
      quantity: "2,500 m³",
      totalValue: "$375,000",
      status: "pending",
      co2Impact: -1.8,
    },
    {
      id: 3,
      orderId: "ORD-2025-003",
      date: "2025-01-13",
      material: "Recycled Plastic",
      quantity: "3,200 kg",
      totalValue: "$5,760",
      status: "completed",
      co2Impact: -1.2,
    },
    {
      id: 4,
      orderId: "ORD-2025-004",
      date: "2025-01-12",
      material: "Solar Panels",
      quantity: "150 units",
      totalValue: "$37,500",
      status: "in-transit",
      co2Impact: -5.4,
    },
    {
      id: 5,
      orderId: "ORD-2025-005",
      date: "2025-01-11",
      material: "Organic Fertilizer",
      quantity: "1,800 kg",
      totalValue: "$5,760",
      status: "cancelled",
      co2Impact: 0,
    },
  ];

  // Filter orders based on search and status
  const filteredOrders = useMemo(() => {
    return allOrders.filter((order) => {
      const matchesSearch =
        order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.material.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  // Calculate summary data
  const summaryData = useMemo(() => {
    const totalOrders = allOrders.length;
    const completed = allOrders.filter((o) => o.status === "completed").length;
    const totalValue = allOrders.reduce((sum, order) => {
      const value = parseFloat(order.totalValue.replace(/[^0-9.]/g, ""));
      return sum + value;
    }, 0);
    const totalCO2 = allOrders.reduce((sum, order) => sum + order.co2Impact, 0);

    return {
      totalOrders,
      completed,
      totalValue: `$${(totalValue / 1000).toFixed(1)}K`,
      co2Avoided: Math.abs(totalCO2).toFixed(1),
      totalCO2Impact: totalCO2.toFixed(1),
    };
  }, []);

  const handleViewOrder = (orderId) => {
    console.log("View order:", orderId);
    // Add your logic here (e.g., navigate to order details, open modal)
  };

  const handleExport = () => {
    console.log("Export orders");
    // Add your logic here (e.g., export to CSV, PDF)
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-semibold text-[#0B0B0B] mb-2">
          Vendor Orders
        </h1>
        <p className="text-[14px] font-normal text-[#737373]">
          Manage sales orders and track their carbon impact.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <OrderSummaryCard
          title="Total Orders"
          value={summaryData.totalOrders}
          icon={ShoppingCartIcon}
        />
        <OrderSummaryCard
          title="Completed"
          value={summaryData.completed}
          icon={CheckmarkIcon}
        />
        <OrderSummaryCard
          title="Total Value"
          value={summaryData.totalValue}
          icon={ChartIcon}
        />
        <OrderSummaryCard
          title="CO₂ Avoided"
          value={`${summaryData.co2Avoided} t`}
          icon={LeafIcon}
        />
      </div>

      {/* Search and Filter Bar */}
      <OrdersSearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onExport={handleExport}
      />

      {/* Orders Table */}
      <OrdersTable orders={filteredOrders} onViewOrder={handleViewOrder} />

      {/* CO₂ Impact Summary */}
      <CO2ImpactSummary totalImpact={`${summaryData.totalCO2Impact}`} />
    </div>
  );
}

export default Orders;
