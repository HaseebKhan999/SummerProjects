import { useForm } from "react-hook-form";
import { email, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  name: z
    .string()
    .min(3, "Minimum Length should be 3")
    .max(20, "Maximum Length should be 20"),
  age: z.coerce
    .number() //The browser recieves strong from all sorts of inputs
    .min(10, "Minimum Age should be 10")
    .max(80, "Maximum Age should be 80"),
  password: z
    .string()
    .min(3, "Minimum Length should be 3")
    .max(20, "Maximum Length should be 20"),
  email: z.email("Email is invalid"),
  confirm:z
  .string()

}).refine((data) => data.password === data.confirm,{
    message: "Passwords dont match",
    path:["confirm"], //path of error
});

function ZodForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  function submitForm(data) {
    console.log(data);
  }

  console.log("render");
  return (
    <>
      <form onSubmit={handleSubmit(submitForm)}>
        <div>
          <label htmlFor="first">Email:</label>
          <input id="fourth" {...register("email")} />{" "}
          {/* Value inside the bracket is key. */}
          {errors.email && <span>{errors.email.message}</span>}
        </div>
        <div>
          <label htmlFor="fourth">Name:</label>
          <input id="first" {...register("name")} />{" "}
          {/* Value inside the bracket is key. */}
          {errors.name && <span>{errors.name.message}</span>}
        </div>
        <div>
          <label htmlFor="second">Age:</label>
          <input id="second" {...register("age")} />
          {errors.age && <span>{errors.age.message}</span>}
        </div>
        <div>
          <label htmlFor="third">Password:</label>
          <input type="password" id="third" {...register("password")} />
          {errors.password && <span>{errors.password.message}</span>}
        </div>
        <div>
          <label htmlFor="fifth">Confirm Password:</label>
          <input type="password" id="fifth" {...register("confirm")} />
          {errors.confirm&& <span>{errors.confirm.message}</span>}
        </div>
        <button>Submit</button>
      </form>
    </>
  );
}

export default ZodForm;
