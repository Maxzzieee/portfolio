interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
}

export default function SectionWrapper({ id, children, className = "" }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`max-w-5xl mx-auto px-6 py-20 ${className}`}
    >
      {children}
    </section>
  );
}
