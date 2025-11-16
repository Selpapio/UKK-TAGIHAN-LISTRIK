import React from "react";
import { useAppContext } from "../../context/AppContext";

const SettingsView: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const details = state.currentUser ? state.currentUser.billing : [];

  const q = state.searchQuery.trim().toLowerCase();
  const filtered = q
    ? details.filter((d) =>
        [
          d.id_detail,
          d.id_pelanggan,
          d.total, // Ganti dari d.tagihan
          d.tanggal,
          d.biaya_admin,
          d.total,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : details;

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800">Detail Tagihan</h2>
      <div className="mt-4 bg-white p-6 rounded-lg shadow">
        {/* Search bar */}
        <div className="mb-4 flex flex-col md:flex-row md:items-center md:space-x-4">
          <input
            type="text"
            placeholder="Cari id_detail, id_pelanggan, tagihan, atau tanggal..."
            className="w-full md:w-1/2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={state.searchQuery}
            onChange={(e) => dispatch({ type: "SET_SEARCH_QUERY", payload: e.target.value })}
          />
          <button
            onClick={() => dispatch({ type: "SET_SEARCH_QUERY", payload: "" })}
            className="mt-2 md:mt-0 md:ml-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Clear
          </button>
        </div>

        <table className="w-full table-auto">
          <thead>
            <tr className="bg-blue-500">
              <th className="border border-black  text-white px-1 py-2">
                id_detail
              </th>
              <th className="border border-black  text-white px-1 py-2">
                id_pelanggan
              </th>
              <th className="border border-black  text-white px-1 py-2">
                Tagihan
              </th>
              <th className="border border-black  text-white px-1 py-2">
                Tanggal Pembayaran
              </th>
              <th className="border border-black  text-white px-1 py-2">
                Biaya Admin
              </th>
              <th className="border border-black  text-white px-1 py-2">
                Total Bayar
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((row) => (
                <tr key={row.id_detail}>
                  <td className="border px-1 py-2 text-center">
                    {row.id_detail}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    {row.id_pelanggan}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    {row.total} {/* Ganti dari row.tagihan */}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    {row.tanggal}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    {row.biaya_admin}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    {row.total}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-4">
                  Tidak ada hasil yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SettingsView;