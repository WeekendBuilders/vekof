import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-[#222]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-white text-black">
              <span className="text-xs font-bold">D</span>
            </div>
            <span className="text-sm font-semibold">DevMet</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted">
            The professional network for developer meetups, hackathons and
            communities.
          </p>
        </div>
        {[
          {
            title: "Product",
            links: [
              ["Explore", "/explore"],
              ["Map", "/map"],
              ["Communities", "/communities"],
              ["Host", "/host"],
            ],
          },
          {
            title: "Company",
            links: [
              ["About", "/"],
              ["Pricing", "/pricing"],
              ["Careers", "/"],
              ["Blog", "/"],
            ],
          },
          {
            title: "Legal",
            links: [
              ["Terms", "/"],
              ["Privacy", "/"],
              ["Security", "/"],
              ["Contact", "/"],
            ],
          },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-xs font-medium uppercase tracking-wider text-muted">
              {col.title}
            </div>
            <ul className="mt-4 space-y-2">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-secondary hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[#222]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-xs text-muted">
          <span>© 2026 DevMet Labs, Inc.</span>
          <span>Made for developers.</span>
        </div>
      </div>
    </footer>
  );
}
