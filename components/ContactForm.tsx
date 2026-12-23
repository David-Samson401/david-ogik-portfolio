"use client";

import { useContactForm } from "@/hooks/useContactForm";

type Field = "name" | "email" | "message";

export default function ContactForm() {
  const { formData, formStatus, errors, handleInputChange, handleSubmit } = useContactForm();
  const sending = formStatus.type === "loading";

  const props = (name: Field) => ({
    id: name,
    name,
    value: formData[name],
    onChange: handleInputChange,
    required: true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: "field mt-2",
  });
  const error = (name: Field) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 font-medium text-rust">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="name" className="font-medium">
          Your name
        </label>
        <input type="text" autoComplete="name" {...props("name")} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="email" className="font-medium">
          Your email
        </label>
        <input type="email" autoComplete="email" {...props("email")} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="message" className="font-medium">
          Message
        </label>
        <textarea rows={6} {...props("message")} />
        {error("message")}
      </div>
      <button type="submit" disabled={sending} className="button">
        {sending ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="min-h-6 font-medium">
        {formStatus.type === "success" && formStatus.message}
        {formStatus.type === "error" && <span className="text-rust">{formStatus.message}</span>}
      </p>
    </form>
  );
}
