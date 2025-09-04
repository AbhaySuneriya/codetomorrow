import React, { useContext } from "react";
import { StoreContext } from "../context/Store";

const Pagination = ({ totalPosts }) => {
  const { state, dispatch } = useContext(StoreContext);
  const { currentPage, postsPerPage } = state;

  const totalPages = Math.ceil(totalPosts / postsPerPage);

  return (
    <div className="flex justify-center space-x-2 mt-4">
      <button
        disabled={currentPage === 1}
        onClick={() => dispatch({ type: "SET_PAGE", payload: currentPage - 1 })}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i + 1}
          onClick={() => dispatch({ type: "SET_PAGE", payload: i + 1 })}
          className={`px-3 py-1 border rounded ${
            currentPage === i + 1 ? "bg-blue-500 text-white" : ""
          }`}
        >
          {i + 1}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => dispatch({ type: "SET_PAGE", payload: currentPage + 1 })}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
