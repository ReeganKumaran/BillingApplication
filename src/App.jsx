import { useState } from "react";
import "./App.css";
import "./style/bill.css";
import CustomerSelector from "./CustomerSelector";
import Invoice from "./Invoice";
import {HashRouter as Router, Routes, Route} from "react-router"
function App() {
  const [data, setData] = useState([]);
  return (
    <>
    {/* <CustomerSelector/> */}
    <Router>
      <Routes>
        <Route path="/" element={<CustomerSelector setData={setData}/>}/>
        <Route path="/invoice" element={<Invoice data={data}/>}/>
      </Routes>
    </Router>
    {/* <Invoice/> */}
    </>
  );
}
export default App;
