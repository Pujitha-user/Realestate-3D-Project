export function Logo() {
  return (
    <a
      href="#home"
      aria-label="Pujitha Constructions home"
      className="group inline-flex items-center gap-3 text-fg"
    >
      <span className="relative grid size-8 place-items-center rounded-full border border-current/35">
        <span className="absolute h-3.5 w-3.5 rotate-45 border border-accent" />
        <span className="size-1 rounded-full bg-accent" />
      </span>
      <span className="text-[9px] font-semibold uppercase leading-[1.55] tracking-[0.2em]">
        Pujitha
        <br />
        Constructions
      </span>
    </a>
  );
}
