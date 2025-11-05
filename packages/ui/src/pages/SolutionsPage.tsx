import { Container, Header } from "@cloudscape-design/components";
import { type FunctionComponent } from "react";

export const SolutionsPage: FunctionComponent = () => {
  return (
    <Container>
      <div className="py-20">
        <Header variant="h1" description="Discover how Neeki solves your challenges :)">
          Solutions
        </Header>
      </div>
    </Container>
  );
};
