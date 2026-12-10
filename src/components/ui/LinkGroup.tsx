export type SiteLink = {
  href: string;
  label: string;
  download?: boolean;
};

export default function LinkGroup({ links }: { links: SiteLink[] }) {
  return (
    <p className="links">
      {links.map((link) => (
        <a key={`${link.href}-${link.label}`} href={link.href} download={link.download}>
          {link.label}
        </a>
      ))}
    </p>
  );
}
