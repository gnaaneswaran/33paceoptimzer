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
import { Sun, Cloud, CloudRain } from "lucide-react";
import { cn } from "@/lib/utils";


const formSchema = z.object({
  numCars: z.coerce.number().min(2, "Must have at least 2 cars").max(20, "Cannot exceed 20 cars"),
  trackId: z.string().nonempty("Please select a track."),
  safetyCarChance: z.number().min(0).max(100),
  weather: z.enum(["Sunny", "Overcast", "Light Rain"]),
});

type FormValues = z.infer<typeof formSchema>;

const weatherOptions: { value: WeatherCondition, label: string, icon: React.ReactNode }[] = [
    { value: "Sunny", label: "Sunny", icon: <Sun className="h-5 w-5" /> },
    { value: "Overcast", label: "Overcast", icon: <Cloud className="h-5 w-5" /> },
    { value: "Light Rain", label: "Light Rain", icon: <CloudRain className="h-5 w-5" /> },
];

export function SimulationConfigDialog() {
  const { setSimulationConfig, setSimulationState, simulationConfig, selectedSeries } = useSimulation();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        numCars: simulationConfig.numCars,
        trackId: simulationConfig.trackId,
        safetyCarChance: simulationConfig.safetyCarChance,
        weather: simulationConfig.weather,
    },
  });

  function onSubmit(values: FormValues) {
    setSimulationConfig({
        numCars: values.numCars,
        trackId: values.trackId,
        safetyCarChance: values.safetyCarChance,
        weather: values.weather,
    });
    setSimulationState("dashboard");
  }

  return (
    <Card className="w-full max-w-2xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="text-2xl">Configure Race Simulation</CardTitle>
            <CardDescription>
              Set the parameters for your {selectedSeries} race session.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-6">
                <FormField
                  control={form.control}
                  name="trackId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Race Track</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                  name="safetyCarChance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Safety Car Probability</FormLabel>
                       <div className="flex items-center gap-4">
                        <FormControl>
                            <Slider
                            min={0}
                            max={100}
                            step={5}
                            value={[field.value]}
                            onValueChange={(value) => field.onChange(value[0])}
                            />
                        </FormControl>
                         <span className="text-sm font-mono w-12 text-right">{field.value}%</span>
                       </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
             <div className="space-y-6">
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
                        className="grid grid-cols-1 gap-2"
                        >
                        {weatherOptions.map(option => (
                           <FormItem key={option.value}>
                            <FormControl>
                                <RadioGroupItem value={option.value} id={option.value} className="sr-only peer" />
                            </FormControl>
                            <FormLabel 
                                htmlFor={option.value}
                                className={cn(
                                    "flex items-center gap-3 rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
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
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setSimulationState('selection')}>Back</Button>
            <Button type="submit">Launch Simulation</Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
