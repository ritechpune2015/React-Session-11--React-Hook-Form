import { useForm } from "react-hook-form";
export function ReactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });
  let formSubmit = (data) => {
    //console.log(formState);
    console.log(data);
  };
  return (
    <>
      <h1> React Form </h1>
      <form onSubmit={handleSubmit(formSubmit)}>
        <div>
          <label> First Name </label>
          <div>
            <input
              type="text"
              {...register("firstname", {
                required: "UserName Required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 Length!!!",
                },
              })}
            />
            {errors.firstname && <span>{errors.firstname.message}</span>}
          </div>
        </div>
        <div>
          <label> Last Name: </label>
          <div>
            <input
              type="text"
              {...register("lastname", {
                required: "Last Name Required",
                minLength: {
                  value: 6,
                  message: "Six Characters!!!",
                },
              })}
            />
            {errors.lastname && <span>{errors.lastname.message}</span>}
          </div>
        </div>
        <div>
          <label> Address : </label>
          <div>
            <textarea
              {...register("address", {
                required: true,
                minLength: { value: 6, message: "Min Length Required" },
                maxLength: { value: 20, message: "Max Length Required" },
              })}
            ></textarea>
            {errors.address && <div>{errors.address.message}</div>}
          </div>
        </div>

        <div>
          <label> Email </label>
          <div>
            <input
              type="text"
              {...register("email", {
                required: "email id required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "invalid email id required",
                },
              })}
            />
            {errors.email && <span>{errors.email.message}</span>}
          </div>
        </div>

        <div>
          <label> Password </label>
          <div>
            <input type="password" {...register("password")} />
          </div>
        </div>
        <div>
          <input type="submit" disabled={!isValid} />
        </div>
      </form>
    </>
  );
}
