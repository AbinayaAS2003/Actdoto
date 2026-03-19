import React from "react";
import TodoItem from "./TodoItem";

function TodoList(props) {
  const { activityArr, setActivityArr } = props;

  return (
    <div className="bg-white w-full lg:w-2/3 rounded-2xl mt-4 mx-2 md:mx-5 p-4 md:p-6 shadow-xl border border-gray-200 flex-grow">

      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
        Today's Activity
      </h1>

      {activityArr.length === 0 ? (
        <p className="text-gray-500 italic text-sm md:text-base">
          You have not added any activity yet
        </p>
      ) : null}

      {/* Activity List */}
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {activityArr.map(function (item, index) {
          return (
            <TodoItem
              key={item.id}
              item={item}
              index={index}
              activityArr={activityArr}
              setActivityArr={setActivityArr}
            />
          );
        })}
      </div>

    </div>
  );
}

export default TodoList;