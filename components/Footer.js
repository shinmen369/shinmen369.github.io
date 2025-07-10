import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import footerInfo from "../data/footerInfo.json";

const iconMap = {
  FaFacebook: FaFacebook,
  FaInstagram: FaInstagram,
  FaTwitter: FaTwitter,
  FaYoutube: FaYoutube,
  FaEnvelope: FaEnvelope,
};

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 space-y-6 text-sm">

        {/* Top Row: Socials + Website Name/Motto */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6">
          
          {/* Social + Contact (Left Side) */}
          <div className="space-y-4 text-center md:text-left">
            {/* Social Icons */}
            <div className="flex justify-center md:justify-start space-x-6">
              {footerInfo.socials.map((social, idx) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    className="hover:text-yellow-400"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>

            {/* Contact Info */}
            <div className="space-y-1">
              <p>
                <FaEnvelope className="inline mr-2" />
                {footerInfo.contact.email}
              </p>
              <p>
                <FaPhone className="inline mr-2" />
                {footerInfo.contact.phone}
              </p>
            </div>
          </div>

          {/* Website Name + Motto (Right Side) */}
          <div className="text-center md:text-right space-y-1">
            <h3 className="text-lg font-semibold text-yellow-400">
              {footerInfo.websiteName || "My Trekking Guide"}
            </h3>
            <p className="text-gray-300">
              {footerInfo.motto || "Explore. Discover. Experience."}
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="text-center text-gray-400 border-t border-gray-600 pt-4">
          &copy; {new Date().getFullYear()} {footerInfo.author}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
