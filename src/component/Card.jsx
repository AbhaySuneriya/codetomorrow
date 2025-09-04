import React, { useContext } from "react";
import { StoreContext } from "../context/Store";

const Card = ({ post }) => {
  const { dispatch } = useContext(StoreContext);

  const handleRemove = () => {
    dispatch({ type: "REMOVE_POST", payload: post.id });
  };

  return (
    <div className="border p-4 rounded shadow relative bg-white">
      <button
        onClick={handleRemove}
        className="absolute top-2 right-2 text-red-500 font-bold"
      >
        ❌
      </button>
      <h2 className="font-bold text-lg mb-2 mt-4">{post.title}</h2>
      <p className="text-gray-600">{post.body}</p>
    </div>
  );
};

export default Card;
