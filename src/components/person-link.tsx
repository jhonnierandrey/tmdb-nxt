import { getPersonSearchUrl } from "@/lib/utils";

type Props = {
  name: string;
  role: string;
  className?: string;
  children?: React.ReactNode;
};

/** Opens a Google search for a person in a new tab. */
export function PersonLink({ name, role, className, children }: Props) {
  return (
    <a
      href={getPersonSearchUrl(name, role)}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      {children ?? name}
      <span className="sr-only"> (search on Google, opens in a new tab)</span>
    </a>
  );
}
