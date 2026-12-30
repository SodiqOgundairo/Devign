import { useState } from "react";
import { Button, LoadingOverlay } from "devign";

export default function Example() {
  const [loading, setLoading] = useState(false);

  const refresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  };

  return (
    <LoadingOverlay loading={loading} label="Getting the latest rates">
      <div className="grid w-72 max-w-full justify-items-start gap-4 p-4">
        <p>1 GBP buys 1.17 EUR</p>
        <Button size="sm" variant="outline" onClick={refresh}>Refresh</Button>
      </div>
    </LoadingOverlay>
  );
}
