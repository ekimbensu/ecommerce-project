import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Redirect, Route } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { autoLogin } from "../store/actions/clientActions";

export default function ProtectedRoute({ children, ...rest }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.client.user);
  const isLoggedIn = Boolean(user && user.email);
  const hasToken = Boolean(localStorage.getItem("token"));
  const [checking, setChecking] = useState(!isLoggedIn && hasToken);

  useEffect(() => {
    if (!isLoggedIn && hasToken) {
      dispatch(autoLogin()).finally(() => setChecking(false));
    }
  }, []);

  return (
    <Route
      {...rest}
      render={({ location }) => {
        if (isLoggedIn) return children;
        if (checking) {
          return (
            <main className="flex items-center justify-center min-h-[400px]">
              <Loader2 size={56} className="animate-spin text-[#23A6F0]" />
            </main>
          );
        }
        return <Redirect to={{ pathname: "/login", state: { from: location } }} />;
      }}
    />
  );
}