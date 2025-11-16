import React from "react";

const DashboardView: React.FC = () => {
  return (
    <div>
      <p className="mt-2 text-gray-600">
        Halo Pelanggan!, Selamat datang di Beranda!.
      </p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"></div>
    </div>
  );
};

export default DashboardView; // <-- Pastikan ini ada