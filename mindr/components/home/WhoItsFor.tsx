import {
  Building2,
  Dumbbell,
  Globe,
  PartyPopper,
  Scissors,
  Shirt,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const categories = [
  { icon: UtensilsCrossed, title: "Restaurants", example: "Show off tonight's special" },
  { icon: Shirt, title: "Clothing Brands", example: "Launch the new collection" },
  { icon: Scissors, title: "Barbers & Salons", example: "Fill next week's chairs" },
  { icon: Dumbbell, title: "Fitness Businesses", example: "Invite first-time members" },
  { icon: Building2, title: "Real Estate Agents", example: "Announce an open house" },
  { icon: Store, title: "Local Stores", example: "Bring the neighborhood in" },
  { icon: Globe, title: "Online Shops", example: "Spotlight a best seller" },
  { icon: PartyPopper, title: "Events & Services", example: "Get people to show up" },
];

export default function WhoItsFor() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          eyebrow="Who MindR Is For"
          title="Built for Business Owners, Not Video Editors."
          lead="If you have something to promote, MindR can build the campaign around it."
        />
        <ul className="mt-12 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <li
              key={category.title}
              className="flex items-start gap-4 rounded-2xl border border-seam bg-surface p-5 transition-colors hover:border-pulse/40"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pulse/10 text-pulse">
                <category.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold text-snow">{category.title}</h3>
                <p className="text-sm text-fog">{category.example}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
