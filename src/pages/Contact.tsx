import ContactForm from '../components/ContactForm.tsx';
import ContactInfo from '../components/ContactInfo.tsx';

const Contact = () => {
  return (
    <div className="page-contact section-spacing">
      <div className="contact-layout editorial-split">
        <div className="contact-editorial-side text-reveal">
          <ContactInfo />
        </div>
        <div className="contact-form-side">
          <div className="form-container-premium glass">
            <ContactForm />
          </div>
        </div>
      </div>
      <style>{`
        .page-contact { max-width: 1400px; margin: 0 auto; }
        .contact-editorial-side { display: flex; flex-direction: column; gap: 6rem; }
        .form-container-premium { padding: 4rem; border-radius: 48px; position: sticky; top: 120px; }
        .map-integration { max-width: 90%; }
        @media (max-width: 968px) {
          .contact-layout { grid-template-columns: 1fr; }
          .form-container-premium { padding: 2rem; position: static; }
        }
      `}</style>
    </div>
  );
};

export default Contact;
