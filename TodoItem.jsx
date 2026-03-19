import React from "react";

function TodoItem(props) {

  const activityArr = props.activityArr;
  const setActivityArr = props.setActivityArr;

  const handleDelete = function (deletedid) {
    const updatedArr = activityArr.filter(function (item) {
      if (item.id === deletedid) {
        return false;
      } else {
        return true;
      }
    });

    setActivityArr(updatedArr);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-50 p-3 md:p-4 rounded-lg shadow-sm hover:bg-gray-100 transition">

      <p className="text-gray-700 font-medium text-sm md:text-base">
        {props.index + 1}. {props.item.activity}
      </p>

      <button
        className="mt-2 sm:mt-0 bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 transition"
        onClick={() => handleDelete(props.item.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default TodoItem;