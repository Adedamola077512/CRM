// import { useState } from "react";
import { useState, useEffect } from "react";
// import { BiLoaderCircle } from "react-icons/bi";
import axios from "axios";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { Link } from "react-router-dom";

export default function Customers() {
  const [customerData, setcustomerData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [search, setsearch] = useState("");
  // const [filterCustomer, ]
  const [newCustomer, setNewCustomer] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    status: "Active",
  });

  useEffect(() => {
    const getCustomers = async () => {
      try {
        // it was turn our sycn to async 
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
    setLoading(true);
    setTimeout(() => {
      getCustomers();
    }, 3000);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const filteredCustomers = customerData.filter((item) =>
    item.Customer.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3004/customers",
        newCustomer
      );
      if (res.status === 201) {
        setcustomerData([...customerData, res.data]);
        setShowForm(false);
        setNewCustomer({
          name: "",
          email: "",
          phone: "",
          company: "",
          status: "Active",
        });
      }
    } catch (error) {
      console.error("Error adding customer:", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Customers</h1>

        {/* input fuild */}
        <input
          placeholder="Search"
          className="px-3 py-2 w-[400px] border rounded outline-none"
          value={search}
          onChange={(e) => setsearch(e.target.value)}
        />
        <div className="flex items-center gap-2">
          <div class="bg-neutral-primary-medium border-t border-default-medium p-2 rounded-b-base">
            <button
              type="button"
              onClick={() => setShowForm(true)}
              class="inline-flex items-center bg-[#ea580c] w-full justify-center text-white bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none"
            >
              <svg
                class="w-3.5 h-3.5 me-1.5 -ms-0.5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 12h4m-2 2v-4M4 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
              </svg>
              Add new user
            </button>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="">
        {loading ? (
          <div class="flex-col gap-4 w-fullflex items-center justify-center">
            <div class="w-28 h-28 border-8 text-blue-400 text-4xl mt-44 m-auto animate-spin border-gray-300 flex items-center justify-center border-t-blue-400 rounded-full">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                height="1em"
                width="1em"
                class="animate-ping"
              >
                <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"></path>
              </svg>
            </div>
          </div>
        ) : (
          <table className="min-w-full text-left">
            <thead className="border-b">
              <tr>
                <th className=" py-3 text-gray-500">ID</th>
                <th className="px-4 py-3 text-gray-500">Full Name </th>
                <th className="px-4 py-3 text-gray-500">Email</th>
                <th className="px-4 py-3 text-gray-500">country</th>
                <th className="px-4 py-3 text-gray-500">company</th>
                <th className="px-4 py-3 text-gray-500">Phone</th>
                {/* <th className="px-4 py-3 text-gray-500">Sex</th> */}
                <th className="px-4 py-3 text-gray-500">Status</th>
                <th className="px-4 py-3 text-gray-500 text-center">Actions</th>
              </tr>
            </thead>
            <tbody >
              {filteredCustomers.map(
                ({ id, image, Customer, company, email, country, phone, status }) => (
                  <tr
                    key={id}
                    className="border-b hover:bg-gray-50 dark:hover:bg-slate-700"
                  >
                    <td className=" py-3">{id}</td>
                    <td className="px-4 py-8 flex justify-content-between items-center gap-3">
                      <img
                        src={image}
                        alt={Customer}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <span className="">{Customer}</span>
                    </td>
                    <td className="px-4 py-3">{email}</td>
                    <td className="px-4 py-3">{country}</td>
                    <td className="px-4 py3">{company}</td>
                    <td className="px-4 py-3">{phone}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="text-center">
                      {/* <span className="p-2 m-1 bg-[#e9a986] rounded-lg">
                        <Link to={`/viewcustomer/${id}`}>👁️</Link>
                      </span> */}
                      <Menu as="div" className="relative inline-block">
                        <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring-1 inset-ring-white/5 hover:bg-white/20">
                          <svg
                            className="w-6 h-6 text-[#ea580c]"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <path
                              stroke="currentColor"
                              stroke-linecap="round"
                              stroke-width="3"
                              d="M12 6h.01M12 12h.01M12 18h.01"
                            />
                          </svg>
                        </MenuButton>

                        <MenuItems  
                          transition
                          className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-gray-200 outline-1 -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                        >
                          <div className="py-1 text-left">
                            <MenuItem>
                              <a
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-500 data-focus:bg-white/5 data-focus:text-white data-focus:outline-hidden hover:underline"
                              >
                                <Link to={`/dashboard/viewcustomer/${id}`}>View</Link>
                              </a>
                            </MenuItem>
                            <MenuItem>
                              <a
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-500 data-focus:bg-white/5 data-focus:text-white data-focus:outline-hidden hover:underline"
                              >
                                <Link to={`/dashboard/updatecustomer/${id}`}>Update</Link>
                              </a>
                            </MenuItem>
                            <MenuItem>
                              <a
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-500 data-focus:bg-white/5 data-focus:text-white data-focus:outline-hidden hover:underline"
                              >
                                <Link to={`/dashboard/deletecustomer/${id}`}>Delete</Link>
                              </a>
                            </MenuItem>
                          </div>
                        </MenuItems>
                      </Menu>
                      {/* <span className="p-2 m-1 bg-[#e9a986] rounded-lg">
                        <Link to={`/updatecustomer/${id}`}>🖊️</Link>
                      </span> */}
                      {/* <span className="p-2 m-1 bg-[#e9a986] rounded-lg cursor-pointer">
                        {" "}
                        <Link to={`/deletecustomer/${id}`}>❌</Link>
                      </span> */}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Add Customer Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded shadow-lg w-full max-w-md">
            <h2 className="text-2xl font-semibold mb-4">Add New Customer</h2>
            <form onSubmit={handleAddCustomer} className="space-y-3">
              <input
                name="id"
                placeholder="Enter id"
                type="number"
                value={newCustomer.id}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded"
                required
              />
              <input
                name="Customer"
                placeholder="Full Name"
                value={newCustomer.Customer}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded"
                required
              />
              <input
                name="image"
                placeholder="Company"
                value={newCustomer.company}
                type="text"
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                value={newCustomer.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded"
                required
              />
              <input
                name="phone"
                placeholder="Phone"
                value={newCustomer.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded"
                required
              />
              {/* <input
                name="company"
                placeholder="Company"
                value={newCustomer.company}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded"
                required
              /> */}
              <select
                name="status"
                value={newCustomer.status}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-[#ea580c] text-white hover:bg-[#f1661b]"
                >
                  Add Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
