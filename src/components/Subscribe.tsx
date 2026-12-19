import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";

function Subscribe() {
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const userEmail = email.trim().toLowerCase();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(userEmail)) {
      setMessage("Please enter a valid email address.");
      setSuccess(false);
      return;
    }

    try {
      const stored = localStorage.getItem("shopease-subscribers");
      const parsed: unknown = stored ? JSON.parse(stored) : [];

      const subscribers: string[] = Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === "string")
        : [];

      if (subscribers.includes(userEmail)) {
        setMessage("This email is already subscribed.");
        setSuccess(false);
        return;
      }

      localStorage.setItem(
        "shopease-subscribers",
        JSON.stringify([...subscribers, userEmail])
      );

      setMessage("Thank you for subscribing!");
      setSuccess(true);
      setEmail("");
    } catch {
      setMessage("Unable to save your subscription. Please try again.");
      setSuccess(false);
    }
  };

  return (
    <section className="subscribe-section" id="subscribe">
      <div className="subscribe-container">

        <div className="subscribe-icon">
          <Mail size={30} />
        </div>

        <span className="subscribe-label">
          THE SHOPEASE NEWSLETTER
        </span>

        <h2>
          A little something
          <br />
          <span>for your inbox.</span>
        </h2>

        <p className="subscribe-description">
          Be the first to discover new collections, exclusive
          offers, and carefully curated shopping inspiration.
        </p>

        <form
          className="subscribe-form"
          onSubmit={handleSubscribe}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            aria-label="Email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
              setSuccess(false);
            }}
            required
          />

          <button type="submit">
            Subscribe
            <ArrowRight size={18} />
          </button>
        </form>

        {message && (
          <div
            className={`subscribe-message ${success ? "success" : "error"}`}
            role="status"
            aria-live="polite"
          >
            {success && <CheckCircle size={18} />}
            {message}
          </div>
        )}

        <p className="subscribe-note">
          No spam, just good things. Unsubscribe anytime.
        </p>

      </div>
    </section>
  );
}

export default Subscribe;