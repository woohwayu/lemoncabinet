import { Button } from "@lemoncabinet-ui/react";

function App() {
  return (
    <main>
      <h1>Button</h1>

      <section>
        <h2>Primary</h2>

        <Button size="sm">
          Small
        </Button>

        <Button size="md">
          Medium
        </Button>
      </section>

      <section>
        <h2>Secondary</h2>

        <Button
          variant="secondary"
          size="sm"
        >
          Small
        </Button>

        <Button
          variant="secondary"
          size="md"
        >
          Medium
        </Button>
      </section>

      <section>
        <h2>States</h2>

        <Button>Default</Button>

        <Button disabled>
          Disabled
        </Button>
      </section>
    </main>
  );
}

export default App;