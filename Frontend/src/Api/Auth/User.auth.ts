import axios from "axios";

import { BASE_URL } from "../BASE_URL";

 const authUser = async () => {
  try {
    window.location.href = "http://localhost:3000/api/auth/github";

    // const user = await axios.get(url, {
    //   withCredentials: true,
    // });

    // return user;

  } catch (error) {
    console.log(error);
  }
};

export default authUser;