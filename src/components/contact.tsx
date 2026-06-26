export function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-xl text-center">
        <h3 className="mb-6 text-2xl font-bold text-foreground">
          Get In Touch
        </h3>
        <p className="mb-10 text-base leading-relaxed text-muted">
          I&apos;m always open to discussing new opportunities, interesting
          projects, or just having a conversation about technology. Feel free to
          reach out.
        </p>
        <a
          href="mailto:varunparas.srivastava8@gmail.com"
          className="inline-block rounded-md border border-accent px-8 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
}
