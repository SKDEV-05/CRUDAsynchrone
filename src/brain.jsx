import { BrowserRouter, Route , Routes} from "react-router-dom";
import App from "./App";
import AddProd from "./AddProd";
import EditProd from "./EditProd";
export default function Brain(){
    return <>
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/add" element={<AddProd />} />
            <Route path="/edit" element={<EditProd />} />
        </Routes>
    </BrowserRouter></>
}