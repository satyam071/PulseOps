import React, { useEffect } from "react";
import getUser from "../../Api/Auth/getUser.auth";
import { loginStart, loginSuccess, loginFailure } from "../../Redux/slices/loginSlice"
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import type { RootState } from "../../Redux/store";

interface Props {

}

const Dashboard: React.FC<Props> = () => {
  const dispatch = useDispatch();
  const user = useSelector((state:RootState)=>state.login.user);
  console.log("This is user",user)

  // const [userData, setUserData] = useState({})
  useEffect(() => {

    const fetchUser = async () => {
      try {
        console.log("API IS CALLING")
        dispatch(loginStart());
        const user = await getUser();
        dispatch(loginSuccess(user))
        console.log("This is the user data", user);
        // setUserData(user);
      }
      catch (err) {
        dispatch(loginFailure());
        console.log(err)
      }
    }
    fetchUser();

  }, [])



  return (
    <div className="bg-black">
      <h1 className=" bg-amber-400 text-3xl text-white">This is a Dashboard Page</h1>
      <p className="text-xl text-white">Hello {user?.name}</p>
    </div>
  );
};

export default Dashboard;