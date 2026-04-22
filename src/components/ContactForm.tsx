import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Modal from './Modal.tsx';

type ContactValues = {
  sender: string;
  email: string;
  message: string;
};

const ContactForm = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactValues | null>(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>();

  const onSubmit = async (data: ContactValues) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSubmittedData(data);
    setIsModalOpen(true);
    reset();
  };

  return (
    <>
      <section className="contact-form glass">
        <h3>Drop me a message</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              {...register("sender", { required: "Name is required" })}
              placeholder="Your name.."
              className="theme-input"
            />
            {errors.sender && <span className="error">{errors.sender.message}</span>}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
              })}
              placeholder="name@example.com"
              className="theme-input"
            />
            {errors.email && <span className="error">{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              {...register("message", { required: "Message is required" })}
              placeholder="Drop it here!"
              rows={5}
              className="theme-input"
            />
            {errors.message && <span className="error">{errors.message.message}</span>}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-submit">
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Message Received!"
      >
        <div className="submission-decor">
          <p><strong>Sender:</strong> <span className="text-accent">{submittedData?.sender}</span></p>
          <div className="message-preview">
            <p><strong>Message:</strong></p>
            <p className="message-text">{submittedData?.message}</p>
          </div>
          <p className="thank-you">I'll get back to you shortly at <span className="text-accent">{submittedData?.email}</span>.</p>
        </div>
      </Modal>

      <style>{`
        .contact-form {
          padding: 3rem;
          border-radius: 24px;
        }
        .contact-form h3 { margin-bottom: 2rem; font-size: 1.75rem; }
        .form-group { margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .form-group label { font-size: 0.9rem; font-weight: 500; color: var(--secondary-color); }
        .theme-input {
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(0, 0, 0, 0.05);
          color: var(--text-color);
          font-family: inherit;
          font-size: 1rem;
          transition: border-color 0.3s;
        }
        .theme-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        .error { color: #f87171; font-size: 0.8rem; }
        .btn-submit {
          width: 100%;
          padding: 1rem;
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 1rem;
          transition: opacity 0.3s;
        }
        .btn-submit:hover { opacity: 0.9; }
        .btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }

        .submission-decor {
          padding: 1rem 0;
        }
        .text-accent {
          color: var(--primary-color);
          font-weight: 600;
        }
        .message-preview {
          margin: 1.5rem 0;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          border-left: 4px solid var(--primary-color);
        }
        .message-text {
          font-style: italic;
          color: var(--secondary-color);
        }
        .thank-you {
          margin-top: 1.5rem;
          font-size: 0.9rem;
          text-align: center;
        }
      `}</style>
    </>
  );
};

export default ContactForm;
