import { useState } from "react";
import { Button, Stepper } from "devign";

const STEPS = [{ title: "Basket" }, { title: "Delivery" }, { title: "Payment" }];

export default function Example() {
  const [step, setStep] = useState(1);

  return (
    <div className="grid gap-6">
      <Stepper steps={STEPS} current={step} onStepClick={setStep} />
      <Button size="sm" className="justify-self-start" disabled={step === STEPS.length} onClick={() => setStep(step + 1)}>
        {step === STEPS.length ? "All done" : "Continue"}
      </Button>
    </div>
  );
}
