import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setReady(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};

    for (const field of Object.keys(form)) {
      if (!form[field].trim()) {
        nextErrors[field] = "This field is required.";
      }
    }

    if (form.email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    setReady(Object.keys(nextErrors).length === 0);
  }

  const fields = [
    { name: "name", label: "Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "subject", label: "Subject", type: "text" },
    { name: "message", label: "Message" },
  ];

  const mailLink =
    "mailto:yash.ljcca@gmail.com" +
    "?subject=" + encodeURIComponent(form.subject) +
    "&body=" + encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

  return (
    <section className="min-h-screen bg-slate-900 px-6 py-12 text-white">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-4xl font-bold text-cyan-400">
          Contact Me
        </h1>

        <form noValidate onSubmit={handleSubmit} className="space-y-5">
          {fields.map(({ name, label, type }) => {
            const props = {
              id: name,
              name,
              value: form[name],
              onChange: handleChange,
              required: true,
              "aria-invalid": Boolean(errors[name]),
              "aria-describedby": errors[name] ? `${name}-error` : undefined,
              className: "w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white",
            };

            return (
              <div key={name}>
                <label htmlFor={name} className="mb-2 block">
                  {label}
                </label>

                {name === "message" ? (
                  <textarea {...props} rows={5} />
                ) : (
                  <input {...props} type={type} />
                )}

                {errors[name] && (
                  <p id={`${name}-error`} className="text-sm text-red-400">
                    {errors[name]}
                  </p>
                )}
              </div>
            );
          })}

          <button
            type="submit"
            className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-900"
          >
            Validate message
          </button>

          {ready && (
            <p role="status" className="text-cyan-300">
              Form ready.{" "}
              <a href={mailLink} className="underline">
                Open email app to send
              </a>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}