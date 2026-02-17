import React from 'react'
import PaymentPage from '../components/paymentPage'
const Username = async ({ params }) => {
  const user = await params;
  const username = decodeURIComponent(user.username);
  return (
    <>
      <PaymentPage username={username}/>
    </>

  )
}

export default Username