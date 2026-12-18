import Image from "next/image";

/**
 * Dark hero header shared by all inner pages.
 * Every page starts dark so the transparent navbar reads correctly on top.
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  image,
  children,
}) {
  return (
    <header className="noise relative overflow-hidden bg-forest text-paper">
      {image && (
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/55 to-forest"
      />

      <div className="container-x relative pb-14 pt-32 md:pb-20 md:pt-44">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="eyebrow eyebrow-light mb-5">{eyebrow}</p>
          )}
          <h1 className="font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/75 md:text-lg">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>

      {/* decorative bottom edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-saffron/60 to-transparent"
      />
    </header>
  );
}
