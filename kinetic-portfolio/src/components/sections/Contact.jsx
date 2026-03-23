import { contactInfo } from "../../data/content";
import useScrollReveal from "../../hooks/useScrollReveal";

export default function Contact() {
  const { ref: leftRef, visible: leftVisible } = useScrollReveal(0.2);
  const { ref: formRef, visible: formVisible } = useScrollReveal(0.15);

  return (
    <section className="py-32 px-6 bg-surface-container-low" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left column — slides up */}
          <div
            ref={leftRef}
            className={`transition-all duration-[1000ms] ease-out ${
              leftVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 md:mb-8">
              Start a <br />
              <span className="text-gradient">Project</span>
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant mb-8 md:mb-12 max-w-md">
              Looking for a developer who understands the intersection of
              high-end design and robust engineering? Let&apos;s connect.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">
                    mail
                  </span>
                </div>
                <span className="text-base md:text-lg font-medium break-all sm:break-normal">
                  {contactInfo.email}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">
                    location_on
                  </span>
                </div>
                <span className="text-base md:text-lg font-medium">
                  {contactInfo.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right column — scales up from slightly smaller */}
          <div
            ref={formRef}
            className={`p-6 md:p-10 rounded-xl glass border border-white/5 shadow-2xl transition-all duration-[1000ms] ease-out delay-150 ${
              formVisible
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-8 scale-[0.96]"
            }`}
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs text-on-surface-variant uppercase tracking-widest block">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-surface-container-highest/50 border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-on-surface-variant uppercase tracking-widest block">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-surface-container-highest/50 border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-on-surface-variant uppercase tracking-widest block">
                  Message
                </label>
                <textarea
                  placeholder="How can I help you?"
                  rows={4}
                  className="w-full bg-surface-container-highest/50 border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary transition-all resize-none outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-main text-on-primary-fixed py-5 rounded-lg font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
