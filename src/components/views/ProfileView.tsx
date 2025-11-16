import React from "react";
import { useAppContext } from "../../context/AppContext";

const ProfileView: React.FC = () => {
  const { state } = useAppContext();

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800">Pelanggan</h2>
      <div className="mt-4 bg-white p-6 rounded-lg shadow">
        {!state.currentUser ? (
          <p>Silakan login untuk melihat data pelanggan.</p>
        ) : (
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-blue-500">
                <th className="border border-black text-white px-1 py-2">
                  ID Pelanggan
                </th>
                <th className="border border-black text-white px-1 py-2">
                  Nama
                </th>
                <th className="border border-black text-white px-1 py-2">
                  Alamat
                </th>
                <th className="border border-black text-white px-1 py-2">
                  Nomor KWH
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-1 py-2 text-center">
                  {state.currentUser.customer.id_pelanggan}
                </td>
                <td className="border px-1 py-2 text-center">
                  {state.currentUser.customer.nama}
                </td>
                <td className="border px-1 py-2 text-center">
                  {state.currentUser.customer.alamat}
                </td>
                <td className="border px-1 py-2 text-center">
                  {state.currentUser.customer.nomor_kwh}
                </td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProfileView;