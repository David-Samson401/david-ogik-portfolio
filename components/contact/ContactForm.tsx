"use client";

import { useContactForm } from "@/hooks/useContactForm";

const fieldClass =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base transition-colors duration-200 hover:border-ink focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "message", label: "Your message", type: "textarea", autoComplete: "off" },
] as const;

export default function ContactForm() {
  const { formData, formStatus, errors, handleInputChange, handleSubmit } =
    useContactForm();
  const sending = formStatus.type === "loading";

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
      {fields.map(({ name, label, type, autoComplete }) => {
        const error = errors[name];
        const shared = {
          id: name,
          name,
          value: formData[name],
          onChange: handleInputChange,
          autoComplete,
          required: true,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
          className: `${fieldClass} ${error ? "border-danger" : "border-[#7f8a94]"}`,
        };

        return (
          <div key={name}>
            <label htmlFor={name} className="font-medium">
              {label}
            </label>
            {type === "textarea" ? (
              <textarea rows={6} {...shared} />
            ) : (
              <input type={type} {...shared} />
            )}
            {error ? (
              <p id={`${name}-error`} className="mt-2 text-danger">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      <button
        type="submit"
        disabled={sending}
        className="button button-dark cursor-pointer disabled:cursor-default disabled:opacity-70"
      >
        {sending ? "Sending message" : "Send message"}
      </button>

      <p
        role="status"
        className={`font-medium ${formStatus.type === "error" ? "text-danger" : "text-pine"}`}
      >
        {formStatus.message}
      </p>
    </form>
  );
}
