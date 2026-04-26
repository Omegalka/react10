import { Formik, Form as FormikForm } from "formik";
import * as Yup from "yup";
import Input from "./Input";

interface FormValues {
  name: string;
  email: string;
  password: string;
}

const initialValues: FormValues = {
  name: "",
  email: "",
  password: "",
};

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

function Form() {
  const handleSubmit = (values: FormValues) => {
    console.log("Form data:", values);
    alert(`User ${values.name} was successfully registered!`);
  };

  return (
    <div className="form-card">
      <h1>Registration Form</h1>

      <Formik<FormValues>
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <FormikForm>
          <Input
            label="Name"
            name="name"
            type="text"
            placeholder="Enter your name"
          />

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
          />

          <button type="submit">Submit</button>
        </FormikForm>
      </Formik>
    </div>
  );
}

export default Form;