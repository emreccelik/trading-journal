export default function ColorBlobs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="animate-float absolute -left-16 -top-16 size-64 rounded-full bg-orange-300/50 blur-3xl md:size-96" />
      <div
        style={{ animationDelay: "-3s" }}
        className="animate-float absolute -right-16 top-8 size-64 rounded-full bg-violet-300/50 blur-3xl md:size-96"
      />
      <div
        style={{ animationDelay: "-6s" }}
        className="animate-float absolute left-1/3 top-40 size-56 rounded-full bg-sky-300/40 blur-3xl md:size-80"
      />
    </div>
  );
}