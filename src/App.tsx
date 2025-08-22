import './App.css'
import RegisterForm from './registerForm'
import { Route, Routes } from 'react-router-dom'
import AboutUsPage from './pages/AboutUsPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import Navbar from './components/Navbar'
import { createContext, useEffect, useState } from 'react'
import axios from "axios";
import CreateQuestionSetPage from './pages/QuestionSet/CreateQuestionSetPage'
import { jwtDecode } from 'jwt-decode'
import AttemptQuizPage from './pages/QuestionSet/AttemptQuizPage'
import ListQuestionSetPage from './pages/QuestionSet/ListQuestionSetPage'
import ProfilePage from './pages/ProfilePage'

export interface AuthSateType{
  isAuth: boolean;
  roleStatus: "guest" | "admin" | "professional";
}

export interface AuthContextType extends AuthSateType{
  setAuthState: React.Dispatch<React.SetStateAction<AuthSateType>>;
  }

export interface JWTData {
  id: string;
  role: "admin" | "professional";
}
  

export const AuthContext = createContext<AuthContextType>({
  isAuth: false,
  roleStatus: "guest",
  setAuthState: () => {},
});

function App() {
  const [authState, setAuthState] = useState<AuthSateType>({
    isAuth: false,
    roleStatus: "guest",
  });

  const [isloading, setIsLoading] = useState<boolean>(true);

  console.log("auth => ", authState);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoading(false);
      return;
    }

    async function fetchVerify() {
      axios
      .get("http://localhost:3000/api/verify/me",{
        headers:{
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then ((res) => {
        const { role}: JWTData = jwtDecode(accessToken as string);

        setAuthState((prev) => ({
          ...prev,
          isAuth: true,
          roleStatus: role,

        }));
        setIsLoading(false);
      })
      .catch((err) => {
        localStorage.removeItem("accessToken");
        setIsLoading(false);
      });
    }

    fetchVerify();
  }, []);

  if (isloading) {
    return <p>Loading Data.......</p>
  }

  return (
    <>
      <AuthContext.Provider 
        value = {{
        isAuth: authState.isAuth,
        roleStatus: authState.roleStatus,
        setAuthState: setAuthState,
      }}
      >
      <Navbar/>
      <Routes>
         {/* unauth */}
        <Route path='/' element={<HomePage/>}/>
        <Route path='/about' element={<AboutUsPage/>}/>
        {authState?.roleStatus === "guest" && (
            <>
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/login" element={<LoginPage />} />
            </>
          )}

          {/* auth routes */}
          {authState?.isAuth && (
            <>
              <Route
                path="/questionset/list"
                element={<ListQuestionSetPage/>}
              />
              <Route
                path="/questionset/:id/attempt"
                element={<AttemptQuizPage />}
              />

              <Route
                path="/profile"
                element={< ProfilePage/>}
              />

            </>
          )}

          {/* admin routes */}
          {authState?.roleStatus === "admin" && (
            <>
              <Route
                path="/admin/questionset/create"
                element={<CreateQuestionSetPage />}
              />
            </>
          )}
          <Route path="*" element={<p>Page Not Found</p>} />
        
      </Routes>
      {/*<MyInformation name='Kritika' email='kritika@gmail.com' isShowNewInformation = {false} />*/}
      {/*<NewInformation id={234} name='kriti' username='kritip'/>*/}
      </AuthContext.Provider>
    </>
  );
}

export default App
