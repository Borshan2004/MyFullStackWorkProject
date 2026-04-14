
import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import RoomsLayout from "../Layouts/RoomsLayout";
import Rooms from "../Pages/Rooms";
import RoomDetails from "../Compound/RoomDetails";
import MyBookings from "../Pages/MyBookings";
import MyPageLayout from "../Layouts/MyPageLayout";
import PrivateRoute from "../AuthOperation/PrivateRoute";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayouts></HomeLayouts>,
    children: [
      {
        index: true,
        element: <Home></Home>
      }
    ]
  },
  {
    path: '/rooms',
    element: <RoomsLayout></RoomsLayout>,
    children: [

      {
        index: true,
        element: <Rooms></Rooms>
      },
      {
        path: ':id',
        element: (
          <PrivateRoute>
            <RoomDetails></RoomDetails>
          </PrivateRoute>)

      }

    ]

  },
  {

    path: '/mybookings',
    element: <MyPageLayout></MyPageLayout>,
    children: [
      {
        index: true,
        element: <MyBookings></MyBookings>
      }
    ]


  },
  {
    path: '/login',
    element: <Login></Login>
  },
  {
    path: '/register',
    element: <Register></Register>
  }

]);