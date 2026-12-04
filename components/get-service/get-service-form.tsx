"use client";

import { useRef, useState } from "react";

interface GetServiceFormProps {
  initialProduct?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  requirements?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBaseClass =
  "w-full rounded-[6px] border bg-white px-[16px] py-[8px] text-[14px] leading-[20px] font-normal text-[#1E1B1C] placeholder:text-[#625D5E] outline-none transition focus:border-[#BA0C2F] focus:ring-1 focus:ring-[#BA0C2F]";

export function GetServiceForm({ initialProduct }: GetServiceFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [requirements, setRequirements] = useState(
    initialProduct ? `Equipment / Model of interest: ${initialProduct}\n` : ""
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const requirementsRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your business email.";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Please enter a valid business email address.";
    }
    if (!requirements.trim()) {
      nextErrors.requirements =
        "Please describe your application and requirements.";
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
    } else if (nextErrors.email) {
      emailRef.current?.focus();
    } else if (nextErrors.requirements) {
      requirementsRef.current?.focus();
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-[16px]"
    >
      {/* Row 1: Name * / Business email * */}
      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="gs-name"
            className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
          >
            Name <span className="text-[#BA0C2F]">*</span>
          </label>
          <input
            ref={nameRef}
            id="gs-name"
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
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "gs-name-error" : undefined}
            className={`${inputBaseClass} ${
              errors.name ? "border-[#BA0C2F]" : "border-[#E4E2E3]"
            }`}
          />
          {errors.name && (
            <p
              id="gs-name-error"
              role="alert"
              className="text-[13px] leading-[18px] text-[#BA0C2F]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="gs-email"
            className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
          >
            Business email <span className="text-[#BA0C2F]">*</span>
          </label>
          <input
            ref={emailRef}
            id="gs-email"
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
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "gs-email-error" : undefined}
            className={`${inputBaseClass} ${
              errors.email ? "border-[#BA0C2F]" : "border-[#E4E2E3]"
            }`}
          />
          {errors.email && (
            <p
              id="gs-email-error"
              role="alert"
              className="text-[13px] leading-[18px] text-[#BA0C2F]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Company / Country / Region */}
      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="gs-company"
            className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
          >
            Company
          </label>
          <input
            id="gs-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className={`${inputBaseClass} border-[#E4E2E3]`}
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="gs-country"
            className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
          >
            Country / Region
          </label>
          <input
            id="gs-country"
            name="country"
            type="text"
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Project country or region"
            className={`${inputBaseClass} border-[#E4E2E3]`}
          />
        </div>
      </div>

      {/* Row 3: WhatsApp / Phone */}
      <div className="flex flex-col gap-[6px]">
        <label
          htmlFor="gs-phone"
          className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
        >
          WhatsApp / Phone
        </label>
        <input
          id="gs-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Country code + number"
          className={`${inputBaseClass} border-[#E4E2E3]`}
        />
      </div>

      {/* Row 4: Application and requirements * + UTF-16 character counter */}
      <div className="flex flex-col gap-[6px]">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="gs-requirements"
            className="text-[13px] font-medium leading-[18px] text-[#1E1B1C]"
          >
            Application and requirements <span className="text-[#BA0C2F]">*</span>
          </label>
          <span className="text-[13px] font-normal leading-[18px] text-[#625D5E]">
            {requirements.length} / 1800
          </span>
        </div>
        <textarea
          ref={requirementsRef}
          id="gs-requirements"
          name="requirements"
          rows={5}
          maxLength={1800}
          required
          value={requirements}
          onChange={(e) => {
            const val = e.target.value;
            setRequirements(val);
            if (val.trim() && errors.requirements) {
              setErrors((prev) => ({ ...prev, requirements: undefined }));
            }
          }}
          placeholder="Tell us the equipment type, service needed, required capacity, gas condition, project location, and expected schedule."
          aria-invalid={Boolean(errors.requirements)}
          aria-describedby={
            errors.requirements ? "gs-requirements-error" : undefined
          }
          className={`${inputBaseClass} resize-y ${
            errors.requirements ? "border-[#BA0C2F]" : "border-[#E4E2E3]"
          }`}
        />
        {errors.requirements && (
          <p
            id="gs-requirements-error"
            role="alert"
            className="text-[13px] leading-[18px] text-[#BA0C2F]"
          >
            {errors.requirements}
          </p>
        )}
      </div>

      {/* Submit button */}
      <div className="pt-[4px]">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center rounded-[6px] bg-[#BA0C2F] px-[32px] py-[16px] text-[14px] font-semibold uppercase leading-[20px] tracking-[0.04em] text-white transition hover:bg-[#960925] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BA0C2F]"
        >
          SEND INQUIRY
        </button>
      </div>
    </form>
  );
}
