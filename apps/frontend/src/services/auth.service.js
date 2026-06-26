import api from "../api/axios";

let accessToken = null;
let userId = null;


export const setAccessToken = (token) => {
  accessToken = token;
};

export const getAccessToken = () => {
  return accessToken;
};

export const clearAccessToken = () => {
  accessToken = null;
};

export const setUserId = (id) => {
  userId = id;
}

export const getUserId = () => {
  return userId;
}
