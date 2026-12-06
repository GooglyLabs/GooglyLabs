export function Introduction() {
  return (
    <section aria-labelledby="intro-heading" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">
              DIGITAL FOUNDATION
            </p>
            <h2
              id="intro-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
            >
              Your Ideas Deserve a Better Digital Experience.
            </h2>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-base leading-relaxed text-[#64748B] sm:text-lg">
              A website is often the first place prospective customers evaluate your business. When
              pages load slowly, feel cluttered, or break on mobile devices, strong ideas lose
              momentum before a conversation even starts.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              GooglyLabs partners with businesses to design and engineer clean, modern websites
              built around clarity, speed, and usability—helping you present your work with
              confidence and turn visitors into meaningful inquiries.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">
          <div>
            <h3 className="text-base font-semibold text-[#111827]">Clarity Before Decoration</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Every layout is structured so visitors immediately understand what you offer, who it
              is built for, and what step to take next.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#111827]">Responsive by Default</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Designed and tested across mobile screens, tablets, and desktop monitors for smooth
              reading and effortless touch interaction.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#111827]">Clean, Maintainable Code</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Built with modern component standards and semantic markup so your digital presence
              stays fast, accessible, and easy to extend.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
