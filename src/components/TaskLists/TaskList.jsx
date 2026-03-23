import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ data }) => {
  console.log(data);
  return (
    <div
      id="tasklist"
      className="h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-10"
    >
      {data.tasks.map((elem, idx) => {
        if (elem.active) {
          return <AcceptTask key={idx} data={elem} />;
        }
        if (elem.newTask) {
          return <NewTask key={idx} data={elem} />;
        }
        if (elem.completeTask) {
          return <CompleteTask key={idx} data={elem} />;
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />;
        }
      })}

      {/* <div className="flex-shrink-0 h-full w-[300px] p-5  bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-500 text-sm px-3 py-1 rounded">High</h3>
          <h4 className="text-sm">19 March 2026</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">Make a youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere,
          officia dolores ab ducimus praesentium autem.
        </p>
      </div>
      <div className="flex-shrink-0 h-full w-[300px] p-5  bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-500 text-sm px-3 py-1 rounded">High</h3>
          <h4 className="text-sm">19 March 2026</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">Make a youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere,
          officia dolores ab ducimus praesentium autem.
        </p>
      </div>
      <div className="flex-shrink-0 h-full w-[300px] p-5  bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-500 text-sm px-3 py-1 rounded">High</h3>
          <h4 className="text-sm">19 March 2026</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">Make a youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere,
          officia dolores ab ducimus praesentium autem.
        </p>
      </div>
      <div className="flex-shrink-0 h-full w-[300px] p-5  bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-500 text-sm px-3 py-1 rounded">High</h3>
          <h4 className="text-sm">19 March 2026</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">Make a youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere,
          officia dolores ab ducimus praesentium autem.
        </p>
      </div> */}
    </div>
  );
};

export default TaskList;
