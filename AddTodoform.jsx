import React, { useState } from "react";

function AddTodoform({ activityArr, setActivityArr }) {
  const [activity, setActivity] = useState("");

  const handleChange = (e) => setActivity(e.target.value);

  const handleAdd = () => {
    if (activity.trim() === "") return; // prevent empty activity
    setActivityArr([...activityArr, { id: activityArr.length + 1, activity }]);
    setActivity("");
  };

  return (
    <div className="mx-4 md:mx-10 my-6">
      {/* <h1 className="text-2xl md:text-3xl font-bold mb-4">Manage Activities</h1> */}

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
        <input
          type="text"
          placeholder="Enter your activity"
          value={activity}
          onChange={handleChange}
          className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
        />
        <button
          onClick={handleAdd}
          className="sm:ml-0 sm:rounded-r-md mt-2 sm:mt-0 bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600 transition"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default AddTodoform;