import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { CustomBadge } from '@/components/custom/badge';
import { CustomTitle } from '@/components/custom/title';
import { CustomSubtitle } from '@/components/custom/subtitle';
import { RainbowButton } from '@/components/magicui/rainbow-button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const steps = [
    {
      id: 1,
      title: "Connect Your Data",
      description: "Seamlessly integrate your existing tools and data sources with our powerful platform in just a few clicks.",
      image: "/screens/4.png"
    },
    {
      id: 2,
      title: "AI-Powered Analysis",
      description: "Our advanced AI algorithms analyze your data patterns and provide intelligent insights automatically.",
      image: "/screens/5.png"
    },
    {
      id: 3,
      title: "Configure & Customize",
      description: "Tailor your solution to your specific needs with our intuitive configuration interface.",
      image: "/screens/3.png"
    },
    {
      id: 4,
      title: "Deploy & Scale",
      description: "Launch your optimized solution and watch it scale automatically as your business grows.",
      image: "/screens/6.png"
    },
  ];

  const stepDuration = 4000; // 8 seconds per step

  // Auto-advance steps with progress animation
  useEffect(() => {
    if (isPaused) return;
    
    setProgress(0);
    
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + (100 / (stepDuration / 50)); // Update every 50ms for smoother animation
      });
    }, 50);

    const stepTimeout = setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, stepDuration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(stepTimeout);
    };
  }, [activeStep, steps.length, isPaused]);

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    setIsPaused(true);
    // Resume auto-rotation after 10 seconds of user interaction
    setTimeout(() => setIsPaused(false), 10000);
  };

  return (
    <section className="py-24 border-b border-border/50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }} className="flex items-center justify-center flex-col text-center gap-5 mb-16">
          <CustomBadge>
            Easy Setup
          </CustomBadge>

          <CustomTitle>
            How It Works
          </CustomTitle>
          
          <CustomSubtitle>
            Our streamlined process gets you up and running quickly, with powerful AI doing the heavy lifting.
          </CustomSubtitle>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Step Navigation */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={cn(
                  'rounded-lg cursor-pointer transition-all duration-300 border overflow-hidden',
                  index === activeStep && 'bg-background border-border/50 shadow-sm shadow-black/5',
                  index !== activeStep && 'hover:bg-background border-transparent hover:border-border/50 hover:shadow-sm hover:shadow-black/5'
                )}
                onClick={() => handleStepClick(index)}
              >
                <h3 className={cn(
                  'p-5 pb-3 text-xl font-bold mb-0 transition-colors duration-300',
                  index === activeStep ? 'text-foreground' : 'text-secondary-foreground/70'
                )}>
                  {step.title}
                </h3>
                
                <AnimatePresence>
                  {index === activeStep && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-muted-foreground px-5 leading-relaxed">
                        {step.description}
                      </p>
                      
                      {/* Progress Bar - moved to bottom */}
                      <div className="mt-4">
                        <div className="w-full rounded-full h-[4px]">
                          <motion.div
                            className="h-[4px] bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                            style={{ width: `${progress}%` }}
                            transition={{ duration: 0.05, ease: "linear" }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Side - Fading Images */}
          <div className="relative h-56 md:h-72 lg:h-96 rounded-xl overflow-hidden border border-border p-2 bg-background">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeStep}
                src={steps[activeStep].image}
                alt={`${steps[activeStep].title} visualization`}
                className="w-full h-full object-cover border border-border rounded-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to get started? It takes less than 5 minutes.
          </p>
          <RainbowButton size="lg" asChild>
            <Link href="#cta">Start Your Journey</Link>
          </RainbowButton>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
