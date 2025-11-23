import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";

export default async function Page() {
  const message = await fetch("http://localhost:3005/").then((e) => e.json());
  console.log(message);
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Hello World</h1>
        <Button size="sm">Button</Button>
        <Badge variant="destructive">Secondary</Badge>
      </div>
    </div>
  );
}
