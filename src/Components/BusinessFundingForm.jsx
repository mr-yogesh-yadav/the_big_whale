import { useState, useRef } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCircleCheck,
  FaPaperPlane,
  FaChevronDown,
} from "react-icons/fa6";

import "./BusinessFundingForm.css";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf1GNnebWLBFPMjPua1c7YkebU-3xHzvMnliYpWfNIwchO4Dw/formResponse";

const FORM_FIELDS = {
  name: "1714627371",
  phone: "1565505042",
  whatsapp: "390825828",
  email: "2067241589",
  city: "913482195",
  state: "739858823",
  country: "2100993464",
  website: "1537185200",
  businessName: "884442948",
  companyType: "1269621837",
  category: "955071940",
  year: "1901420521",
  products: "99488689",
  employees: "1045821101",
  partners: "686233053",
  directors: "975174153",
  investors: "33082308",
  hasLoan: "44114933",
  loanAmount: "1440707516",
  turnover: "1700113802",
  grossProfit: "2010020457",
  netProfit: "696506084",
  emi: "1016810919",
  shareholders: "852863278",
  owners: "295618586",
  founderEquity: "2090055601",
  totalEquity: "1832856492",
  leads: "841937535",
};

const categories = [
  "Agriculture & Food",
  "Manufacturing",
  "Retail & Wholesale",
  "E-commerce & D2C",
  "Technology & IT",
  "Healthcare & Pharma",
  "Education & EdTech",
  "Finance & FinTech",
  "Real Estate & Construction",
  "Fashion & Lifestyle",
  "Automobile & Transportation",
  "Media & Entertainment",
  "Travel & Hospitality",
  "Professional & Business Services",
  "Energy & Environment",
  "Other",
];

// Each field: [name, label, type, required, options]
const STEPS = [
  {
    title: "Personal Information",
    fields: [
      ["name", "Full Name", "text", true],
      ["phone", "Mobile Number", "tel", true],
      ["whatsapp", "WhatsApp Number", "tel", true],
      ["email", "Email Address", "email", true],
      ["city", "City", "text", true],
      ["state", "State", "text", true],
      ["country", "Country", "text", true],
      ["website", "Website (if any)", "url", false],
    ],
  },
  {
    title: "Business & Company Profile",
    fields: [
      ["businessName", "Business / Company Name", "text", true],

      [
        "companyType",
        "Type of Company",
        "select",
        true,
        [
          "Sole Proprietorship",
          "Partnership",
          "LLP",
          "Private Limited",
          "Public Limited",
          "Other",
        ],
      ],

      [
        "category",
        "Industry & Business Category",
        "select",
        true,
        categories,
      ],

      ["otherCategory", "Specify Other Category", "text", true],
      ["year", "Year of Establishment", "number", false],
      ["products", "Products & Services Offered", "textarea", false],
    ],
  },
  {
    title: "Team & Workforce",
    fields: [
      ["employees", "Total Number of Employees", "number", false],
      ["partners", "Number of Partners", "number", false],
      ["directors", "Number of Directors", "number", false],
      ["investors", "Number of Existing Investors", "number", false],

      [
        "hasLoan",
        "Do you currently have any business loans?",
        "radio",
        true,
        ["Yes", "No"],
      ],

      ["loanAmount", "Total Existing Loan Amount (₹)", "number", true],
    ],
  },
  {
    title: "Financial Performance",
    fields: [
      ["turnover", "Annual Turnover (₹)", "number", true],
      ["grossProfit", "Gross Profit (₹)", "number", true],
      ["netProfit", "Net Profit (₹)", "number", true],
      ["emi", "Monthly EMI Obligations (₹)", "number", false],
    ],
  },
  {
    title: "Ownership, Equity & Company Assets",
    fields: [
      ["shareholders", "Total Number of Shareholders", "number", false],

      [
        "owners",
        "Each Owner’s Name and Equity Percentage",
        "textarea",
        false,
      ],

      [
        "founderEquity",
        "Founder / Owner’s Equity Percentage (%)",
        "percent",
        false,
      ],

      ["totalEquity", "Total Equity Distribution (%)", "percent", false],
    ],
  },
  {
    title: "Leads, Customers & Sales",
    fields: [
      ["leads", "Average Monthly Leads Generated", "number", false],
    ],
  },
];

// Only alphabets and spaces
const ALPHABET_FIELDS = ["name", "city", "state", "country"];

// Only whole numbers
const WHOLE_NUMBER_FIELDS = [
  "employees",
  "partners",
  "directors",
  "investors",
  "shareholders",
  "leads",
  "year",
];

// Financial fields where negative values are allowed
const PROFIT_FIELDS = ["grossProfit", "netProfit"];

const initialData = () =>
  Object.fromEntries(
    STEPS.flatMap((step) =>
      step.fields.map(([name]) => [name, ""])
    )
  );

const visible = (name, data) =>
  (name !== "otherCategory" || data.category === "Other") &&
  (name !== "loanAmount" || data.hasLoan === "Yes");

// ================= VALIDATION =================

function validateField(field, data) {
  const [name, label, type, required] = field;

  if (!visible(name, data)) return "";

  const value = (data[name] || "").trim();

  // Required validation
  if (!value) {
    return required ? `Please enter ${label}.` : "";
  }

  // Name, City, State, Country
  if (
    ALPHABET_FIELDS.includes(name) &&
    !/^[a-zA-Z]+(?: +[a-zA-Z]+)*$/.test(value)
  ) {
    return `${label} should contain alphabets and spaces only.`;
  }

  // Mobile and WhatsApp number
  if (type === "tel" && !/^[6-9]\d{9}$/.test(value)) {
    return "Enter a valid 10-digit Indian mobile number.";
  }

  // Email validation
  if (
    type === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  ) {
    return "Enter a valid email address.";
  }

  // Website URL validation
  if (type === "url") {
    try {
      const url = new URL(value);

      if (
        !["https:", "http:"].includes(url.protocol) ||
        !url.hostname.includes(".")
      ) {
        return "Enter a valid website URL including https://.";
      }
    } catch {
      return "Enter a valid website URL including https://.";
    }
  }

  // Business name validation
  if (
    name === "businessName" &&
    !/^[a-zA-Z0-9\s&.,'()-]+$/.test(value)
  ) {
    return "Enter a valid business name.";
  }

  // Number and percentage validation
  if (["number", "percent"].includes(type)) {
    const n = Number(value);

    if (!Number.isFinite(n)) {
      return "Enter a valid number.";
    }

    // Whole number validation
    if (
      WHOLE_NUMBER_FIELDS.includes(name) &&
      (!/^\d+$/.test(value) || !Number.isInteger(n))
    ) {
      return "Enter a whole number.";
    }

    // Establishment year validation
    if (
      name === "year" &&
      (
        !Number.isInteger(n) ||
        n < 1800 ||
        n > new Date().getFullYear()
      )
    ) {
      return "Enter a valid establishment year.";
    }

    // Percentage validation
    if (type === "percent" && (n < 0 || n > 100)) {
      return "Enter a percentage from 0 to 100.";
    }

    // Negative values allowed only for profit fields
    if (
      type === "number" &&
      !PROFIT_FIELDS.includes(name) &&
      n < 0
    ) {
      return "Enter a non-negative number.";
    }
  }

  return "";
}

export default function BusinessFundingForm() {
  const [data, setData] = useState(initialData);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [sendError, setSendError] = useState("");

  const root = useRef(null);
  const sendingRef = useRef(false);
  const categoryDropdownRef = useRef(null);

  const scrollTop = () =>
    root.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

  // ================= INPUT REGEX =================

  function change(name, value, type) {
    // Name, City, State, Country:
    // Only alphabets and spaces
    if (ALPHABET_FIELDS.includes(name)) {
      value = value.replace(/[^a-zA-Z ]/g, "");
    }

    // Mobile and WhatsApp:
    // Only digits, maximum 10
    if (type === "tel") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    // Business name:
    // Alphabets, numbers and common symbols
    if (name === "businessName") {
      value = value.replace(/[^a-zA-Z0-9\s&.,'()-]/g, "");
    }

    // Employees, Partners, Directors, Investors,
    // Shareholders, Leads and Year
    if (WHOLE_NUMBER_FIELDS.includes(name)) {
      value = value.replace(/\D/g, "");
    }

    // Financial amounts and percentages
    // Allow only digits and one decimal point
    if (
      ["number", "percent"].includes(type) &&
      !WHOLE_NUMBER_FIELDS.includes(name)
    ) {
      const allowNegative = PROFIT_FIELDS.includes(name);

      const isNegative = allowNegative && value.startsWith("-");

      value = value.replace(/[^\d.]/g, "");

      const parts = value.split(".");

      if (parts.length > 1) {
        value = parts[0] + "." + parts.slice(1).join("");
      }

      if (isNegative) {
        value = "-" + value;
      }
    }

    setData((prev) => {
      const next = {
        ...prev,
        [name]: value,
      };

      if (name === "category" && value !== "Other") {
        next.otherCategory = "";
      }

      if (name === "hasLoan" && value !== "Yes") {
        next.loanAmount = "";
      }

      return next;
    });

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSendError("");
  }

  // Category select hone par dropdown close hoga
  function selectCategory(option) {
    change("category", option, "select");

    if (categoryDropdownRef.current) {
      categoryDropdownRef.current.open = false;
    }
  }

  function checkStep(index) {
    const next = {};

    STEPS[index].fields.forEach((field) => {
      const error = validateField(field, data);

      if (error) {
        next[field[0]] = error;
      }
    });

    return next;
  }

  // ================= SUBMIT =================

  async function submit(e) {
    e.preventDefault();

    if (sendingRef.current) return;

    const issues = checkStep(step);
    setErrors(issues);

    if (Object.keys(issues).length) return;

    if (step < STEPS.length - 1) {
      setStep(step + 1);
      scrollTop();
      return;
    }

    // Validate all steps before submitting
    for (let i = 0; i < STEPS.length; i++) {
      const issues = checkStep(i);

      if (Object.keys(issues).length) {
        setStep(i);
        setErrors(issues);
        scrollTop();
        return;
      }
    }

    sendingRef.current = true;
    setSending(true);
    setSendError("");

    try {
      const formData = new URLSearchParams();

      Object.entries(FORM_FIELDS).forEach(([name, id]) => {
        if (visible(name, data) && data[name] !== "") {
          formData.append(`entry.${id}`, data[name]);
        }
      });

      await fetch(GOOGLE_FORM_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });

      setSuccess(true);
      scrollTop();
    } catch {
      setSendError(
        "Unable to send your enquiry. Please try again."
      );
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  function reset() {
    setData(initialData());
    setStep(0);
    setErrors({});
    setSendError("");
    setSuccess(false);
    scrollTop();
  }

  return (
    <div className="bf-form" ref={root}>
      {success ? (
        <div className="bf-success" role="status">
          <FaCircleCheck className="bf-success-icon" />

          <h2>Congratulations!</h2>

          <p>
            Your business funding enquiry has been submitted successfully.
          </p>

          <p>
            Our team will review your details and aim to contact you within 48
            hours.
          </p>

          <button
            type="button"
            className="bf-primary"
            onClick={reset}
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <>
          <div className="bf-header">
            <div className="bf-eyebrow">
              BUSINESS FUNDING ENQUIRY
            </div>

            <div className="bf-progress-label">
              <span>
                Step {step + 1} of {STEPS.length}
              </span>

              <span>
                {Math.round(((step + 1) / STEPS.length) * 100)}%
              </span>
            </div>

            <div
              className="bf-progress"
              role="progressbar"
              aria-label="Form progress"
              aria-valuenow={step + 1}
              aria-valuemin={0}
              aria-valuemax={STEPS.length}
            >
              <div
                style={{
                  width: `${((step + 1) / STEPS.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <h3 className="bf-title">
            {STEPS[step].title}
          </h3>

          <form onSubmit={submit} noValidate>
            <div className="bf-fields">
              {STEPS[step].fields
                .filter(([name]) => visible(name, data))
                .map((field) => {
                  const [name, label, type, required, options] = field;

                  const common = {
                    id: `bf-${name}`,
                    name,
                    value: data[name],

                    onChange: (e) =>
                      change(name, e.target.value, type),

                    "aria-invalid": !!errors[name],

                    "aria-describedby": errors[name]
                      ? `bf-error-${name}`
                      : undefined,

                    required,
                  };

                  return (
                    <div className="bf-field" key={name}>
                      {type === "radio" ? (
                        <fieldset
                          className="bf-radio-group"
                          aria-describedby={
                            errors[name]
                              ? `bf-error-${name}`
                              : undefined
                          }
                        >
                          <legend>
                            {label}

                            {required && (
                              <span className="bf-star"> *</span>
                            )}
                          </legend>

                          {options.map((option) => (
                            <label
                              className="bf-radio"
                              key={option}
                            >
                              <input
                                type="radio"
                                name={name}
                                value={option}
                                checked={data[name] === option}
                                onChange={(e) =>
                                  change(name, e.target.value, type)
                                }
                              />

                              {option}
                            </label>
                          ))}
                        </fieldset>
                      ) : (
                        <>
                          <label
                            htmlFor={
                              name === "category"
                                ? "bf-category-trigger"
                                : `bf-${name}`
                            }
                          >
                            {label}

                            {required && (
                              <span className="bf-star"> *</span>
                            )}
                          </label>

                          {/* Business Category Dropdown */}
                          {name === "category" ? (
                            <details
                              className="bf-category-dropdown"
                              ref={categoryDropdownRef}
                            >
                              <summary
                                id="bf-category-trigger"
                                className="bf-category-trigger"
                                aria-invalid={!!errors[name]}
                                aria-describedby={
                                  errors[name]
                                    ? `bf-error-${name}`
                                    : undefined
                                }
                              >
                                <span
                                  className={
                                    data.category
                                      ? "bf-category-selected"
                                      : "bf-category-placeholder"
                                  }
                                >
                                  {data.category || "Select a category"}
                                </span>

                                <FaChevronDown
                                  className="bf-category-arrow"
                                />
                              </summary>

                              <div className="bf-category-options">
                                {options.map((option) => (
                                  <button
                                    type="button"
                                    key={option}
                                    className={`bf-category-option ${
                                      data.category === option
                                        ? "bf-category-active"
                                        : ""
                                    }`}
                                    onClick={() => selectCategory(option)}
                                  >
                                    {option}
                                  </button>
                                ))}
                              </div>
                            </details>
                          ) : type === "select" ? (
                            <select {...common}>
                              <option value="">
                                Select an option
                              </option>

                              {options.map((option) => (
                                <option
                                  key={option}
                                  value={option}
                                >
                                  {option}
                                </option>
                              ))}
                            </select>
                          ) : type === "textarea" ? (
                            <textarea
                              {...common}
                              rows={3}
                              placeholder={`Enter ${label}`}
                            />
                          ) : (
                            <input
                              {...common}
                              type={
                                type === "percent"
                                  ? "number"
                                  : type
                              }
                              min={
                                type === "percent"
                                  ? 0
                                  : undefined
                              }
                              max={
                                type === "percent"
                                  ? 100
                                  : undefined
                              }
                              step={
                                type === "number" ||
                                type === "percent"
                                  ? "any"
                                  : undefined
                              }
                              inputMode={
                                type === "tel" ||
                                WHOLE_NUMBER_FIELDS.includes(name)
                                  ? "numeric"
                                  : undefined
                              }
                              placeholder={
                                type === "url"
                                  ? "https://example.com"
                                  : `Enter ${label}`
                              }
                            />
                          )}
                        </>
                      )}

                      {errors[name] && (
                        <span
                          className="bf-error"
                          id={`bf-error-${name}`}
                          role="alert"
                        >
                          {errors[name]}
                        </span>
                      )}
                    </div>
                  );
                })}
            </div>

            {sendError && (
              <p className="bf-error" role="alert">
                {sendError}
              </p>
            )}

            <div className="bf-actions">
              {step > 0 && (
                <button
                  type="button"
                  className="bf-back"
                  disabled={sending}
                  onClick={() => {
                    setStep(step - 1);
                    setErrors({});
                    setSendError("");
                    scrollTop();
                  }}
                >
                  <FaArrowLeft /> Back
                </button>
              )}

              <button
                type="submit"
                className="bf-primary"
                disabled={sending}
              >
                {sending
                  ? "Submitting..."
                  : step === STEPS.length - 1
                  ? "Submit Enquiry"
                  : "Next"}

                {step === STEPS.length - 1 ? (
                  <FaPaperPlane />
                ) : (
                  <FaArrowRight />
                )}
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}