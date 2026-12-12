import axios from "axios";
import { BASE_URL } from "../BASE_URL";
import type { User } from "../../Redux/slices/loginSlice";

interface GetUserResponse {
  user: User;
}

const getUser = async (): Promise<User> => {
  const url = BASE_URL + "/api/me";

  const { data } = await axios.get<GetUserResponse>(url, {
    withCredentials: true,
  });

  return data.user;
};

export default getUser;