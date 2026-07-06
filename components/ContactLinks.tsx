type ContactLinksProps = {
  email: string;
  github: string;
  linkedin: string;
  resume: string;
};

export function ContactLinks({
  email,
  github,
  linkedin,
  resume,
}: ContactLinksProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <a className="button-primary" href={`mailto:${email}`}>
        Email me
      </a>
      <a
        className="button-secondary"
        href={github}
        rel="noopener noreferrer"
        target="_blank"
      >
        GitHub
      </a>
      <a
        className="button-secondary"
        href={linkedin}
        rel="noopener noreferrer"
        target="_blank"
      >
        LinkedIn
      </a>
      <a
        className="button-secondary"
        href={resume}
        rel="noopener noreferrer"
        target="_blank"
      >
        Resume
      </a>
    </div>
  );
}
