import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { USERS } from "../../data/users";
import type { BillingDetail } from "../../types";

const AdminBillingView: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [newItem, setNewItem] = useState({
    id_detail: "",
    id_pelanggan: "",
    id_tagihan: "",
    tanggal: "",
    biaya_admin: "",
    total: "",
  });

  const allBilling = USERS.flatMap((u) => u.billing);

  const q = state.searchQueryBilling.trim().toLowerCase();
  const filtered = q
    ? allBilling.filter((b) =>
        [
          b.id_detail,
          b.id_pelanggan,
          b.id_tagihan,
          b.tanggal,
          b.biaya_admin,
          b.total,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : allBilling;

  const handleAdd = () => {
    if (
      !newItem.id_detail ||
      !newItem.id_pelanggan ||
      !newItem.id_tagihan ||
      !newItem.tanggal ||
      !newItem.biaya_admin ||
      !newItem.total
    ) {
      alert("Semua field harus diisi.");
      return;
    }
    const exists = allBilling.some((b) => b.id_detail === newItem.id_detail);
    if (exists) {
      alert("ID Detail sudah ada.");
      return;
    }
    // In a real app, you would update the backend and then the state
    alert(`Data detail tagihan ${newItem.id_detail} berhasil ditambahkan.`);
    setNewItem({
      id_detail: "",
      id_pelanggan: "",
      id_tagihan: "",
      tanggal: "",
      biaya_admin: "",
      total: "",
    });
  };

  const handleEdit = (item: BillingDetail) => {
    // <-- Di sini, ganti `any` menjadi `BillingDetail`
    dispatch({
      type: "SET_CRUD_ACTION",
      payload: { action: "update", type: "billing", item },
    });
  };

  const handleDelete = (id: string) => {
    if (
      window.confirm("Apakah Anda yakin ingin menghapus detail tagihan ini?")
    ) {
      // In a real app, you would delete from the backend first
      alert(`Detail tagihan ${id} berhasil dihapus.`);
    }
  };

  const handleSaveEdit = () => {
    if (!state.currentBillingItem) return;
    // In a real app, you would send the update to the backend
    alert(
      `Detail tagihan ${state.currentBillingItem.id_detail} berhasil diubah.`
    );
    dispatch({
      type: "SET_CRUD_ACTION",
      payload: { action: null, type: "billing" },
    });
  };

  const handleCancelEdit = () => {
    dispatch({
      type: "SET_CRUD_ACTION",
      payload: { action: null, type: "billing" },
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Data Detail Tagihan
      </h2>

      <div className="mb-4 flex flex-col md:flex-row md:items-center md:space-x-4">
        <input
          type="text"
          placeholder="Cari id_detail, id_pelanggan, id_tagihan, dll..."
          className="w-full md:w-1/2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={state.searchQueryBilling}
          onChange={(e) =>
            dispatch({
              type: "SET_SEARCH_QUERY_BILLING",
              payload: e.target.value,
            })
          }
        />
        <button
          onClick={() =>
            dispatch({ type: "SET_SEARCH_QUERY_BILLING", payload: "" })
          }
          className="mt-2 md:mt-0 md:ml-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Clear
        </button>
      </div>

      {/* Form Tambah */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h3 className="text-lg font-semibold mb-2">
          Tambah Detail Tagihan Baru
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-2">
          <input
            type="text"
            placeholder="ID Detail"
            className="px-3 py-1 border rounded"
            value={newItem.id_detail}
            onChange={(e) =>
              setNewItem({ ...newItem, id_detail: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="ID Pelanggan"
            className="px-3 py-1 border rounded"
            value={newItem.id_pelanggan}
            onChange={(e) =>
              setNewItem({ ...newItem, id_pelanggan: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="ID Tagihan"
            className="px-3 py-1 border rounded"
            value={newItem.id_tagihan}
            onChange={(e) =>
              setNewItem({ ...newItem, id_tagihan: e.target.value })
            }
          />
          <input
            type="date"
            placeholder="Tanggal"
            className="px-3 py-1 border rounded"
            value={newItem.tanggal}
            onChange={(e) =>
              setNewItem({ ...newItem, tanggal: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Biaya Admin"
            className="px-3 py-1 border rounded"
            value={newItem.biaya_admin}
            onChange={(e) =>
              setNewItem({ ...newItem, biaya_admin: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Total"
            className="px-3 py-1 border rounded"
            value={newItem.total}
            onChange={(e) => setNewItem({ ...newItem, total: e.target.value })}
          />
        </div>
        <button
          onClick={handleAdd}
          className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Tambah
        </button>
      </div>

      {/* Form Edit */}
      {state.currentCrudAction === "update" && state.currentBillingItem && (
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h3 className="text-lg font-semibold mb-2">Edit Detail Tagihan</h3>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-2">
            <input
              type="text"
              placeholder="ID Detail"
              className="px-3 py-1 border rounded"
              value={state.currentBillingItem.id_detail}
              disabled
            />
            <input
              type="text"
              placeholder="ID Pelanggan"
              className="px-3 py-1 border rounded"
              value={state.currentBillingItem.id_pelanggan}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "billing",
                    item: {
                      ...state.currentBillingItem,
                      id_pelanggan: e.target.value,
                    } as BillingDetail,
                  },
                })
              }
            />
            <input
              type="text"
              placeholder="ID Tagihan"
              className="px-3 py-1 border rounded"
              value={state.currentBillingItem.id_tagihan}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "billing",
                    item: {
                      ...state.currentBillingItem,
                      id_tagihan: e.target.value,
                    } as BillingDetail,
                  },
                })
              }
            />
            <input
              type="date"
              placeholder="Tanggal"
              className="px-3 py-1 border rounded"
              value={state.currentBillingItem.tanggal}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "billing",
                    item: {
                      ...state.currentBillingItem,
                      tanggal: e.target.value,
                    } as BillingDetail,
                  },
                })
              }
            />
            <input
              type="text"
              placeholder="Biaya Admin"
              className="px-3 py-1 border rounded"
              value={state.currentBillingItem.biaya_admin}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "billing",
                    item: {
                      ...state.currentBillingItem,
                      biaya_admin: e.target.value,
                    } as BillingDetail,
                  },
                })
              }
            />
            <input
              type="text"
              placeholder="Total"
              className="px-3 py-1 border rounded"
              value={state.currentBillingItem.total}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "billing",
                    item: {
                      ...state.currentBillingItem,
                      total: e.target.value,
                    } as BillingDetail,
                  },
                })
              }
            />
          </div>
          <button
            onClick={handleSaveEdit}
            className="mt-2 mr-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Simpan
          </button>
          <button
            onClick={handleCancelEdit}
            className="mt-2 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Batal
          </button>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-blue-500">
              <th className="border border-black text-white px-1 py-2">
                ID Detail
              </th>
              <th className="border border-black text-white px-1 py-2">
                ID Pelanggan
              </th>
              <th className="border border-black text-white px-1 py-2">
                ID Tagihan
              </th>
              <th className="border border-black text-white px-1 py-2">
                Tanggal
              </th>
              <th className="border border-black text-white px-1 py-2">
                Biaya Admin
              </th>
              <th className="border border-black text-white px-1 py-2">
                Total
              </th>
              <th className="border border-black text-white px-1 py-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((b) => (
                <tr key={b.id_detail}>
                  <td className="border px-1 py-2 text-center">
                    {b.id_detail}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    {b.id_pelanggan}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    {b.id_tagihan}
                  </td>
                  <td className="border px-1 py-2 text-center">{b.tanggal}</td>
                  <td className="border px-1 py-2 text-center">
                    {b.biaya_admin}
                  </td>
                  <td className="border px-1 py-2 text-center">{b.total}</td>
                  <td className="border px-1 py-2 text-center">
                    <button
                      onClick={() => handleEdit(b)}
                      className="text-blue-600 hover:underline mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(b.id_detail)}
                      className="text-red-600 hover:underline"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-4">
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

export default AdminBillingView;
