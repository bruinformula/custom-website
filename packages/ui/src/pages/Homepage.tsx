import { type FunctionComponent } from "react";

export const Homepage: FunctionComponent = () => {
  const features = [
    "Real-time wire harness design validation",
    "Automated compliance checking and reporting",
    "Intelligent routing optimization",
    "Component library management",
    "Multi-user collaboration tools",
    "Version control and change tracking",
    "Manufacturing documentation generation",
    "Cost estimation and analysis",
  ];

  return (
    <div className="container mx-auto px-6 pt-12">
      <div className="relative flex items-start">
        {/* Left side - Header text starting from center */}
        <div className="absolute right-1/2 left-6 flex justify-end pr-8">
          <h1
            style={{
              fontSize: "clamp(2rem, 4vw, 4rem)",
              lineHeight: "1.1",
              fontWeight: "bold",
              color: "#232f3e",
            }}
          >
            <span style={{ whiteSpace: "nowrap" }}>Wire harness software</span>
            <br />
            <span style={{ whiteSpace: "nowrap" }}>that makes sense</span>
          </h1>
        </div>

        {/* Right side - Features starting from center */}
        <div className="absolute right-6 left-1/2 pl-8">
          <ul className="max-w-2xl space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start text-lg text-gray-700">
                <span className="mt-1 mr-3 flex-shrink-0 text-blue-600">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
