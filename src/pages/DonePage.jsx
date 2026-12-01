import React from 'react'
import { useLocation,Link ,Navigate} from 'react-router'

const DonePage = () => {
  const location = useLocation()
  const order = location.state
  
  if(!order){
    return <Navigate to="/" replace />
  }
  
  const {count,total}=location.state
  return (
    <section className='done'>
      <p className="check">✅</p>
      <h2>주문 완료!</h2>
      <p className="number">
        총 <strong> {count}</strong>개 {total.toLocaleString()}원
      </p>
      <p className="done-text">
        안쪽으로 들어오셔서
        <br />
        입장권을 제출해 주세요.
      </p>
      <Link to='/' className='btn'>처음으로 </Link>
    </section>
  )
}

export default DonePage