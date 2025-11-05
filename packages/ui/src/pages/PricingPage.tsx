import { Container, Header } from "@cloudscape-design/components";
import { type FunctionComponent } from "react";

export const PricingPage: FunctionComponent = () => {
  return (
    <Container>
      <div className="py-20">
        <Header variant="h1" description="Simple, transparent pricing for teams of all sizes">
          Pricing
        </Header>
      </div>
    </Container>
  );
};
