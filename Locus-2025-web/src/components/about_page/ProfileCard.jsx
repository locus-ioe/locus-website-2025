import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import locuslogo from "/assets/home/footer_logo_2027.png";

const ProfileCard = ({
  imageUrl,
  name,
  designation,
  facebook,
  twitter,
  instagram,
  linkedin,
}) => {
  // Only the links that were actually provided will be shown
  const socials = [
    { label: "Facebook", url: facebook, Icon: Facebook },
    { label: "Twitter", url: twitter, Icon: Twitter },
    { label: "Instagram", url: instagram, Icon: Instagram },
    { label: "LinkedIn", url: linkedin, Icon: Linkedin },
  ].filter((s) => s.url);

  return (
    <div className='w-full max-w-xs mx-auto shadow-lg rounded-lg overflow-hidden flex flex-col transform transition-transform hover:scale-105'>
      {/* Image Section */}
      <div className='relative h-72'>
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          decoding="async"
          className='w-full h-full object-cover object-center'
        />
      </div>

      {/* Text Section */}
      <div className='p-4 flex flex-col flex-grow'>
        <p className='text-xs text-body flex items-center gap-2'>
          <div className='w-6 h-6'>
            <img
              src={locuslogo}
              alt='Locus Logo'
              className='w-full h-full object-contain'
            />
          </div>
          <span>{designation}</span>
        </p>

        <div className='flex items-center justify-between gap-2'>
          <h3 className='text-lg font-semibold text-white truncate text-left min-w-0'>
            {name}
          </h3>

          {socials.length > 0 && (
            <div className='flex items-center gap-2 shrink-0'>
              {socials.map(({ label, url, Icon }) => (
                <a
                  key={label}
                  href={url}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`${name} on ${label}`}
                  title={label}
                  className='w-8 h-8 flex items-center justify-center rounded-full border border-purple-500/50 text-[#e879f9] hover:bg-[#e879f9] hover:text-black transition-colors'
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;