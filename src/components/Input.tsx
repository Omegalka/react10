import { ErrorMessage, Field } from "formik";

interface InputProps {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}

function Input({ label, name, type, placeholder }: InputProps) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>

      <Field
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-label={label}
      />

      <ErrorMessage name={name} component="div" className="error" />
    </div>
  );
}

export default Input;