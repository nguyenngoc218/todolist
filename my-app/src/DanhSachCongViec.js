import {useState} from "react";
import {themcongviec,xoacongviec} from "./StateManagement/Action";
import {useStore} from "./StateManagement/Store/store";
import CongViec from "./CongViec";
const DanhSachCongViec =() =>{
    const {state,dispatch} = useStore();
    const [congViec, setCongViec] = useState("");
    const listCongViec= state?.congViec?.listCongViec || [];
    const themcv = () => {
        if (congViec.trim() === "") return;
        dispatch(themcongviec(congViec));
        setCongViec(""); 
    };

    const xoacv = (id) =>{
        dispatch(xoacongviec(id))
    };
    return (
        <div>
            <input 
               value={congViec}
               onChange={(e)=>{
                setCongViec(e.target.value);
               }}
                placeholder ="Nhập công việc"
            />
            <button
              onClick={themcv}
            >Thêm</button>
            <ul >
                {listCongViec.map((item)=>(
                    <CongViec
                       key={item.id} 
                       id={item.id} //truyền cho nút xóa
                       tenCongViec ={item.text}
                       xoa = {xoacv}
                    />
                ))}
            </ul>
        </div>
    )
}
export default DanhSachCongViec;
