/* eslint-disable @next/next/no-img-element */
import { motion } from 'framer-motion';
import Marquee from '@/components/ui/marquee';

const TrustedBrands = () => {
  const techGiants = [
    { 
      name: 'Google', 
      logo: '/brands/google.svg'
    },
    { 
      name: 'Apple', 
      logo: '/brands/apple.svg'
    },
    { 
      name: 'SpaceX',
      logo: '/brands/spacex.svg'
    },
    { 
      name: 'OpenAI',
      logo: '/brands/openai.svg'
    },
    { 
      name: 'Microsoft',
      logo: '/brands/microsoft.svg'
    },  
    { 
      name: 'Amazon',
      logo: '/brands/amazon.svg'
    },
    { 
      name: 'Youtube',
      logo: '/brands/youtube.svg'
    },
    { 
      name: 'Tesla',
      logo: '/brands/tesla.svg'
    },
    { 
      name: 'Spotify',
      logo: '/brands/spotify.svg'
    },
    { 
      name: 'Uber',
      logo: '/brands/uber.svg'
    }
  ];

  return (
    <section className="pt-10 md:pt-15 pb-15 bg-background overflow-hidden border-b border-border/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold text-muted-foreground tracking-wider mb-6 uppercase">
            Trusted by Leading Brands
          </p>
        </motion.div>

        {/* Marquee Container with fade shadows */}
        <div className="relative">
          {/* Left fade shadow */}
          <div className="absolute start-0 top-0 w-20 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          
          {/* Right fade shadow */}
          <div className="absolute end-0 top-0 w-20 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          {/* Marquee */}
          <Marquee  pauseOnHover>
            {techGiants.map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex items-center gap-3 mx-8 whitespace-nowrap flex-shrink-0 opacity-60 dark:opacity-100 transition-all duration-300"
              >
                <img src={company.logo} alt={company.name} className="max-h-10 dark:grayscale-1"/>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;
