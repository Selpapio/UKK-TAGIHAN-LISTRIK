import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { USERS } from "../../data/users";
import type { Tagihan } from "../../types";

const AdminTagihanView: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [newItem, setNewItem] = useState({
    id_tagihan: "",
    bulan: "",
    tahun: "",
    jumlah_meter: "",
    tarif_perkwh: "",
  });

  const allTagihan = USERS.flatMap((u) => u.tagihan);

  const q = state.searchQueryTagihan.trim().toLowerCase();
  const filtered = q
    ? allTagihan.filter((t) =>
        [t.id_tagihan, t.bulan, t.tahun, t.jumlah_meter, t.tarif_perkwh]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : allTagihan;

  const handleAdd = () => {
    if (
      !newItem.id_tagihan ||
      !newItem.bulan ||
      !newItem.tahun ||
      !newItem.jumlah_meter ||
      !newItem.tarif_perkwh
    ) {
      alert("Semua field harus diisi.");
      return;
    }
    const exists = allTagihan.some((t) => t.id_tagihan === newItem.id_tagihan);
    if (exists) {
      alert("ID Tagihan sudah ada.");
      return;
    }
    // In a real app, you would update the backend and then the state
    alert(`Data tagihan ${newItem.id_tagihan} berhasil ditambahkan.`);
    setNewItem({
      id_tagihan: "",
      bulan: "",
      tahun: "",
      jumlah_meter: "",
      tarif_perkwh: "",
    });
  };

  const handleEdit = (item: Tagihan) => {
    // <-- Di sini, ganti `any` menjadi `Tagihan`
    dispatch({
      type: "SET_CRUD_ACTION",
      payload: { action: "update", type: "tagihan", item },
    });
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus tagihan ini?")) {
      // In a real app, you would delete from the backend first
      alert(`Tagihan ${id} berhasil dihapus.`);
    }
  };

  const handleSaveEdit = () => {
    if (!state.currentTagihanItem) return;
    // In a real app, you would send the update to the backend
    alert(`Tagihan ${state.currentTagihanItem.id_tagihan} berhasil diubah.`);
    dispatch({
      type: "SET_CRUD_ACTION",
      payload: { action: null, type: "tagihan" },
    });
  };

  const handleCancelEdit = () => {
    dispatch({
      type: "SET_CRUD_ACTION",
      payload: { action: null, type: "tagihan" },
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Data Tagihan</h2>

      <div className="mb-4 flex flex-col md:flex-row md:items-center md:space-x-4">
        <input
          type="text"
          placeholder="Cari id_tagihan, bulan, tahun, dll..."
          className="w-full md:w-1/2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={state.searchQueryTagihan}
          onChange={(e) =>
            dispatch({
              type: "SET_SEARCH_QUERY_TAGIHAN",
              payload: e.target.value,
            })
          }
        />
        <button
          onClick={() =>
            dispatch({ type: "SET_SEARCH_QUERY_TAGIHAN", payload: "" })
          }
          className="mt-2 md:mt-0 md:ml-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Clear
        </button>
      </div>

      {/* Form Tambah */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h3 className="text-lg font-semibold mb-2">Tambah Tagihan Baru</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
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
            type="text"
            placeholder="Bulan"
            className="px-3 py-1 border rounded"
            value={newItem.bulan}
            onChange={(e) => setNewItem({ ...newItem, bulan: e.target.value })}
          />
          <input
            type="text"
            placeholder="Tahun"
            className="px-3 py-1 border rounded"
            value={newItem.tahun}
            onChange={(e) => setNewItem({ ...newItem, tahun: e.target.value })}
          />
          <input
            type="text"
            placeholder="Jumlah Meter"
            className="px-3 py-1 border rounded"
            value={newItem.jumlah_meter}
            onChange={(e) =>
              setNewItem({ ...newItem, jumlah_meter: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Tarif Per KWH"
            className="px-3 py-1 border rounded"
            value={newItem.tarif_perkwh}
            onChange={(e) =>
              setNewItem({ ...newItem, tarif_perkwh: e.target.value })
            }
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
      {state.currentCrudAction === "update" && state.currentTagihanItem && (
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h3 className="text-lg font-semibold mb-2">Edit Tagihan</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
            <input
              type="text"
              placeholder="ID Tagihan"
              className="px-3 py-1 border rounded"
              value={state.currentTagihanItem.id_tagihan}
              disabled
            />
            <input
              type="text"
              placeholder="Bulan"
              className="px-3 py-1 border rounded"
              value={state.currentTagihanItem.bulan}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "tagihan",
                    item: {
                      ...state.currentTagihanItem,
                      bulan: e.target.value,
                    } as Tagihan,
                  },
                })
              }
            />
            <input
              type="text"
              placeholder="Tahun"
              className="px-3 py-1 border rounded"
              value={state.currentTagihanItem.tahun}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "tagihan",
                    item: {
                      ...state.currentTagihanItem,
                      tahun: e.target.value,
                    } as Tagihan,
                  },
                })
              }
            />
            <input
              type="text"
              placeholder="Jumlah Meter"
              className="px-3 py-1 border rounded"
              value={state.currentTagihanItem.jumlah_meter}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "tagihan",
                    item: {
                      ...state.currentTagihanItem,
                      jumlah_meter: e.target.value,
                    } as Tagihan,
                  },
                })
              }
            />
            <input
              type="text"
              placeholder="Tarif Per KWH"
              className="px-3 py-1 border rounded"
              value={state.currentTagihanItem.tarif_perkwh}
              onChange={(e) =>
                dispatch({
                  type: "SET_CRUD_ACTION",
                  payload: {
                    action: "update",
                    type: "tagihan",
                    item: {
                      ...state.currentTagihanItem,
                      tarif_perkwh: e.target.value,
                    } as Tagihan,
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
                ID Tagihan
              </th>
              <th className="border border-black text-white px-1 py-2">
                Bulan
              </th>
              <th className="border border-black text-white px-1 py-2">
                Tahun
              </th>
              <th className="border border-black text-white px-1 py-2">
                Jumlah Meter
              </th>
              <th className="border border-black text-white px-1 py-2">
                Tarif Per KWH
              </th>
              <th className="border border-black text-white px-1 py-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((t) => (
                <tr key={t.id_tagihan}>
                  <td className="border px-1 py-2 text-center">
                    {t.id_tagihan}
                  </td>
                  <td className="border px-1 py-2 text-center">{t.bulan}</td>
                  <td className="border px-1 py-2 text-center">{t.tahun}</td>
                  <td className="border px-1 py-2 text-center">
                    {t.jumlah_meter}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    {t.tarif_perkwh}
                  </td>
                  <td className="border px-1 py-2 text-center">
                    <button
                      onClick={() => handleEdit(t)}
                      className="text-blue-600 hover:underline mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(t.id_tagihan)}
                      className="text-red-600 hover:underline"
                    >
                      Hapus
                    </button>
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

export default AdminTagihanView;
