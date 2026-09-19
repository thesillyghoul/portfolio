interface LoadingProps {
  title: string;
  className: string;
}

export default function Loading({ title, className }: LoadingProps) {
  return (
    <section className={`${className} flex flex-col items-center justify-center`}>
      <div className="animate-spin rounded-full h-12 w-12 border-b-2" />
      <p className="font-mono mt-4">&lt; Loading {title} &gt;</p>
    </section>
  );
}
