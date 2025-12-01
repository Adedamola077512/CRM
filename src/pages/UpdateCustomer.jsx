import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";

const UpdateCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      Customer: "",
      email: "",
      phone: "",
    },
  });

  // ✅ Fetch single customer by ID
  useEffect(() => {
    const fetchSingleCustomer = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3004/customers/${id}`
        );
        reset(response.data);
      } catch (error) {
        console.error("Error fetching customer:", error.messemail);
      }
    };

    fetchSingleCustomer();
  }, [id, reset]);

  // ✅ Update customer by ID
  const onSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:3004/customers/${id}`, data);
      navigate("/");
    } catch (error) {
      console.error("Error updating customer:", error.messemail);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4 sm:p-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-white shadow-lg rounded-2xl p-6"
      >
        <div className="rounded-2xl p-1 w-full max-w-sm">
          <div className="border-b border-gray-900/10 pb-12">
            <h2 className="text-3xl font-bold text-center text-gray-900">
              Update Customer Data
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-3 ">
                <label
                  htmlFor="Customer"
                  className="block text-sm mb-2 font-medium text-gray-900"
                >
                  First Name
                </label>
                <input
                  id="Customer"
                  type="text"
                  {...register("Customer", {
                    required: "First name is required",
                  })}
                  className="p-2 border-0 border-b shadow shadow-orange-600 border-gray-600 rounded-md"
                />
                {errors.Customer && (
                  <span className="text-red-500 text-sm">
                    {errors.Customer.messemail}
                  </span>
                )}
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="p-2 border-0 border-b  shadow-orange-600 shadow border-gray-600 rounded-md"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label
                  htmlFor="company"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Company
                </label>
                <input
                  id="company"
                  type="text"
                  {...register("company")}
                  className="p-2 border-0 border-b shadow shadow-orange-600 border-gray-600 rounded-md"
                />
              </div>
              <div className="sm:col-span-3">
                <label
                  htmlFor="phone"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  type="text"
                  {...register("phone")}
                  className="p-2 border-0 border-b shadow shadow-orange-600 border-gray-600 rounded-md"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-x-6">
          <Link to="/dashboard/customers">
            <button
              type="button"
              className="text-sm font-semibold text-gray-900"
            >
              Cancel
            </button>
          </Link>
          {/* <Link to="/"> */}
          <button
            type="submit"
            className="rounded-md bg-[#ea580c] px-3 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600"
          >
            Update
          </button>
          {/* </Link> */}
        </div>
      </form>
    </div>
  );
};

export default UpdateCustomer;
