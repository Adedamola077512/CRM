import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const DeleteCustomer = () => {
  const [customer, setcustomer] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch single customer
  useEffect(() => {
    const getSingleData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3004/customers/${id}`
        );
        setcustomer(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    getSingleData();
  }, [id]);

  // Handle delete
  const handleDeleteData = async () => {
    try {
      if (window.confirm("Are you sure you want to delete this customer?")) {
        await axios.delete(`http://localhost:3004/customers/${id}`);
        navigate("/");
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  if (!customer)
    return (
      // <!-- From Uiverse.io by TamaniPhiri -->
      <div class="flex-col gap-4 w-full flex items-center justify-center">
        <div class="w-28 h-28 border-8 text-blue-400 text-4xl animate-spin border-gray-300 flex items-center justify-center border-t-blue-400 rounded-full">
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
    );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm sm:max-w-md text-center">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Delete Customers Data
        </h2>

        <div className="space-y-3 text-gray-700">
          <img
            className="w-[100px] h-[100px] m-auto rounded-full"
            src={customer.image}
            alt=""
          />
          <p>
            <span className="font-semibold">First Name:</span>{" "}
            {customer.Customer}
          </p>
          <p>
            <span className="font-semibold">email:</span> {customer.email}
          </p>
          <p>
            <span className="font-semibold">Phone:</span> {customer.phone}
          </p>
          {/* <p>
            <span className="font-semibold">Phone:</span> {customer.phone}
          </p> */}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate("/dashboard/customers")}
            className="bg-gray-400 cursor-pointer hover:bg-gray-500 text-white px-4 py-2 rounded-md transition duration-200"
          >
            Cancel
          </button>

          <button
            onClick={handleDeleteData}
            className="bg-red-500 cursor-pointer hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteCustomer;
