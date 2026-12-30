import { Tabs, TabsContent, TabsList, TabsTrigger } from "devign";

export default function Example() {
  return (
    <Tabs defaultValue="details" className="w-96 max-w-full">
      <TabsList>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
        <TabsTrigger value="delivery">Delivery</TabsTrigger>
      </TabsList>
      <TabsContent value="details">Oak, 120 cm wide, made in Wales.</TabsContent>
      <TabsContent value="reviews">4.8 out of 5 from 36 people.</TabsContent>
      <TabsContent value="delivery">Two weeks, carried to the room you choose.</TabsContent>
    </Tabs>
  );
}
