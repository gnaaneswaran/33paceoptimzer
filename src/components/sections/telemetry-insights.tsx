import TelemetryForm from "@/components/telemetry-form";

export default function TelemetryInsights() {
  return (
    <section id="insights" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary">
            AI-Powered Telemetry Insights
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Paste raw telemetry data to generate expert analysis, performance metrics, and actionable recommendations instantly.
          </p>
        </div>
        <TelemetryForm />
      </div>
    </section>
  );
}
