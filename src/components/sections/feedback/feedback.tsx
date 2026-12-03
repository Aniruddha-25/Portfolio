import { useState } from "react";
import Button from "../../common/button/Button";
import "./feedback.css";
import "./feedback_notification.css";

const emptyForm = { name: "", email: "", message: "" };

function Feedback() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [sending, setSending] = useState(false);

  // Shows the matching toast for five seconds.
  const showNotification = (result: "success" | "error") => {
    setStatus(result);
    const el = document.getElementById(`${result}-message`);
    if (el) {
      el.classList.add("show");
      setTimeout(() => el.classList.remove("show"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    e.target.setCustomValidity("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const values = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    // `required` accepts whitespace-only text, so reject it with the same native prompt.
    const blank = Object.entries(values).find(([, value]) => !value);
    if (blank) {
      const field = e.currentTarget.elements.namedItem(blank[0]) as
        | HTMLInputElement
        | HTMLTextAreaElement;
      field.setCustomValidity("Please fill out this field.");
      field.reportValidity();
      return;
    }

    setSending(true);
    // EmailJS is only fetched once there is a valid message to send. A failed fetch shows the error toast.
    import("@emailjs/browser")
      .then(({ default: emailjs }) =>
        emailjs.send("service_iopqhqc", "template_zw0i4e7", values, "TT-vlIY187_yLNCqQ"),
      )
      .then(() => {
        showNotification("success");
        setFormData(emptyForm);
      })
      .catch(() => showNotification("error"))
      .finally(() => setSending(false));
  };

  return (
    <>
      <section id="feedback" className="section">
        <h2>Feedback</h2>

        <form id="feedback-form" className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="feedback-name">Name:</label>
            <input
              id="feedback-name"
              type="text"
              name="name"
              placeholder="Your Name"
              maxLength={100}
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="feedback-email">Email:</label>
            <input
              id="feedback-email"
              type="email"
              name="email"
              placeholder="Your Email"
              maxLength={254}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="feedback-message">Message:</label>
            <textarea
              id="feedback-message"
              name="message"
              rows={5}
              placeholder="Your Feedback"
              maxLength={2000}
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <Button text="Submit Feedback" type="submit" disabled={sending} />
        </form>
      </section>

      {/* Outside the section: its content-visibility would trap the fixed-position toasts. */}
      <div className="form-messages">
        <div id="success-message" className="notification success" aria-hidden={status !== "success"}>
          Feedback sent successfully!
        </div>

        <div id="error-message" className="notification error" aria-hidden={status !== "error"}>
          Failed to send feedback. Please try again.
        </div>
      </div>
    </>
  );
}

export default Feedback;
