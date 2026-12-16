import { Route, Routes } from "react-router";
import Layout from "./Layout";
import Home from "./Home";
import Blog from "./blog/Blog";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
      </Route>
    </Routes>
  );
};

export default App;
