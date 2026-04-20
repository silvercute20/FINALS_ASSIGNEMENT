import ContactForm from '../components/ContactForm.tsx';
import ContactInfo from '../components/ContactInfo.tsx';
import MapSection from '../components/MapSection.tsx';

const Contact = () => {
  return (
    <div className="page-contact">
      <ContactInfo />
      <div className="contact-grid">
        <ContactForm />
        <MapSection />
      </div>
      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;
