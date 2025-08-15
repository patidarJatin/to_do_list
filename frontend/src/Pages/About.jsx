import React from "react";

const About = () => {
  return (
    <div >
      <h2 className="text-2xl font-bold mb-4">📜 About This Todo List</h2>
      <p className="mb-4 text-gray-700">
        Manage your daily tasks easily with this simple and powerful Todo List
        app.
      </p>

      <h3 className="text-xl font-semibold mb-2">✅ Rules & How to Use</h3>
      <ul className="list-disc list-inside space-y-1 text-gray-700">
        <li>
          <strong>Add Tasks:</strong> Use the input form to create new tasks
          with a title and optional description.
        </li>
        <li>
          <strong>Mark as Complete:</strong> Tick the checkbox in the
          <em> Action</em> column when a task is done.
        </li>
      
        <li>
          <strong>Delete Tasks:</strong> Click <em>Delete</em> to remove a task
          permanently.
        </li>
        <li>
          <strong>Filter Tasks:</strong> View <em>All</em>, <em>Active</em>, or{" "}
          <em>Completed</em> tasks using the filter options.
        </li>
        <li>
          <strong>No Empty Tasks:</strong> Titles must have at least 3
          characters.
        </li>
        <li>
          <strong>Auto Save:</strong> Your changes are saved instantly—no save
          button needed.
        </li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">💡 Tips</h3>
      <ul className="list-disc list-inside space-y-1 text-gray-700">
        <li>Keep titles short and clear.</li>
        <li>Use the description for extra details or deadlines.</li>
        <li>Review your completed tasks daily to stay productive.</li>
      </ul>
    </div>
  );
};

export default About;

