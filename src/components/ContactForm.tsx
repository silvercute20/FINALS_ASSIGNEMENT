import { useForm } from 'react-hook-form';

type FormData = {
  name: string;
  email: string;
  message: string;
};

const ContactForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    console.log("Form Data:", data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert("Message sent successfully!");
  };

  return (
    <section className="contact-form glass">
      <h3>Drop me a message</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Full Name</label>
          <input 
            {...register("name", { required: "Name is required" })} 
            placeholder="John Doe"
          />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input 
            {...register("email", { 
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
            })} 
            placeholder="john@example.com"
          />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea 
            {...register("message", { required: "Message is required" })} 
            placeholder="How can I help you?"
            rows={5}
          />
          {errors.message && <span className="error">{errors.message.message}</span>}
        </div>

        <button type="submit" disabled={isSubmitting} className="btn-submit">
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>

      <style>{`
        .contact-form {
          padding: 3rem;
          border-radius: 24px;
        }
        .contact-form h3 { margin-bottom: 2rem; font-size: 1.75rem; }
        .form-group { margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .form-group label { font-size: 0.9rem; font-weight: 500; color: var(--secondary-color); }
        .form-group input, .form-group textarea {
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(0, 0, 0, 0.05);
          color: var(--text-color);
          font-family: inherit;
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
        }
        .btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }
      `}</style>
    </section>
  );
};

export default ContactForm;
