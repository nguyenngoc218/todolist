import { useStore } from "./StateManagement/Store/store";
const HinhVuong =() =>{
    const {state} =useStore();
    reutrn (
        <div style={{
            width:100,
            height:100,
            margin: 20,
            backgroundColor:white,
            border:  2 px solid black,
            borderRadius:2 px,
        }}></div>
    )
}
export default HinhVuong;
