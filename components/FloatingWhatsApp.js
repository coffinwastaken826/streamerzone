import { questionLink } from '../lib/site';
import { WhatsAppIcon } from './Footer';

export default function FloatingWhatsApp() {
  return (
    <a
      className="wa-float"
      href={questionLink}
      target="_blank"
      rel="noopener"
      aria-label="Chat to StreamerZone on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
