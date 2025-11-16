import React from "react";
import { USERS } from "../../data/users";

const AdminCustomersView: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Daftar Pelanggan
      </h2>
      <div className="bg-white p-6 rounded-lg shadow">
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
            {USERS.map((user) => (
              <tr key={user.customer.id_pelanggan}>
                <td className="border px-1 py-2 text-center">
                  {user.customer.id_pelanggan}
                </td>
                <td className="border px-1 py-2 text-center">
                  {user.customer.nama}
                </td>
                <td className="border px-1 py-2 text-center">
                  {user.customer.alamat}
                </td>
                <td className="border px-1 py-2 text-center">
                  {user.customer.nomor_kwh}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCustomersView;