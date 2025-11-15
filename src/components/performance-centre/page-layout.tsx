
import { ScrollArea } from "@/components/ui/scroll-area";

export const PageLayout = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
    <ScrollArea className="h-full">
        <div className="p-4 md:p-6 space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
                <p className="text-muted-foreground">{description}</p>
            </div>
            {children}
        </div>
    </ScrollArea>
);
