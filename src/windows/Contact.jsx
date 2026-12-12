import WindowWrapper from '../hoc/WindowWrapper';
import { WindowControls } from '../components';
import { socials } from '../constants';
import { ChevronRight, Mail } from 'lucide-react';

const email = 'sherigarashmit@gmail.com';

const Contact = () => {
  return (
    <>
      <div id="window-header">
        <WindowControls target={'contact'} />
        <h2>Contact Me</h2>
      </div>
      <div className="contact-body p-5 space-y-5">
        <div className="contact-profile">
          <img src="/images/ashmit.jpeg" alt="Ashmit" className="w-40 rounded-4xl mx-auto" />
          <h3 className="contact-desktop-title mx-auto w-fit text-3xl">Let's Connect</h3>
          <div className="contact-profile-details">
            <h3>Ashmit Sherigar</h3>
            <p>Software Developer</p>
          </div>
          <a className="contact-quick-action" href={`mailto:${email}`}><Mail aria-hidden="true" /> Email</a>
        </div>
        <p>
          Have an idea, project, or opportunity in mind? I'd love to hear from
          you. Feel free to reach out. I'm always open to connecting and building
          something great together.
        </p>
        <div className="contact-section-label">Contact information</div>
        <a className="contact-email flex-center gap-1" href={`mailto:${email}`}>
          <Mail className="icon" aria-hidden="true" />
          <span>{email}</span>
          <ChevronRight className="contact-chevron" aria-hidden="true" />
        </a>
        <div className="contact-section-label">Social profiles</div>
        <ul className="contact-socials">
          {socials.map(({ id, bg, link, icon, text }) => (
            <li key={id} style={{ backgroundColor: bg }}>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                title={text}
              >
                <img src={icon} alt="" className="size-5" />
                <p>{text === 'Twitter/X' ? 'Twitter / X' : text}</p>
                <ChevronRight className="contact-chevron" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, 'contact');
export default ContactWindow;
