import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "devign";

export default function Example() {
  return (
    <div className="grid w-[28rem] max-w-full gap-3">
      <Alert variant="info">
        <Info aria-hidden="true" className="h-4 w-4" />
        <AlertTitle as="p">The office is closed on Monday</AlertTitle>
        <AlertDescription>Orders placed after Friday noon go out on Tuesday.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheck aria-hidden="true" className="h-4 w-4" />
        <AlertTitle as="p">Your address is confirmed</AlertTitle>
      </Alert>
      <Alert variant="warning">
        <TriangleAlert aria-hidden="true" className="h-4 w-4" />
        <AlertTitle as="p">Your card expires this month</AlertTitle>
      </Alert>
      <Alert variant="error">
        <CircleAlert aria-hidden="true" className="h-4 w-4" />
        <AlertTitle as="p">The payment did not go through</AlertTitle>
        <AlertDescription>You have not been charged. Try another card.</AlertDescription>
      </Alert>
    </div>
  );
}
