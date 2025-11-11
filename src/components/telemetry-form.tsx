"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { type InsightsResult, getTelemetryInsightsAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Zap } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const formSchema = z.object({
  trackName: z.string().min(3, "Track name is required"),
  raceData: z.string().min(20, "Please provide more detailed race data"),
});

type FormValues = z.infer<typeof formSchema>;

const sampleRaceData = `Lap,Time,S1,S2,S3,Tyre,SpeedTrap
1,91.3,28.1,32.5,30.7,Soft,325
2,90.5,27.8,32.1,30.6,Soft,328
3,90.8,27.9,32.3,30.6,Soft,327
4,95.2,29.5,34.1,31.6,Hard,315
5,94.8,29.3,33.9,31.6,Hard,318`;

export default function TelemetryForm() {
  const [result, setResult] = useState<InsightsResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      trackName: "Silverstone",
      raceData: sampleRaceData,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    const insightsResult = await getTelemetryInsightsAction(data);
    setResult(insightsResult);
    setIsLoading(false);
  };
  
  const tableHeaders = result?.tableData && result.tableData.length > 0 ? Object.keys(result.tableData[0]) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card className="bg-card border-border/50">
        <CardHeader>
          <CardTitle>Generate Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="trackName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Track Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Monza" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="raceData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telemetry Data (CSV format)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste your race data here..." className="h-48 font-mono text-xs" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Generate Insights
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="bg-card border-border/50 min-h-[500px]">
        <CardHeader>
          <CardTitle>AI Insights</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p>Our race engineer is analyzing the data...</p>
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center text-muted-foreground">
              <Zap className="h-8 w-8" />
              <p>Your generated insights will appear here.</p>
            </div>
          )}
          {result && (
            <div className="space-y-6">
              {result.error && <p className="text-destructive">{result.error}</p>}
              
              {result.insights && (
                 <div className="prose prose-sm prose-invert max-w-none">
                    <p>{result.insights}</p>
                 </div>
              )}

              {result.graphData && result.graphData.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Performance Graph</h3>
                  <ChartContainer config={{}} className="h-[250px] w-full">
                     <BarChart data={result.graphData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey={Object.keys(result.graphData[0])[0]} tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} />
                        <Tooltip content={<ChartTooltipContent />} cursor={{fill: 'hsl(var(--accent))'}} />
                        <Bar dataKey={Object.keys(result.graphData[0])[1]} fill="hsl(var(--primary))" radius={4} />
                    </BarChart>
                  </ChartContainer>
                </div>
              )}
              
              {result.tableData && result.tableData.length > 0 && (
                <div>
                    <h3 className="font-semibold mb-2">Data Table</h3>
                    <div className="border rounded-lg overflow-auto max-h-60">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    {tableHeaders.map(header => <TableHead key={header}>{header}</TableHead>)}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {result.tableData.map((row, rowIndex) => (
                                    <TableRow key={rowIndex}>
                                        {tableHeaders.map(header => <TableCell key={header}>{row[header]}</TableCell>)}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
