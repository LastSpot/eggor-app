import {
  CircleDollarSign,
  Infinity as InfinityIcon,
  DollarSign,
} from "lucide-react";

const features = [
  {
    title: "Instant Cashback",
    icon: CircleDollarSign,
    description: "No more 30-days hold. No more contact support.",
  },
  {
    title: "Zero Floor & Ceiling",
    icon: InfinityIcon,
    description: "No more 30-days hold. No more contact support.",
  },
  {
    title: "Yours to Claim",
    icon: DollarSign,
    description: "No more 30-days hold. No more contact support.",
  },
];

export default function FeaturesSection() {
  return (
    <main className="flex flex-col gap-4">
      <h1 className="text-4xl font-bold text-left">Key Features</h1>
      <p className="text-lg text-left text-muted-foreground">
        Eggor offers a unique cashback experience tailored to you.
      </p>
      <div className="flex flex-row gap-4 mt-6">
        {features.map((feature) => {
          return (
            <div
              key={feature.title}
              className="flex flex-col gap-2 border p-6 rounded-2xl max-w-sm"
            >
              <feature.icon className="w-6 h-6" />
              <div className="flex flex-col">
                <h2 className="text-xl font-bold">{feature.title}</h2>
                <p className="text-md text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
