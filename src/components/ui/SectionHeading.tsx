type SectionHeadingProps = {
  id: string
  index: string
  title: string
  lede?: string
}

export function SectionHeading({ id, index, title, lede }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-12">
      <p className="text-xs font-medium tracking-[0.22em] text-accent uppercase">
        {index}
      </p>
      <h2
        id={`${id}-heading`}
        className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl"
      >
        {title}
      </h2>
      {lede ? (
        <p className="mt-4 text-base leading-relaxed text-pretty text-zinc-400">
          {lede}
        </p>
      ) : null}
    </div>
  )
}
