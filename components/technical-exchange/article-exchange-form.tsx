"use client";

import { useRef, useState } from "react";

interface ExchangeFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full rounded-[6px] border bg-white px-[16px] py-[8px] text-[14px] leading-[20px] font-normal text-[#1E1B1C] placeholder:text-[#625D5E] outline-none transition focus:border-[#BA0C2F] focus:ring-1 focus:ring-[#BA0C2F]";

export function ArticleExchangeForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ExchangeFormErrors>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: ExchangeFormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) {
      nextErrors.message = "Please enter your question or suggestion.";
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
    } else if (nextErrors.email) {
      emailRef.current?.focus();
    } else if (nextErrors.message) {
      messageRef.current?.focus();
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-[16px]"
    >
      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="ex-name"
            className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
          >
            Name <span className="text-[#BA0C2F]">*</span>
          </label>
          <input
            ref={nameRef}
            id="ex-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              const val = e.target.value;
              setName(val);
              if (val.trim() && errors.name) {
                setErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "ex-name-error" : undefined}
            className={`${inputClass} ${
              errors.name ? "border-[#BA0C2F]" : "border-[#E4E2E3]"
            }`}
          />
          {errors.name && (
            <p
              id="ex-name-error"
              role="alert"
              className="text-[13px] leading-[18px] text-[#BA0C2F]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="ex-email"
            className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
          >
            Email <span className="text-[#BA0C2F]">*</span>
          </label>
          <input
            ref={emailRef}
            id="ex-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              const val = e.target.value;
              setEmail(val);
              if (val.trim() && errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "ex-email-error" : undefined}
            className={`${inputClass} ${
              errors.email ? "border-[#BA0C2F]" : "border-[#E4E2E3]"
            }`}
          />
          {errors.email && (
            <p
              id="ex-email-error"
              role="alert"
              className="text-[13px] leading-[18px] text-[#BA0C2F]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-[6px]">
        <label
          htmlFor="ex-message"
          className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
        >
          Your question or suggestion <span className="text-[#BA0C2F]">*</span>
        </label>
        <textarea
          ref={messageRef}
          id="ex-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => {
            const val = e.target.value;
            setMessage(val);
            if (val.trim() && errors.message) {
              setErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "ex-message-error" : undefined}
          className={`${inputClass} resize-y ${
            errors.message ? "border-[#BA0C2F]" : "border-[#E4E2E3]"
          }`}
        />
        {errors.message && (
          <p
            id="ex-message-error"
            role="alert"
            className="text-[13px] leading-[18px] text-[#BA0C2F]"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center rounded-[6px] bg-[#BA0C2F] px-[32px] py-[8px] text-[14px] font-semibold uppercase leading-[20px] tracking-[0.04em] text-white transition hover:bg-[#960925] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BA0C2F]"
        >
          SEND MESSAGE
        </button>
      </div>
    </form>
  );
}
