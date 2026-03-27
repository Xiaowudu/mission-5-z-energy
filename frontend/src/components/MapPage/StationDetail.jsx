const StationDetail = ({detail, isMobile, handleClose})=>{
  return(
    <div>
      <h3>{detail}</h3>
      {isMobile && (
        <button onClick={() => handleClose(null)}>✕</button>
      )}
    </div>
  )
}

export default StationDetail;