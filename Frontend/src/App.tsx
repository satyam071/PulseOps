import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import AuthPage from "./Pages/AuthPage/auth.page";
import Dashboard from "./Pages/Dashboard/Dashboard.Page";
import ErrorPage from "./Pages/Error404/Error.Page";
import getUser from "./Api/Auth/getUser.auth";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "./Redux/slices/loginSlice";
import type { RootState } from "./Redux/store";
import {useRepoStatus} from "./Context/isRepoSelected"
import  FetchRepo from "./Pages/ReposPage/FetchRepos.Page";

const App: React.FC = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state: RootState) => state.login.isLoggedIn);

 
  const [checking, setChecking] = useState(true);
  const {isRepoFetched,markRepoFetched,resetRepoFetched} =useRepoStatus();

  useEffect(() => {
    const checkSession = async () => {
      try {
        dispatch(loginStart());
        const user = await getUser(); 
        dispatch(loginSuccess(user));
      } catch {
        dispatch(loginFailure());
      } finally {
        setChecking(false);
      }
    };

    checkSession();
  }, [dispatch]);

  if (checking) {
    return (
      <div className="font-jakarta grid h-screen place-items-center bg-black text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="font-jakarta">
      <Routes>
        <Route
          path="/"
          element={<Navigate to={isLoggedIn ? "/home" : "/auth"} replace />}
        />
        <Route
          path="/home"
          element={isLoggedIn ? 
                    isRepoFetched ? <Dashboard/> : <Navigate to="/repos" replace />
                    :<Navigate to="/auth" replace />}
        />
        <Route
          path="/auth"
          element={isLoggedIn ? <Navigate to="/home" replace /> : <AuthPage />}
        />
        <Route
          path="/repos"
          element={isLoggedIn ? <FetchRepo />: <Navigate to="/auth" replace /> }
        />
        <Route
          path="*"
          element={isLoggedIn ? <Navigate to="/home" replace /> : <ErrorPage />}
        />
      </Routes>
    </div>
  );
};

export default App;