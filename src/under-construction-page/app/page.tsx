import { Coffee, HardHat } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="max-w-md w-full text-center shadow-md">
        <CardContent className="pt-10 pb-10 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 text-muted-foreground">
            <HardHat className="w-7 h-7" />
            <Coffee className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Under Construction
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed">
              Sit back, relax while we work and enjoy a{" "}
              <span className="font-medium text-foreground italic">
                Cimbalino
              </span>
              .
            </p>
          </div>

          <p className="text-xs text-muted-foreground/60">
            cimbalino · an espresso, Porto dialect
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
