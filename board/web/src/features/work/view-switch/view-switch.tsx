import { Button } from "@fradelli/ui/button";
import { Link } from "react-router";
import { getViewAddress, VIEWS, type WorkView } from "./view-switch.utils";

export function ViewSwitch({ address, view }: { address: URLSearchParams; view: WorkView }) {
  return (
    <nav aria-label="Views of the work">
      <ul className="flex flex-wrap gap-1">
        {VIEWS.map(({ value, label }) => (
          <li key={value}>
            <Button asChild variant={value === view ? "secondary" : "ghost"}>
              <Link to={getViewAddress(address, value)} aria-current={value === view ? "page" : undefined}>
                {label}
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
