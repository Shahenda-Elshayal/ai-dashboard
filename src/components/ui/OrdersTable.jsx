import React from "react";
import OrderStatusBadge from "./OrderStatusBadge";

function OrdersTable({ orders, onViewOrder }) {
  const ViewIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom overflow-hidden">
      <div className="p-[20px] border-b border-[#E4E4E4]">
        <h3 className="text-[16px] font-semibold text-[#0B0B0B]">Orders List</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-shade-grey">
            <tr>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Material
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Total Value
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                CO₂ Impact
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#E4E4E4]">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-shade-grey transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-medium text-[#0B0B0B]">
                    {order.orderId}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {order.date}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {order.material}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {order.quantity}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-semibold text-[#0B0B0B]">
                    {order.totalValue}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`text-[14px] font-semibold ${
                      order.co2Impact < 0
                        ? "text-primary-color"
                        : "text-[#0A0A0A]"
                    }`}
                  >
                    {order.co2Impact} tCO₂e
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => onViewOrder(order.id)}
                    className="flex items-center gap-1.5 text-[14px] font-medium text-primary-color hover:opacity-80 transition-opacity"
                  >
                    {ViewIcon}
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrdersTable;

