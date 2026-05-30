import { useEffect, useState } from "react";
import api from "../../services/api";

const Reports = () => {

  const [reports, setReports] = useState([]);

  const fetchReports = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await api.get(
        "/reports",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReports(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchReports();

  }, []);

  return (

    <div>

      {/* HEADER */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Reports
        </h1>

        <p className="text-slate-500 mt-2">
          Manage inventory reports submitted by warehouse staff.
        </p>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-50">

            <tr>

              <th className="text-left p-5">
                Petugas
              </th>

              <th className="text-left p-5">
                Produk
              </th>

              <th className="text-left p-5">
                Jenis Laporan
              </th>

              <th className="text-left p-5">
                Prioritas
              </th>

              <th className="text-left p-5">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {reports.map((report) => (

              <tr
                key={report.id}
                className="border-t border-slate-100"
              >

                <td className="p-5">
                  {report.petugas}
                </td>

                <td className="p-5">
                  {report.productName}
                </td>

                <td className="p-5">
                  {report.reportType}
                </td>

                <td className="p-5">
                  {report.priority}
                </td>

                <td className="p-5">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
                    ${
                      report.status === "Resolved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {report.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default Reports;