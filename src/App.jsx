import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, stopLoading } from "@/store/AuthSlice";
import { useNavigate } from "react-router-dom";
import Router from "@/Router/main";
import { whoami } from "@/service/AuthService";

function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    whoami()
      .then((res) => {
        dispatch(setUser(res?.data?.data || null));
      })
      .catch(() => {
        dispatch(setUser(null));
        navigate("/");
      })
      .finally(() => {
        dispatch(stopLoading());
      });
  }, []);

  return <Router />;
}

export default App;
