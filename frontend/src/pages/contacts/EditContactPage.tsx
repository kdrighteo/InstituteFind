import { useParams } from 'react-router-dom';
import ContactForm from '../../components/contacts/ContactForm';

const EditContactPage = () => {
  const { id } = useParams<{ id: string }>();
  
  if (!id) {
    return <div>No contact ID provided</div>;
  }

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ContactForm />
      </div>
    </div>
  );
};

export default EditContactPage;
