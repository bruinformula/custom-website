import { Container, Header } from "@cloudscape-design/components";
import { type FunctionComponent } from "react";

export const FeaturesPage: FunctionComponent = () => {
  return (
    <Container>
      <div className="py-20">
        <Header variant="h1" description="Explore the powerful features of Neeki">
          Features
        </Header>
      </div>
    </Container>
  );
};
