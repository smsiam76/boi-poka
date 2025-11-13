import { createBrowserRouter } from "react-router";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import App from "../App";
import Home from "../pages/Home/Home";
import Root from "../pages/Root/Root";
import BookDetails from "../pages/BookDetails/BookDetails";
import ReadList from "../pages/ReadList/ReadList";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
        {
            index: true,
            path: '/',
            Component: Home,
            loader: () => fetch("../../public/booksData.json")
        },
        {
          path: '/book-details/:id',
          Component: BookDetails,
          loader: () => fetch('../../public/booksData.json')
        },
        {
          path: '/list-books',
          loader: ()=> fetch('../../public/booksData.json'),
          Component: ReadList,
        }
    ]
  },
  {
    path: "/app",
    Component: App
  }
]);

export default router;