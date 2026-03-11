import React from "react";

const AddressCard = () => {
  return (
    <div className="bg-white shadow-md rounded-lg p-5 border border-gray-200 w-full">
      
      <div className="space-y-3">

        <p className="text-lg font-semibold text-gray-800">
          Raam Kapoor
        </p>

        <p className="text-gray-600">
          Mumbai, GokulDham Market, 40001
        </p>

        <div className="pt-2 border-t">
          <p className="text-sm font-semibold text-gray-700">
            Phone Number
          </p>

          <p className="text-gray-600">
            6200305153
          </p>
        </div>

      </div>

    </div>
  );
};

export default AddressCard;