import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const ViewCustomer = () => {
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
    <div className="flex items-center justify-center m-auto  bg-gray-100 p-10">
      <div className="bg-white shadow-lg rounded-2xl w-[70%] p-3  ">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-9">
          About Customers
        </h2>

        <div className="space-x-3 text-gray-700 flex items-center justify-around ">
          <img
            className="w-[200px] rounded-2xl"
            src={customer.image}
            alt=""
          />
          <div className="">
            {/* First Line */}
            <div className="space-x-10 flex items-center border-0 border-dotted border-b-2 border-[#fc9b67] justify-between mb-4">
              <p>
                <span className="font-semibold text-gray-400">FullName <br /></span>{" "}
                <span className="font-semibold">{customer.Customer}</span>
              </p>
              {/* <span className="text-[#ea580c] block "></span> */}
              <p>
                <span className="font-semibold text-gray-400">Email <br /></span>{" "}
                <span className="font-semibold">{customer.email}</span>
              </p>
            </div>
            {/* second line  */}
            <div className="space-x-10 flex mb-4 border-0 border-b-2 border-dotted border-[#fc9b67]">
              <p>
                <span className="font-semibold text-gray-400">company <br /></span>
                <span className="font-semibold">{customer.company}</span>
              </p>
              <p>
                <span className="font-semibold text-left text-gray-400">Phone <br /></span>
                <span className="font-semibold">{customer.phone}</span>
              </p>
            </div>
            {/* third line  */}
            <div className="space-x-14 flex mb-4 border-0 border-b-2 border-dotted border-[#fc9b67]">
              <p>
                <span className="font-semibold text-gray-400">Gender <br /></span>
                <span className="font-semibold">{customer.gender}</span>
              </p>
              <p>
                <span className="font-semibold text-left text-gray-400">maritalStatus <br /></span>
                <span className="font-semibold">{customer.maritalStatus}</span>
              </p>
            </div>
            {/* fourth line  */}
            <div className="space-x-14 flex mb-4 border-0 border-b-2 border-dotted border-[#fc9b67]">
              <p>
                <span className="font-semibold text-gray-400">Country <br /></span>
                <span className="font-semibold">{customer.country}</span>
              </p>
              <p>
                <span className="font-semibold text-left text-gray-400">City <br /></span>
                <span className="font-semibold">{customer.city}</span>
              </p>
            </div>
            {/* fifth line  */}
            <div className="space-x-20 flex border-0 border-b-2 border-dotted border-[#fc9b67]">
              <p>
                <span className="font-semibold text-gray-400">State <br /></span>
                <span className="font-semibold">{customer.state}</span>
              </p>
              <p>
                <span className="font-semibold text-left text-gray-400">postalCode <br /></span>
                <span className="font-semibold">{customer.postalCode}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate("/dashboard/customers")}
            className="bg-gray-400 cursor-pointer hover:bg-gray-500 text-white px-4 py-2 rounded-md transition duration-200"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewCustomer;
