import { FormEvent, useState } from "react";

type Values = { name: string; email: string; password: string };
type Errors = Partial<Record<keyof Values, string>>;

export function FormValidation() {
  const [values, setValues] = useState<Values>({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(nextValues: Values): Errors {
    const nextErrors: Errors = {};
    if (nextValues.name.trim().length < 2) nextErrors.name = "Enter at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextValues.email)) nextErrors.email = "Enter a valid email.";
    if (nextValues.password.length < 8) nextErrors.password = "Use at least 8 characters.";
    return nextErrors;
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  function update(field: keyof Values, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setErrors(validate(nextValues));
  }

  return (
    <form className="panel grid" onSubmit={submit} noValidate>
      {(["name", "email", "password"] as const).map((field) => (
        <div className="grid" key={field}>
          <label htmlFor={field}>{field[0].toUpperCase() + field.slice(1)}</label>
          <input
            id={field}
            type={field === "password" ? "password" : field === "email" ? "email" : "text"}
            value={values[field]}
            aria-invalid={Boolean(errors[field])}
            aria-describedby={errors[field] ? `${field}-error` : undefined}
            onChange={(event) => update(field, event.target.value)}
          />
          {errors[field] && <span id={`${field}-error`} role="alert">{errors[field]}</span>}
        </div>
      ))}
      <button type="submit">Create account</button>
      {submitted && <p role="status">Account details are valid.</p>}
    </form>
  );
}
