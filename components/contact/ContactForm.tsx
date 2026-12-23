"use client";

import { useContactForm } from "@/hooks/useContactForm";

const fieldClass =
  "mt-2 block w-full rounded-md border-2 bg-white px-4 py-3 text-base focus:border-grape focus:outline-none focus:ring-2 focus:ring-grape";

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
          className: `${fieldClass} ${error ? "border-danger" : "border-[#8a839c]"}`,
        };

        return (
          <div key={name}>
            <label htmlFor={name} className="font-semibold">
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
        className="button cursor-pointer bg-ink text-white hover:underline disabled:cursor-default disabled:opacity-70"
      >
        {sending ? "Sending message" : "Send message"}
      </button>

      <p
        role="status"
        className={`font-semibold ${formStatus.type === "error" ? "text-danger" : "text-leaf"}`}
      >
        {formStatus.message}
      </p>
    </form>
  );
}
