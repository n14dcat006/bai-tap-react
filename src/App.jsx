import { useState, useEffect } from "react";
import { initFlowbite } from "flowbite";

import "./App.css";
import BaiTapThucHanhLayout from "./BaiTapLayoutComponent/BaiTapThucHanhLayout";

function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    initFlowbite();
  }, []);
  return (
    <>
      <BaiTapThucHanhLayout />
    </>
  );
}

export default App;
