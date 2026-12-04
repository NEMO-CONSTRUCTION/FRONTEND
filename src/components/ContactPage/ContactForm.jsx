import { useState } from "react";
import emailjs from "@emailjs/browser";
import { submitEnquiry } from "../../services/api";
import "./ContactPage.css";
import { FiChevronDown } from "react-icons/fi";
import FormDialog from "./FormDialog";

const SERVICE_LABELS = {
  commercial: "Commercial Construction",
  residential: "Residential Construction",
  interior: "Interior Design",
};

const EMPTY_FORM = {
  fullName: "",
  phone: "",
  email: "",
  serviceType: "",
  projectLocation: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [dialog, setDialog] = useState(null); // { type, title, message, phone }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 1) Email — the website's existing EmailJS setup (same mail id as before)
  const sendEmail = (data) =>
    emailjs.send(
      "service_l48ozsx",     // 🔥 service key
      "template_ykic31i",    // 🔥 template key
      {
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        serviceType: data.serviceType,
        projectLocation: data.projectLocation,
        message: data.message,
      },
      "QKYSd7-BErjRtHM8D"      // 🔥 public key
    );

  // 2) Save — shows in Admin > Enquiries
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    if (!form.fullName.trim() || !form.phone.trim()) {
      setDialog({
        type: "warning",
        title: "Almost there",
        message: "Please enter your name and phone number so our team can reach you.",
      });
      return;
    }

    const honeypot = e.target.elements.website?.value || "";
    if (honeypot) return; // spam bot

    const data = { ...form, serviceType: SERVICE_LABELS[form.serviceType] || form.serviceType };

    setSending(true);
    const [mail, saved] = await Promise.allSettled([sendEmail(data), submitEnquiry(data)]);
    setSending(false);

    if (mail.status === "rejected") console.log("Email failed:", mail.reason);
    if (saved.status === "rejected") console.log("Admin panel save failed:", saved.reason);

    // Success if the enquiry reached at least one place (mail or admin panel)
    if (mail.status === "fulfilled" || saved.status === "fulfilled") {
      setDialog({
        type: "success",
        title: `Thank you${data.fullName ? `, ${data.fullName.split(" ")[0]}` : ""}!`,
        message: "Your enquiry has been received. Our team will contact you shortly.",
      });
      setForm(EMPTY_FORM);
    } else {
      setDialog({
        type: "error",
        title: "Message not sent",
        message: "Something went wrong while sending your enquiry. Please try again, or call us directly.",
        phone: "+91 82208 09407",
      });
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {dialog && <FormDialog {...dialog} onClose={() => setDialog(null)} />}

      {/* Row 1 */}
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label className="contact-form__label">Full Name</label>
          <input
            type="text"
            name="fullName"
            className="contact-form__input"
            placeholder="John Doe"
            value={form.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="contact-form__field">
          <label className="contact-form__label">Phone Number</label>
          <input
            type="tel"
            name="phone"
            className="contact-form__input"
            placeholder="+91 00000 00000"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Row 2 */}
      <div className="contact-form__field contact-form__field--full">
        <label className="contact-form__label">Email Address</label>
        <input
          type="email"
          name="email"
          className="contact-form__input"
          placeholder="john@example.com"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      {/* Row 3 */}
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label className="contact-form__label">Service Type</label>
          <div className="contact-form__select-wrapper">
            <select
              name="serviceType"
              className="contact-form__input contact-form__select"
              value={form.serviceType}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="commercial">Commercial Construction</option>
              <option value="residential">Residential Construction</option>
              <option value="interior">Interior Design</option>
            </select>
            <div className="contact-form__select-icon">
              <FiChevronDown size={20} color="#F4A62A" />
            </div>
          </div>
        </div>

        <div className="contact-form__field">
          <label className="contact-form__label">Project Location</label>
          <input
            type="text"
            name="projectLocation"
            className="contact-form__input"
            placeholder="Area Name"
            value={form.projectLocation}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Row 4 */}
      <div className="contact-form__field contact-form__field--full">
        <label className="contact-form__label">Your Message</label>
        <textarea
          name="message"
          className="contact-form__input contact-form__textarea"
          placeholder="Tell us about your dream project..."
          value={form.message}
          onChange={handleChange}
          rows={5}
        />
      </div>

      {/* Hidden spam trap — real visitors never see or fill this */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />

      {/* Submit */}
      <button type="submit" className="contact-form__submit" disabled={sending}>
        {sending ? "SENDING..." : "SEND MESSAGE"}
      </button>

    </form>
  );
}
