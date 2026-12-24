import React from 'react';
import { Trash2, ShieldAlert } from 'lucide-react';
import { formatCurrency, formatRateLabel } from '../utils/formatters';

export default function AdminDashboard({ listings, onDeleteListing }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-24 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2.5">
        <ShieldAlert className="h-6 w-6 text-[#0071E3]" />
        <div>
          <h1 className="text-2xl font-bold text-[#1D1D1F]">Admin Moderation Panel</h1>
          <p className="text-xs text-[#86868B]">Remove spam, fake ads, or expired listings</p>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-[#F5F5F7] text-xs uppercase text-[#86868B]">
              <tr>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {listings.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/70">
                  <td className="px-4 py-3 font-medium text-[#1D1D1F]">{item.title}</td>
                  <td className="px-4 py-3 capitalize text-[#86868B]">{item.category}</td>
                  <td className="px-4 py-3 text-[#86868B]">{item.city}</td>
                  <td className="px-4 py-3 text-[#1D1D1F]">
                    {formatCurrency(item.price)} {formatRateLabel(item.rateType)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteListing(item.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-600 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}