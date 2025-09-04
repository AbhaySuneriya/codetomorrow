import React, { createContext, useReducer, useEffect } from "react";
import axios from "axios";

export const StoreContext = createContext();

const initialState = {
  posts: [],
  loading: true,
  currentPage: 1,
  postsPerPage: 6,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_POSTS":
      return { ...state, posts: action.payload, loading: false };
    case "REMOVE_POST":
      return { ...state, posts: state.posts.filter((post) => post.id !== action.payload) };
    case "SET_PAGE":
      return { ...state, currentPage: action.payload };
    default:
      return state;
  }
};

export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts').then((res) => {
      // Artificial delay of 5 seconds
      setTimeout(() => {
        dispatch({ type: "SET_POSTS", payload: res.data });
      }, 5000);
    });
  }, []);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};
