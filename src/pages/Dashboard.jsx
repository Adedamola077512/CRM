// import { Link } from 'react-router-dom'
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [customerData, setcustomerData] = useState([]);
  const [loading, setLoading] = useState(false);
  const totalCustomers = customerData.length;
  const totalActives = customerData.filter(
    (c) => c.status.toLowerCase() === "active"
  ).length;

  useEffect(() => {
    const getCustomers = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:3004/customers");
        if (response.status === 200) {
          setcustomerData(response.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    // 3s delay to show spinner
    setLoading(true);
    setTimeout(() => {
      getCustomers();
    }, 1000);
  }, []);

  return (
    <>
      {loading ? (
        <div className="flex-col gap-4 w-full flex items-center justify-center">
          <div className="w-28 h-28 border-8 text-blue-400 text-4xl mt-44 m-auto animate-spin border-gray-300 flex items-center justify-center border-t-blue-400 rounded-full">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              height="1em"
              width="1em"
              className="animate-ping"
            >
              <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"></path>
            </svg>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold">Dashboard</h1>
              <p className="text-sm text-slate-500">
                Overview of your business
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              ["Total Customers", totalCustomers],
              ["Total Active Customer", totalActives],
              ["Open Tickets", "24"],
              ["Avg. CSAT", "4.6/5"],
            ].map(([t, v]) => (
              <div
                key={t}
                className="bg-white dark:bg-slate-800 shadow rounded p-4"
              >
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {t}
                </p>
                <div className="text-2xl font-bold mt-2">{v}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 shadow rounded p-4">
              <h3 className="font-semibold mb-2">Recent Activity</h3>
              <div className="text-slate-500">Activity feed placeholder</div>
            </div>
            <div className="bg-white dark:bg-slate-800 shadow rounded p-4">
              <h3 className="font-semibold mb-2">Team Tasks</h3>
              <div className="text-slate-500">Tasks placeholder</div>
            </div>
          </div>

        </div>
      )}
    </>
  );
}
