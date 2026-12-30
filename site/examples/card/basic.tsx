import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "devign";

export default function Example() {
  return (
    <Card variant="solid" className="w-80 max-w-full">
      <CardHeader>
        <CardTitle>Pottery for beginners</CardTitle>
        <CardDescription>Saturdays, 10am to noon</CardDescription>
      </CardHeader>
      <CardContent>Six weeks, clay and firing included. Four places left.</CardContent>
      <CardFooter><Button size="sm">Book a place</Button></CardFooter>
    </Card>
  );
}
