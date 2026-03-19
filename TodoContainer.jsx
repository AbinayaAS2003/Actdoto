import React, { useState } from "react";
import AddTodoform from "./AddTodoform";
import TodoList from "./TodoList";

function TodoContainer() {

  const [activityArr, setActivityArr] = useState([
    {
      id: 1,
      activity: "Go for a restaurant"
    },
    {
      id: 2,
      activity: "Get back to work"
    },
    {
      id: 3,
      activity: "Gather everyone"
    }
  ]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4">

      {/* Add Activity Section */}
      <div className="bg-white w-full lg:w-1/3 p-5 rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-xl font-bold mb-4 text-gray-700">
          Manage Activity
        </h2>

        <AddTodoform
          activityArr={activityArr}
          setActivityArr={setActivityArr}
        />
      </div>

      {/* Todo List Section */}
      <div className="w-full lg:w-2/3">
        <TodoList
          activityArr={activityArr}
          setActivityArr={setActivityArr}
        />
      </div>

    </div>
  );
}

export default TodoContainer;