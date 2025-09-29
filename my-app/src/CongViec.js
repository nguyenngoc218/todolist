const CongViec = (props) => {
    const {tenCongViec,id,xoa}= props;
    return <div>
        <span>- {tenCongViec}</span>
        <button onClick={()=>xoa(id)}>Xóa</button>
        </div>

}
export default CongViec;
