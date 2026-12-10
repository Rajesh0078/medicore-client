import React, { Suspense } from 'react';
import LoginForm from './LoginForm';

const LoginWrapper = async () => {
  const response = await fetch('https://api.ipify.org?format=jsonp?callback=?');
  const ipAddress = await response.text()
  return <LoginForm ip={ipAddress} />
}

const page = async () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginWrapper />
    </Suspense>
  )
}

export default page