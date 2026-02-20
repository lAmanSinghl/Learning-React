import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'


function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();
  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve()
      }, d * 1000);
    })
  }
  const onSubmit = async (data) => {
    // await delay(4)//simulating network delay
    let r = await fetch("http://localhost:3000/", {
      method: "POST", headers: {
        "Content-Type": "application/json"
      }, body: JSON.stringify(data)
    })
    let res = await r.text()
    console.log(data, res)
    // if (data.username !== "shubham") {
    //   setError("myform", { message: "Your form is not in good order because credentials are invalid" })
    //   setError("blocked", { message: "Sorry this user is blocked" })


    // }
  }

  return (
    <>
      {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input type="text"

            {...register("username"/*this will be the name */, { required: { value: true, message: "This field is required" }, minLength: { value: 3, message: "Username should be more then three letter" }, maxLength: { value: 10, message: "Username should be less then 10 words" } })}

            placeholder='Username...'
          />

          {errors.username && <div className='red'>
            {errors.username.message}</div>}

          <br />
          <input type="password" {...register("password", {
            minLength: { value: 7, message: "Min length of password is 7" },
          })} placeholder='Password...' />
          <br />
          <input type="submit" value="Submit" disabled={isSubmitting} />
          {/* {errors.myform && <div className='red'>{errors.myform.message}</div>} */}
        </form>
      </div>
    </>
  )
}

export default App
