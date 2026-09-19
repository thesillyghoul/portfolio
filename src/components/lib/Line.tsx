interface LineProps {
  className: string;
}

export default function Line({ className }: LineProps) {
  return <div className={`${className} h-0.5 rounded-full mx-auto bg-current`} />;
}
