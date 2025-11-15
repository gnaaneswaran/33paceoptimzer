
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { circuits } from "@/data/circuits";
import { useSimulation, WeatherCondition } from "@/context/simulation-context";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Sun, Cloud, CloudRain, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { useState } from "react";


const formSchema = z.object({
  numCars: z.coerce.number().min(2, "Must have at least 2 cars").max(20, "Cannot exceed 20 cars"),
  trackId: z.string().nonempty("Please select a track."),
  totalLaps: z.coerce.number().min(5, "Minimum 5 laps").max(100, "Maximum 100 laps"),
  safetyMode: z.enum(["None", "Yellow Flag", "Double Yellow", "Safety Car", "Red Flag"]),
  weather: z.enum(["Sunny", "Overcast", "Light Rain"]),
  fuelStrategy: z.enum(["Light", "Balanced", "Heavy"]),
  tyrePreset: z.enum(["Soft", "Medium", "Hard"]),
  randomness: z.number().min(0).max(100),
});

type FormValues = z.infer<typeof formSchema>;

const weatherOptions: { value: WeatherCondition, label: string, icon: React.ReactNode }[] = [
    { value: "Sunny", label: "Sunny", icon: <Sun className="h-5 w-5" /> },
    { value: "Overcast", label: "Overcast", icon: <Cloud className="h-5 w-5" /> },
    { value: "Light Rain", label: "Light Rain", icon: <CloudRain className="h-5 w-5" /> },
];

export function SimulationConfigDialog() {
  const { setSimulationConfig, setSimulationState, simulationConfig, selectedSeries } = useSimulation();
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const selectedCircuitData = circuits.find(c => c.id === simulationConfig.trackId) || circuits[0];

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        numCars: simulationConfig.numCars,
        trackId: simulationConfig.trackId,
        totalLaps: selectedCircuitData.totalLaps,
        safetyMode: simulationConfig.safetyMode,
        weather: simulationConfig.weather,
        fuelStrategy: simulationConfig.fuelStrategy,
        tyrePreset: simulationConfig.tyrePreset,
        randomness: simulationConfig.randomness,
    },
  });

  function onSubmit(values: FormValues) {
    setSimulationConfig({
        ...values
    });
    setSimulationState("dashboard");
  }

  return (
    <Card className="w-full max-w-3xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="text-2xl">Configure {selectedSeries} Race</CardTitle>
            <CardDescription>
              Set the parameters for your simulation session.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="trackId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Race Track</FormLabel>
                          <Select 
                            onValueChange={(value) => {
                                field.onChange(value);
                                const circuit = circuits.find(c => c.id === value);
                                if (circuit) {
                                    form.setValue('totalLaps', circuit.totalLaps);
                                }
                            }} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a track" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {circuits.map((circuit) => (
                                <SelectItem key={circuit.id} value={circuit.id}>
                                  {circuit.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                        control={form.control}
                        name="numCars"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Number of Cars</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="totalLaps"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Total Laps</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                </div>
                 <div className="space-y-6">
                     <FormField
                      control={form.control}
                      name="safetyMode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Safety Mode</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select safety mode" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {["None", "Yellow Flag", "Double Yellow", "Safety Car", "Red Flag"].map(mode => (
                                <SelectItem key={mode} value={mode}>{mode}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                           {field.value === "Red Flag" && <FormDescription className="text-destructive">Red Flag will stop the simulation and cannot be resumed.</FormDescription>}
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                    control={form.control}
                    name="weather"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                        <FormLabel>Starting Weather</FormLabel>
                        <FormControl>
                            <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-3 gap-2"
                            >
                            {weatherOptions.map(option => (
                               <FormItem key={option.value}>
                                <FormControl>
                                    <RadioGroupItem value={option.value} id={option.value} className="sr-only peer" />
                                </FormControl>
                                <FormLabel 
                                    htmlFor={option.value}
                                    className={cn(
                                        "flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-3 text-xs hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                    )}
                                >
                                    {option.icon}
                                    {option.label}
                                </FormLabel>
                               </FormItem>
                            ))}
                            </RadioGroup>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
            </div>

            <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
                <CollapsibleTrigger asChild>
                    <Button variant="link" className="p-0 text-foreground">
                        {isAdvancedOpen ? <ChevronUp className="mr-2 h-4 w-4" /> : <ChevronDown className="mr-2 h-4 w-4" />}
                        Advanced Options
                    </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         <FormField
                            control={form.control}
                            name="fuelStrategy"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Fuel Strategy</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select fuel strategy" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="Light">Light</SelectItem>
                                        <SelectItem value="Balanced">Balanced</SelectItem>
                                        <SelectItem value="Heavy">Heavy</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="tyrePreset"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Tyre Compound</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select tyre preset" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="Soft">Soft</SelectItem>
                                        <SelectItem value="Medium">Medium</SelectItem>
                                        <SelectItem value="Hard">Hard</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="randomness"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Randomness</FormLabel>
                                <div className="flex items-center gap-4">
                                    <FormControl>
                                        <Slider min={0} max={100} step={1} value={[field.value]} onValueChange={(value) => field.onChange(value[0])} />
                                    </FormControl>
                                    <span className="text-sm font-mono w-12 text-right">{field.value}%</span>
                                </div>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </CollapsibleContent>
            </Collapsible>

          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setSimulationState('selection')}>Cancel</Button>
            <Button type="submit">Launch Simulation</Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
